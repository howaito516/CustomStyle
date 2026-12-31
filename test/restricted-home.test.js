import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import vm from 'node:vm';

test('restricted home filters visibility and preserves pagination', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const functions = source.slice(source.indexOf('function isRestrictedHomePost('),source.indexOf('async function getPage('));
  const pages = [
    {items:[{visibility:'public'},{visibility:'local'}],next_cursor:'second'},
    {items:[{visibility:'unlisted'},{visibility:'private'},{visibility:'direct'},{visibility:'public'}],next_cursor:'third'}
  ];
  const context = {paths:{home:'/home'},ownAccountId:'me',api:async url => pages[url.includes('cursor=') ? 1 : 0]};
  vm.runInNewContext(functions+'\nthis.load = restrictedHomePage;',context);
  const page = await context.load(null);
  assert.equal(Array.from(page.items,s => s.visibility).join(','),'unlisted,private,direct');
  assert.equal(page.next_cursor,'third');
  const poll = await context.load(null,true);
  assert.equal(poll.items.length,0);
  assert.equal(poll.next_cursor,'second');
});

test('restricted home also includes the viewer’s public boosts and quotes', async () => {
  const source = await readFile(new URL('../public/app.js',import.meta.url),'utf8');
  const functions = source.slice(source.indexOf('function isRestrictedHomePost('),source.indexOf('async function getPage('));
  const context = {ownAccountId:'me',paths:{home:'/home'},api:async () => ({
    items:[
      {id:'boost',account:{id:'me'},boost:{visibility:'public'}},
      {id:'quote',account:{id:'me'},visibility:'public',quote:{quoted_status:{id:'other'}}},
      {id:'other',account:{id:'other'},visibility:'public',quote:{}},
      {id:'private',account:{id:'other'},visibility:'private'}
    ],next_cursor:null
  })};
  vm.runInNewContext(functions+'\nthis.load = restrictedHomePage;',context);
  assert.equal(Array.from((await context.load(null)).items,s => s.id).join(','),'boost,quote,private');
});
