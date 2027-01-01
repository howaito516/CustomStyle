import http from 'node:http';
import { randomBytes, createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { Readable } from 'node:stream';
import { externalTimeline } from './external.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const port = Number(process.env.PORT || 4173);
// A local launch must never inherit a hosting provider's public origin.
const localOnly = process.argv.includes('--local-only');
const configuredOrigin = localOnly ? undefined : process.env.PUBLIC_ORIGIN || process.env.RENDER_EXTERNAL_URL;
const hosted = !!configuredOrigin;
const origin = hosted ? new URL(configuredOrigin).origin : 'http://127.0.0.1:' + port;
if (hosted && (!origin.startsWith('https://') || configuredOrigin.replace(/\/$/,'') !== origin))
  throw new Error('PUBLIC_ORIGIN must be an HTTPS origin without a path.');
const expectedHost = new URL(origin).host;
const cookieName = hosted ? '__Host-friends_session' : 'friends_session';
const cookieFlags = '; HttpOnly; SameSite=Lax; Path=/' + (hosted ? '; Secure' : '');
const instance = 'https://my.best-friends.chat';
// Profile changes and private account notes deliberately require no permission here.
const oauthScope = [
  'read:accounts','read:statuses','read:notifications','read:follows',
  'read:blocks','read:mutes','read:bookmarks','read:favourites','read:events','read:voice','read:finance','read:supporters',
  'write:statuses','write:favourites','write:bookmarks','write:media','write:follows',
  'write:blocks','write:mutes','write:reports','write:notifications','write:events','write:voice'
].join(' ');
const sessions = new Map();
const sessionLifetime = 12 * 60 * 60 * 1000;
function setSessionCookie(res, sid, expired = false) {
  res.setHeader('Set-Cookie',cookieName+'='+sid+cookieFlags+(expired ? '; Max-Age=0' : ''));
}
function rotateSession(res, sid, session) {
  sessions.delete(sid);
  const next = random();
  sessions.set(next,session);
  setSessionCookie(res,next);
}
setInterval(() => {
  const cutoff = Date.now() - sessionLifetime;
  for (const [key,session] of sessions) if (session.lastSeen < cutoff) sessions.delete(key);
}, 60000).unref();
const random = () => randomBytes(32).toString('base64url');
let registration;
let mastodonRegistration;
const mastodonOrigin = 'https://best-friends.chat';
async function mastodonApp() {
  if (!mastodonRegistration) {
    mastodonRegistration = remote(mastodonOrigin+'/api/v1/apps',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({client_name:'CustomStyle',redirect_uris:origin+'/external-callback',scopes:'read:statuses'})
    }).catch(e => { mastodonRegistration = undefined; throw e; });
  }
  return mastodonRegistration;
}
const files = new Map([['/', ['index.html','text/html; charset=utf-8']], ['/app.js',['app.js','text/javascript; charset=utf-8']], ['/voice.js',['voice.js','text/javascript; charset=utf-8']], ['/style.css',['style.css','text/css; charset=utf-8']]]);
files.set('/notification-pop.mp3',['notification-pop.mp3','audio/mpeg']);
files.set('/local-link.svg',['local-link.svg','image/svg+xml']);
const readPaths = /^\/api\/v1\/(?:timelines\/(?:local|home|federated|list\/[a-f0-9-]+)|accounts\/(?:verify_credentials|search|[a-f0-9-]+(?:\/statuses)?)|statuses\/search|custom_emojis|notifications|bookmarks|favourites|conversations|voice\/rooms|events|announcements|lists|instance\/(?:supporters|cost_totals|income_totals)|statuses\/[a-f0-9-]+(?:\/(?:context|source))?)$/;
const writePaths = /^\/api\/v1\/(?:statuses|statuses\/[a-f0-9-]+\/(?:favourite|boost|bookmark|pin|unpin|mute|unmute))$/;
const deletePaths = /^\/api\/v1\/statuses\/[a-f0-9-]+(?:\/(?:favourite|boost|bookmark|reaction))?$/;
const editPath = /^\/api\/v1\/statuses\/[a-f0-9-]+$/;
const reactionPath = /^\/api\/v1\/statuses\/[a-f0-9-]+\/reaction$/;
const searchPath = /^\/api\/v[12]\/search$/;
const statusLookupPath = /^\/api\/v1\/statuses\/lookup$/;
const accountRead = /^\/api\/v1\/(?:accounts\/relationships|accounts\/[a-f0-9-]+\/lists|follow_requests|lists\/[a-f0-9-]+(?:\/accounts)?)$/;
const accountAction = /^\/api\/v1\/(?:accounts\/[a-f0-9-]+\/(?:follow|mute|block|subscribe)|follow_requests\/[a-f0-9-]+\/(?:accept|reject)|reports|lists)$/;
const listAction = /^\/api\/v1\/lists\/[a-f0-9-]+(?:\/accounts\/[a-f0-9-]+)?$/;
const accountUndo = /^\/api\/v1\/accounts\/[a-f0-9-]+\/(?:follow|mute|block|subscribe)$/;
const eventRead = /^\/api\/v1\/events\/[a-f0-9-]+(?:\/board)?$/;
const voiceAction = /^\/api\/v1\/voice\/rooms\/[a-f0-9-]+\/(?:participation|hand|mic|heartbeat|signals|reactions|speaker|host|participants\/[a-f0-9-]+\/speaking_permission)$/;

