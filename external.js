import https from 'node:https';
import { lookup } from 'node:dns/promises';
import { isIP, BlockList } from 'node:net';

const blocked4 = new BlockList();
for (const [address,prefix] of [
  ['0.0.0.0',8],['10.0.0.0',8],['100.64.0.0',10],['127.0.0.0',8],
  ['169.254.0.0',16],['172.16.0.0',12],['192.0.0.0',24],['192.0.2.0',24],
  ['192.168.0.0',16],['198.18.0.0',15],['198.51.100.0',24],
  ['203.0.113.0',24],['224.0.0.0',4],['240.0.0.0',4]
]) blocked4.addSubnet(address,prefix,'ipv4');
const global6 = new BlockList(), blocked6 = new BlockList();
global6.addSubnet('2000::',3,'ipv6');
for (const [address,prefix] of [['2001::',23],['2001:db8::',32],['2002::',16],['3fff::',20]])
  blocked6.addSubnet(address,prefix,'ipv6');
export function isPublicAddress(address) {
  const family = isIP(address);
  if (family === 4) return !blocked4.check(address,'ipv4');
  if (family === 6) return global6.check(address,'ipv6') && !blocked6.check(address,'ipv6');
  return false;
}
export function validHost(host) {
  return typeof host === 'string' && host.length <= 253 && !isIP(host) &&
    host.includes('.') && host.split('.').every(s => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s)) &&
    /[a-z]/i.test(host.split('.').at(-1)) && !/\.(?:localhost|local|internal|lan)$/i.test(host);
}
function normalizeMastodon(s,host) {
  const a = s.account || {};
  return {...s,account:{...a,domain:a.acct?.includes('@') ? a.acct.split('@').at(-1) : host,
    avatar:a.avatar ? {small:{url:a.avatar}} : undefined},
    boost:s.reblog ? normalizeMastodon(s.reblog,host) : undefined};
}
export async function externalTimeline(host,type,cursor,token) {
  if (!validHost(host) || !['mycroblog','mastodon'].includes(type) || (cursor && !/^[\x21-\x7e]{1,256}$/.test(cursor)))
    throw new Error('サーバー指定が無効です。');
  const addresses = await lookup(host,{all:true,verbatim:true});
  if (!addresses.length || addresses.some(a => !isPublicAddress(a.address))) throw new Error('公開IPのサーバーを指定してください。');
  const pinned = [...addresses].sort((a,b) => a.family - b.family);
  const query = new URLSearchParams({limit:'30'});
  if (type === 'mastodon') { query.set('local','true'); if (cursor) query.set('max_id',cursor); }
  else if (cursor) query.set('cursor',cursor);
  const route = type === 'mastodon' ? '/api/v1/timelines/public' : '/api/v1/timelines/local';
  const response = await new Promise((resolve,reject) => {
    const req = https.request({hostname:host,port:443,path:route+'?'+query,method:'GET',
      headers:{Accept:'application/json','User-Agent':'FriendsDesk/1.0',
        ...(token && host === 'best-friends.chat' && type === 'mastodon' ? {Authorization:'Bearer '+token} : {})},
      autoSelectFamily:true,
      lookup:(_host,options,cb) => options.all ? cb(null,pinned) : cb(null,pinned[0].address,pinned[0].family)
    },res => {
      if (res.statusCode !== 200) { res.resume(); reject(new Error('HTTP '+res.statusCode)); return; }
      let size = 0; const chunks = [];
      res.on('data',chunk => {
        size += chunk.length;
        if (size > 2_000_000) { res.destroy(new Error('応答が大きすぎます。')); return; }
        chunks.push(chunk);
      });
      res.on('error',reject);
      res.on('end',() => {
        try { resolve({data:JSON.parse(Buffer.concat(chunks).toString('utf8')),link:res.headers.link}); }
        catch { reject(new Error('API応答を読み取れませんでした。')); }
      });
    });
    req.setTimeout(12000,() => req.destroy(new Error('タイムアウトしました。')));
    req.on('error',reject); req.end();
  });
  if (type === 'mastodon') {
    if (!Array.isArray(response.data)) throw new Error('API応答形式が異なります。');
    let next = null;
    const match = response.link?.match(/<([^>]+)>;\s*rel="next"/);
    if (match) { try { next = new URL(match[1]).searchParams.get('max_id'); } catch {} }
    return {items:response.data.filter(s => s.account && s.id).map(s => normalizeMastodon(s,host)),next_cursor:next};
  }
  if (!Array.isArray(response.data.items)) throw new Error('API応答形式が異なります。');
  return {items:response.data.items.filter(s => s.account && s.id),next_cursor:response.data.next_cursor || null};
}
