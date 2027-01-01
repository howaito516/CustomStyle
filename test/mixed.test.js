import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('mixed timeline merges external home posts and local pages without duplicates', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const functions = source.slice(source.indexOf('function newMixedState()'),source.indexOf('function notificationCard('));
  const local = Array.from({length:35},(_,i) => ({
    id:'local'+i, created_at:new Date(Date.UTC(2026,0,1,0,70-i)).toISOString(),
    account:{domain:'my.best-friends.chat'}
  }));
  const external = {id:'external',created_at:new Date(Date.UTC(2026,0,1,0,69,30)).toISOString(),account:{domain:'elsewhere.example'}};
  const home = [local[0],external,...local.slice(1)];
  const context = {
    paths:{local:'/local',home:'/home'}, localDomain:'my.best-friends.chat', ownAccountId:'me',
    api:async url => {
      const [path,query] = url.split('&cursor=');
      const rows = path === '/local' ? local : home;
      const offset = Number(query || 0), end = offset+8;
      return {items:rows.slice(offset,end),next_cursor:end < rows.length ? String(end) : null};
    }
  };
  vm.runInNewContext(functions+'\nthis.tools = {newMixedState,mixedPage};',context);
  const state = context.tools.newMixedState();
  const first = await context.tools.mixedPage(state);
  const second = await context.tools.mixedPage(state);
  const ids = [...first.items,...second.items].map(s => s.id);
  assert.equal(first.items.length,30);
  assert.equal(ids.length,36);
  assert.equal(new Set(ids).size,36);
  assert.equal(ids[1],'external');
  assert.equal(second.next_cursor,null);
});

test('mixed timeline includes the viewer’s local unlisted posts', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const functions = source.slice(source.indexOf('function newMixedState()'),source.indexOf('function notificationCard('));
  const context = {paths:{local:'/local',home:'/home'},localDomain:'my.best-friends.chat',ownAccountId:'me',
    api:async path => ({items:path === '/local' ? [] : [
      {id:'mine',visibility:'unlisted',account:{id:'me',domain:'my.best-friends.chat'}},
      {id:'other',visibility:'unlisted',account:{id:'other',domain:'my.best-friends.chat'}}
    ],next_cursor:null})};
  vm.runInNewContext(functions+'\nthis.tools = {newMixedState,mixedPage};',context);
  const page = await context.tools.mixedPage(context.tools.newMixedState());
  assert.equal(Array.from(page.items,s => s.id).join(','),'mine');
});
