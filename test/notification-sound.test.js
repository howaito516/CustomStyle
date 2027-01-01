import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('built-in notification audio plays without a network request', async () => {
  const app = readFileSync('public/app.js','utf8');
  const encoded = app.match(/const ONOMA_AUDIO_BASE64 = '([^']+)';/)?.[1];
  assert.ok(encoded);
  assert.deepEqual(Buffer.from(encoded,'base64'),readFileSync('public/notification-pop.mp3'));
  const start = app.indexOf('let notificationAudioContext,');
  const end = app.indexOf('function renderNotificationSoundSettings()',start);
  let player, playedBlob;
  class Audio {
    constructor() { player = this; }
    async play() {}
  }
  const context = vm.createContext({
    ONOMA_AUDIO_BASE64:encoded, prefs:{soundPreset:'onoma',soundEnabled:true,soundVolume:50},
    document:{addEventListener() {}}, Audio, Blob, atob,
    URL:{createObjectURL(blob) { playedBlob = blob; return 'blob:test'; },revokeObjectURL() {}}
  });
  vm.runInContext(app.slice(start,end),context);
  await vm.runInContext('playNotificationSound(true)',context);
  assert.equal(player.volume,0.5);
  assert.equal(playedBlob.type,'audio/mpeg');
  assert.equal(playedBlob.size,10946);
});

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
