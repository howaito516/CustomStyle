import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('combined home merges external timelines and home without duplicates', async () => {
  const app = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const start = app.indexOf('async function combinedHomePage(');
  const end = app.indexOf('function notificationCard(',start);
  const context = {prefs:{servers:[{host:'example.org'}]},paths:{home:'/home'},
    api:async () => ({items:[
      {id:'local',uri:'https://local.example/1',created_at:'2026-01-03'},
      {id:'home-copy',uri:'https://example.org/2',created_at:'2026-01-02'}
    ],next_cursor:null}),
    combinedPage:async () => ({items:[
      {id:'remote-copy',_source:'example.org',uri:'https://example.org/2',created_at:'2026-01-02'},
      {id:'remote',_source:'example.org',uri:'https://example.org/3',created_at:'2026-01-01'}
    ],next_cursor:null,warnings:[]})};
  vm.runInNewContext(app.slice(start,end)+'\nthis.load = combinedHomePage;',context);
  const page = await context.load({});
  assert.equal(Array.from(page.items,s => s.id).join(','),'local,home-copy,remote');
  assert.equal(page.next_cursor,null);
});

test('combined home works with no external servers configured', async () => {
  const app = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const start = app.indexOf('async function combinedHomePage(');
  const end = app.indexOf('function notificationCard(',start);
  const context = {prefs:{servers:[]},paths:{home:'/home'},
    api:async () => ({items:[{id:'home',created_at:'2026-01-01'}],next_cursor:null})};
  vm.runInNewContext(app.slice(start,end)+'\nthis.load = combinedHomePage;',context);
  assert.equal((await context.load({})).items[0].id,'home');
});
