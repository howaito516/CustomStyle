import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';

test('local-only launch ignores hosted origins and binds to loopback', async () => {
  const port = 42000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath,['server.js','--local-only'],{env:{...process.env,PORT:String(port),
    PUBLIC_ORIGIN:'https://desk.example.org',RENDER_EXTERNAL_URL:'https://other.example.org'}});
  try {
    const output = await new Promise((resolve,reject) => {
      child.stdout.once('data',data => resolve(String(data)));
      child.once('error',reject); child.once('exit',code => reject(new Error('Server exited: '+code)));
    });
    assert.ok(output.includes('http://127.0.0.1:'+port));
    const response = await fetch('http://127.0.0.1:'+port+'/session');
    assert.equal(response.status,200);
    assert.ok(!(response.headers.get('set-cookie') || '').includes('__Host-'));
  } finally { child.kill(); }
});

test('hosted mode requires the configured host and uses secure session cookies', async () => {
  const port = 42000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port),
    PUBLIC_ORIGIN:'https://desk.example.org',RENDER_EXTERNAL_URL:''}});
  try {
    await new Promise((resolve,reject) => {
      child.stdout.once('data',resolve); child.once('error',reject);
      child.once('exit',code => reject(new Error('Server exited: '+code)));
    });
    const request = (path,headers = {},method = 'GET') => new Promise((resolve,reject) => {
      const req = http.request({hostname:'127.0.0.1',port,path,headers,method},res => {
        res.resume(); res.on('end',() => resolve({status:res.statusCode,headers:res.headers}));
      });
      req.on('error',reject); req.end();
    });
    const headers = {Host:'desk.example.org'};
    assert.equal((await request('/session')).status,403);
    const session = await request('/session',headers);
    assert.equal(session.status,200);
    assert.match(session.headers['set-cookie'][0],/^__Host-friends_session=.*; HttpOnly; SameSite=Lax; Path=\/; Secure$/);
    assert.equal((await request('/login',{...headers,Origin:'https://evil.example'},'POST')).status,403);
    assert.equal((await request('/external-timeline?host=example.org&type=mastodon',headers)).status,401);
  } finally { child.kill(); }
});

test('local server serves the app and rejects cross-origin writes', async () => {
  const port = 42000 + Math.floor(Math.random() * 10000);
  const child = spawn(process.execPath, ['server.js'], {env:{...process.env,PUBLIC_ORIGIN:'',RENDER_EXTERNAL_URL:'',PORT:String(port)}});
  try {
    await new Promise((resolve,reject) => {
      child.stdout.once('data',resolve);
      child.once('error',reject);
      child.once('exit',code => reject(new Error('Server exited: '+code)));
    });
    const base = 'http://127.0.0.1:'+port;
    const page = await fetch(base);
    assert.equal(page.status,200);
    assert.match(await page.text(),/CustomStyle/);
    const session = await fetch(base+'/session');
    const sessionData = await session.json();
    assert.equal(sessionData.authenticated,false);
    assert.equal(sessionData.capabilities.profileStatuses,true);
    assert.equal((await fetch(base+'/login',{method:'POST'})).status,403);
    assert.equal((await fetch(base+'/api/v1/timelines/home')).status,401);
    assert.equal((await fetch(base+'/api/v1/accounts/verify_credentials')).status,401);
    assert.equal((await fetch(base+'/api/v1/accounts/01a2cc9c-5333-799a-9c7f-952196a37f4a/statuses')).status,401);
    assert.equal((await fetch(base+'/api/v1/bookmarks')).status,401);
    assert.equal((await fetch(base+'/api/v1/media',{method:'POST',headers:{Origin:base}})).status,401);
    assert.equal((await fetch(base+'/api/v1/media/01a2cc9c-5333-799a-9c7f-952196a37f4a')).status,401);
    assert.equal((await fetch(base+'/api/v1/unknown')).status,404);
    for (const action of ['source','edit','delete','pin','unpin']) {
      assert.equal((await fetch(base+'/status-action/01a2cf79-53ec-7843-9606-fdab64b9b60a/'+action,
        {method:'POST',headers:{Origin:base},body:'{}'})).status,401);
    }
    assert.equal((await fetch(base+'/status-action/abc/unknown',{method:'POST',headers:{Origin:base},body:'{}'})).status,404);
    const external = await fetch(base+'/external-timeline?host=best-friends.chat&type=mastodon');
    assert.equal(external.status,401);
    assert.match((await external.json()).error,/best-friends\.chat/);
  } finally { child.kill(); }
});

function mockStatusUpstream() {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (input, options = {}) => {
    const url = new URL(input);
    if (url.origin !== 'https://my.best-friends.chat') return originalFetch(input,options);
    const reply = (data,status = 200) => new Response(status === 204 ? null : JSON.stringify(data),
      {status,headers:{'Content-Type':'application/json'}});
    if (url.pathname === '/.well-known/oauth-authorization-server')
      return reply({registration_endpoint:url.origin+'/register'});
    if (url.pathname === '/register') return reply({client_id:'test-client'});
    if (url.pathname === '/oauth/token') return reply({access_token:'test-token'});
    if (options.headers?.Authorization !== 'Bearer test-token') return reply({title:'Unauthorized'},401);
    if (url.pathname.endsWith('/source')) return reply({id:'abc',text:'original',spoiler_text:'warning'});
    if (options.method === 'DELETE' && !url.pathname.endsWith('/pin')) return reply(null,204);
    return reply({path:url.pathname,method:options.method,body:options.body ? JSON.parse(options.body) : null});
  };
}
test('status actions forward the documented methods and preserve edit data', async () => {
  const port = 42000 + Math.floor(Math.random() * 10000);
  const preload = 'data:text/javascript,'+encodeURIComponent('('+mockStatusUpstream.toString()+')()');
  const child = spawn(process.execPath,['--import',preload,'server.js','--local-only'],
    {env:{...process.env,PORT:String(port)}});
  try {
    await new Promise((resolve,reject) => {
      child.stdout.once('data',resolve); child.once('error',reject);
      child.once('exit',code => reject(new Error('Server exited: '+code)));
    });
    const base = 'http://127.0.0.1:'+port;
    const login = await fetch(base+'/login',{method:'POST',headers:{Origin:base}});
    let cookie = login.headers.get('set-cookie').split(';')[0];
    const state = new URL((await login.json()).url).searchParams.get('state');
    const callback = await fetch(base+'/callback?'+new URLSearchParams({state,iss:'https://my.best-friends.chat',code:'test'}),
      {headers:{Cookie:cookie},redirect:'manual'});
    assert.equal(callback.status,302);
    cookie = callback.headers.get('set-cookie').split(';')[0];
    const action = (name,data = {}) => fetch(base+'/status-action/abc/'+name,
      {method:'POST',headers:{Origin:base,Cookie:cookie,'Content-Type':'application/json'},body:JSON.stringify(data)});
    assert.equal((await (await action('source')).json()).text,'original');
    for (const [name,method,path] of [['pin','POST','/pin'],['unpin','DELETE','/pin'],['edit','PUT','']]) {
      const response = await action(name,name === 'edit' ? {text:'updated'} : {});
      assert.equal(response.status,200);
      const result = await response.json();
      assert.equal(result.method,method); assert.equal(result.path,'/api/v1/statuses/abc'+path);
      if (name === 'edit') assert.equal(result.body.text,'updated');
    }
    const deleted = await action('delete');
    assert.equal(deleted.status,200); assert.deepEqual(await deleted.json(),{});
  } finally { child.kill(); }
});
