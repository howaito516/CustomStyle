import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('notification sound ignores initial and repeated notifications', async () => {
  const app = readFileSync('public/app.js','utf8');
  const start = app.indexOf('let notificationSoundInitialized');
  const end = app.indexOf('let backgroundUrl;',start);
  assert.ok(start >= 0 && end > start);
  let items = [{id:'1'}], plays = 0, requests = 0;
  const context = vm.createContext({
    authenticated:true, prefs:{soundEnabled:true}, apiRetryAt:0,
    paths:{notifications:'/notifications'}, notificationSoundReady:Promise.resolve(),
    api:async () => { requests++; return {items}; },
    playNotificationSound:async () => { plays++; }
  });
  vm.runInContext(app.slice(start,end),context);
  const check = () => vm.runInContext('checkNotificationSound()',context);
  await check(); assert.equal(plays,0);
  items = [{id:'2'},{id:'1'}];
  await check(); assert.equal(plays,1);
  await check(); assert.equal(plays,1);
  context.prefs.soundEnabled = false;
  await check(); assert.equal(requests,3);
});
