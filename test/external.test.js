import test from 'node:test';
import assert from 'node:assert/strict';
import { isPublicAddress, validHost } from '../external.js';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('external actions resolve the remote ActivityPub URI to the local status ID', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const fn = source.slice(source.indexOf('function statusLink('),source.indexOf('async function copyStatusLink('));
  const calls = [];
  const context = {
    URL, URLSearchParams, safeUrl:value => typeof value === 'string' && value.startsWith('https://') ? value : null,
    api:async route => {
      calls.push(route);
      assert.equal(new URLSearchParams(route.split('?')[1]).get('uri'),'https://remote.example/users/a/statuses/123');
      return {id:'local-id'};
    }
  };
  vm.runInNewContext(fn+'\nthis.localStatus = localStatus;',context);
  const result = await context.localStatus({url:'https://remote.example/@a/123',uri:'https://remote.example/users/a/statuses/123'},true);
  assert.equal(result.id,'local-id');
  assert.equal(calls.length,1);
  assert.ok(calls[0].startsWith('/api/v1/statuses/lookup?'));
});

test('external hosts and resolved addresses exclude local and reserved destinations', () => {
  for (const host of ['localhost','127.0.0.1','example.local','a.example:443','user@a.example','a.example/path'])
    assert.equal(validHost(host),false,host);
  assert.equal(validHost('my.best-friends.chat'),true);
  for (const ip of ['127.0.0.1','10.0.0.1','169.254.169.254','192.168.0.1','100.64.0.1','::1','::ffff:127.0.0.1','fc00::1','2001:db8::1'])
    assert.equal(isPublicAddress(ip),false,ip);
  assert.equal(isPublicAddress('8.8.8.8'),true);
  assert.equal(isPublicAddress('2606:4700:4700::1111'),true);
});

test('combined timeline sorts sources and keeps working when one fails', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const fn = source.slice(source.indexOf('async function combinedPage('),source.indexOf('function notificationCard('));
  const context = {
    URLSearchParams, LTL_FETCH_CONCURRENCY:8, prefs:{servers:['a.example','b.example','bad.example'].map(host => ({host,type:'mycroblog'}))},
    api:async url => {
      const q = new URLSearchParams(url.split('?')[1]), host = q.get('host');
      if (host === 'bad.example') throw new Error('offline');
      if (q.has('cursor')) return {items:[{id:'old',created_at:'2026-01-01T00:00:00Z'}]};
      return {items:[{id:'same',created_at:host === 'a.example' ? '2026-01-03T00:00:00Z' : '2026-01-02T00:00:00Z'}],
        next_cursor:host === 'a.example' ? 'next' : null};
    }
  };
  vm.runInNewContext(fn+'\nthis.combinedPage = combinedPage;',context);
  const result = await context.combinedPage({});
  assert.equal(result.items.length,3);
  assert.equal(result.items[0]._source,'a.example');
  assert.equal(result.items[1]._source,'b.example');
  assert.equal(result.items[2].id,'old');
  assert.equal(result.warnings.length,1);
});
