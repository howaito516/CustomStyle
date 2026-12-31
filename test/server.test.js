import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import http from 'node:http';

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
  } finally { child.kill(); }
});