async function body(req) {
  let data = '';
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 100000) throw new Error('Request too large');
  }
  return data ? JSON.parse(data) : {};
}
async function mediaBody(req) {
  const limit = 40 * 1024 * 1024;
  if (Number(req.headers['content-length'] || 0) > limit) {
    const error = new Error('画像が大きすぎます。'); error.status = 413; throw error;
  }
  const chunks = []; let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) { const error = new Error('画像が大きすぎます。'); error.status = 413; throw error; }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}
async function remote(url, options = {}) {
  const res = await fetch(url, {...options, redirect:'error', signal:AbortSignal.timeout(20000)});
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!res.ok) {
    const error = new Error(data.detail || data.error_description || data.title || data.error || '接続エラー (' + res.status + ')');
    error.status = res.status; error.upstream = true;
    if (res.status === 429) error.retryAfter = res.headers.get('retry-after') || '60';
    throw error;
  }
  return data;
}
function json(res, code, data) {
  res.writeHead(code, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
  res.end(JSON.stringify(data));
}
async function register() {
  if (!registration) {
    registration = (async () => {
      const metadata = await remote(instance + '/.well-known/oauth-authorization-server');
      if (!metadata.registration_endpoint) throw new Error('動的アプリ登録が無効です。サーバー設定でアプリを登録してください。');
      const endpoint = new URL(metadata.registration_endpoint);
      if (endpoint.origin !== instance) throw new Error('認証エンドポイントを確認できませんでした');
      const app = await remote(endpoint.href, {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({
        client_name:'CustomStyle', redirect_uris:[origin + '/callback'], scope:oauthScope,
        grant_types:['authorization_code','refresh_token'],response_types:['code'],token_endpoint_auth_method:'none'
      })});
      if (!app.client_id) throw new Error('アプリ登録に失敗しました');
      return app;
    })().catch(e => { registration = undefined; throw e; });
  }
  return registration;
}
async function tokenRequest(params) {
  return remote(instance + '/oauth/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(params)});
}
async function refresh(session) {
  if (!session.refreshToken) throw new Error('再ログインしてください');
  if (!session.refreshing) {
    session.refreshing = (async () => {
      const app = await register();
      const token = await tokenRequest({grant_type:'refresh_token',refresh_token:session.refreshToken,client_id:app.client_id});
      session.token = token.access_token; session.refreshToken = token.refresh_token;
    })().finally(() => { session.refreshing = undefined; });
  }
  return session.refreshing;
}
const server = http.createServer(async (req,res) => {
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','same-origin');
  res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' https: data: blob:; media-src 'self' blob: https:; style-src 'self'; script-src 'self'; connect-src 'self' wss:; frame-ancestors 'none'; base-uri 'none'");
  try {
    if (req.headers.host !== expectedHost) return json(res,403,{error:'Invalid host'});
    if (req.method !== 'GET' && req.headers.origin !== origin) return json(res,403,{error:'Invalid origin'});
    const url = new URL(req.url,origin);
    if (files.has(url.pathname) && req.method === 'GET') {
      const [file,type] = files.get(url.pathname);
      res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'}); return res.end(await readFile(path.join(root,file)));
    }
    let sid = (req.headers.cookie || '').split(';').map(s => s.trim())
      .find(s => s.startsWith(cookieName+'='))?.slice(cookieName.length+1);
    let session = sessions.get(sid);
    if (session && Date.now()-session.lastSeen > sessionLifetime) {
      sessions.delete(sid); session = undefined;
    }
    if (!session) {
      if (sessions.size >= 10000) return json(res,503,{error:'接続数の上限に達しました。'});
      sid = random(); session = {lastSeen:Date.now()}; sessions.set(sid,session);
      setSessionCookie(res,sid);
    }
    session.lastSeen = Date.now();
    if (req.method === 'GET' && /^\/api\/v1\/voice\/rooms\/[a-f0-9-]+\/stream$/.test(url.pathname)) {
      if (!session.token) return json(res,401,{error:'ログインしてください'});
      if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin') return json(res,403,{error:'Invalid origin'});
      const controller = new AbortController();
      res.on('close',() => controller.abort());
      const upstream = await fetch(instance+url.pathname+url.search,{headers:{Authorization:'Bearer '+session.token,Accept:'text/event-stream'},redirect:'error',signal:controller.signal});
      if (!upstream.ok || !upstream.body) return json(res,upstream.status || 502,{error:'通話ストリームに接続できませんでした。'});
      res.writeHead(200,{'Content-Type':'text/event-stream','Cache-Control':'no-store','X-Accel-Buffering':'no'});
      Readable.fromWeb(upstream.body).on('error',() => res.destroy()).pipe(res);
      return;
    }
    if (url.pathname === '/session' && req.method === 'GET')
      return json(res,200,{authenticated:!!session.token,mastodonAuthenticated:!!session.mastodonToken,instance,
        capabilities:{profileStatuses:true,mediaUpload:true}});
    if (url.pathname === '/external-login' && req.method === 'POST') {
      if (hosted && !session.token) return json(res,401,{error:'先に接続先アカウントにログインしてください。'});
      const app = await mastodonApp();
      if (!app.client_id || !app.client_secret) throw new Error('Mastodonアプリを登録できませんでした。');
      session.mastodonState = random(); session.mastodonVerifier = random();
      const challenge = createHash('sha256').update(session.mastodonVerifier).digest('base64url');
      const auth = new URL(mastodonOrigin+'/oauth/authorize');
      auth.search = new URLSearchParams({client_id:app.client_id,redirect_uri:origin+'/external-callback',
        response_type:'code',scope:'read:statuses',state:session.mastodonState,code_challenge:challenge,code_challenge_method:'S256'});
      return json(res,200,{url:auth.href});
    }
    if (url.pathname === '/external-callback' && req.method === 'GET') {
      if (!session.mastodonState || url.searchParams.get('state') !== session.mastodonState || !url.searchParams.get('code'))
        return json(res,400,{error:'Mastodon認証を確認できませんでした。'});
      const verifier = session.mastodonVerifier;
      delete session.mastodonState; delete session.mastodonVerifier;
      const app = await mastodonApp();
      const token = await remote(mastodonOrigin+'/oauth/token',{
        method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:new URLSearchParams({grant_type:'authorization_code',code:url.searchParams.get('code'),
          client_id:app.client_id,client_secret:app.client_secret,redirect_uri:origin+'/external-callback',
          code_verifier:verifier,scope:'read:statuses'})
      });
      if (!token.access_token) throw new Error('Mastodonの認証に失敗しました。');
      session.mastodonToken = token.access_token;
      rotateSession(res,sid,session);
      res.writeHead(302,{Location:'/?mastodon=connected'}); return res.end();
    }
    if (url.pathname === '/external-logout' && req.method === 'POST') {
      delete session.mastodonToken; return json(res,200,{ok:true});
    }
    if (url.pathname === '/external-timeline' && req.method === 'GET') {
      if (hosted && !session.token) return json(res,401,{error:'ログインしてください'});
      if (req.headers['sec-fetch-site'] && req.headers['sec-fetch-site'] !== 'same-origin')
        return json(res,403,{error:'Invalid origin'});
      const host = url.searchParams.get('host') || '', type = url.searchParams.get('type') || '';
      if (host === 'best-friends.chat' && type === 'mastodon' && !session.mastodonToken)
        return json(res,401,{error:'best-friends.chat にログインしてください。設定のサーバータブから接続できます。'});
      const page = await externalTimeline(host,type,url.searchParams.get('cursor'),
        host === 'best-friends.chat' && type === 'mastodon' ? session.mastodonToken : undefined);
      return json(res,200,page);
    }
    if (url.pathname === '/login' && req.method === 'POST') {
      const app = await register();
      session.state = random(); session.verifier = random();
      const challenge = createHash('sha256').update(session.verifier).digest('base64url');
      const auth = new URL(instance + '/oauth/authorize');
      auth.search = new URLSearchParams({client_id:app.client_id,redirect_uri:origin + '/callback',response_type:'code',
        scope:oauthScope,state:session.state,code_challenge:challenge,code_challenge_method:'S256'});
      return json(res,200,{url:auth.href});
    }
    if (url.pathname === '/callback' && req.method === 'GET') {
      if (!session.state || url.searchParams.get('state') !== session.state || url.searchParams.get('iss') !== instance || !url.searchParams.get('code'))
        return json(res,400,{error:'認証を確認できませんでした。最初からログインしてください。'});
      const verifier = session.verifier; delete session.state; delete session.verifier;
      const app = await register();
      const token = await tokenRequest({grant_type:'authorization_code',code:url.searchParams.get('code'),
        client_id:app.client_id,redirect_uri:origin + '/callback',code_verifier:verifier});
      session.token = token.access_token; session.refreshToken = token.refresh_token;
      if (!session.token) throw new Error('認証に失敗しました。');
      rotateSession(res,sid,session);
      res.writeHead(302,{Location:'/'}); return res.end();
    }
    if (url.pathname === '/logout' && req.method === 'POST') {
      sessions.delete(sid); setSessionCookie(res,'',true);
      return json(res,200,{ok:true});
    }
    if (url.pathname === '/api/v1/media' && req.method === 'POST') {
      if (!session.token) return json(res,401,{error:'ログインしてください'});
      const contentType = req.headers['content-type'] || '';
      if (!/^multipart\/form-data;\s*boundary=/i.test(contentType)) return json(res,400,{error:'画像形式が無効です。'});
      const data = await mediaBody(req);
      const upload = () => remote(instance+'/api/v1/media',{method:'POST',headers:{
        Authorization:'Bearer '+session.token,'Content-Type':contentType,'Idempotency-Key':random(),'Accept-Language':'ja'
      },body:data});
      let result;
      try { result = await upload(); } catch (e) {
        if (e.status !== 401 || !session.refreshToken) throw e;
        await refresh(session); result = await upload();
      }
      return json(res,200,result);
    }
    // A single client endpoint maps each supported operation to its API method.
    const statusAction = req.method === 'POST' && /^\/status-action\/([a-f0-9-]+)\/(source|edit|delete|pin|unpin)$/.exec(url.pathname);
    let proxyMethod = req.method;
    if (statusAction) {
      const [,id,action] = statusAction;
      const routes = {source:['GET','/source'],edit:['PUT',''],delete:['DELETE',''],pin:['POST','/pin'],unpin:['DELETE','/pin']};
      const [method,suffix] = routes[action];
      proxyMethod = method; url.pathname = '/api/v1/statuses/'+id+suffix;
      if (method === 'GET') req.resume();
    }
    const valid = proxyMethod === 'GET' ? readPaths.test(url.pathname) || searchPath.test(url.pathname) || statusLookupPath.test(url.pathname) || accountRead.test(url.pathname) || eventRead.test(url.pathname) || /^\/api\/v1\/media\/[a-f0-9-]+$/.test(url.pathname) :
      proxyMethod === 'POST' ? writePaths.test(url.pathname) || accountAction.test(url.pathname) || listAction.test(url.pathname) || voiceAction.test(url.pathname) || ['/api/v1/events','/api/v1/voice/rooms'].includes(url.pathname) || /^\/api\/v1\/events\/[a-f0-9-]+\/board$/.test(url.pathname) :
      proxyMethod === 'PUT' ? reactionPath.test(url.pathname) || editPath.test(url.pathname) || /^\/api\/v1\/events\/[a-f0-9-]+\/rsvp$/.test(url.pathname) :
      proxyMethod === 'PATCH' ? listAction.test(url.pathname) :
      proxyMethod === 'DELETE' && (deletePaths.test(url.pathname) || listAction.test(url.pathname) || accountUndo.test(url.pathname) ||
        /^\/api\/v1\/statuses\/[a-f0-9-]+\/(?:pin|mute)$/.test(url.pathname) ||
        /^\/api\/v1\/voice\/rooms\/[a-f0-9-]+\/(?:participation|hand|speaker|participants\/[a-f0-9-]+\/speaking_permission)$/.test(url.pathname));
    if (valid) {
      if (!session.token && !(!hosted && proxyMethod === 'GET' && (['/api/v1/timelines/local','/api/v1/timelines/federated'].includes(url.pathname) ||
        /^\/api\/v1\/statuses\/[a-f0-9-]+\/context$/.test(url.pathname))))
        return json(res,401,{error:'ログインしてください'});
      const headers = {'Content-Type':'application/json','Accept-Language':'ja'};
      if (proxyMethod !== 'GET') headers['Idempotency-Key'] = random();
      const options = {method:proxyMethod,headers};
      if (proxyMethod === 'POST' || proxyMethod === 'PUT' || proxyMethod === 'PATCH' || proxyMethod === 'DELETE') {
        const data = await body(req);
        if (['POST','PUT','PATCH'].includes(proxyMethod) || Object.keys(data).length) options.body = JSON.stringify(data);
      }
      const call = () => {
        if (session.token) headers.Authorization = 'Bearer ' + session.token;
        return remote(instance + url.pathname + url.search,options);
      };
      let result;
      try { result = await call(); }
      catch (e) {
        if (e.status !== 401 || !session.refreshToken) throw e;
        await refresh(session); result = await call();
      }
      return json(res,200,result);
    }
    return json(res,404,{error:'Not found'});
  } catch (e) {
    if (e.status === 429) res.setHeader('Retry-After',e.retryAfter || '60');
    return json(res,e.status || 502,{error:e.message || '接続に失敗しました',...(e.upstream ? {upstream:true} : {})});
  }
});
function openBrowser() {
  if (process.argv.includes('--open') && process.platform === 'win32') {
    execFile('rundll32.exe',['url.dll,FileProtocolHandler',origin],err => {
      if (err) console.error('ブラウザーで次の URL を開いてください: ' + origin);
    });
  }
}
server.on('error', async err => {
  if (err.code === 'EADDRINUSE' && process.argv.includes('--open')) {
    try {
      const response = await fetch(origin + '/session', {signal:AbortSignal.timeout(2000)});
      const data = await response.json();
      if (response.ok && data.instance === instance) {
        console.log('CustomStyle is already running: ' + origin);
        openBrowser(); return;
      }
    } catch {}
  }
  console.error('Server error:',err.message); process.exitCode = 1;
});
server.listen(port,hosted ? '0.0.0.0' : '127.0.0.1',() => {
  console.log('CustomStyle: ' + origin);
  openBrowser();
});
