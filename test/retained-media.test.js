import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

test('redraft attachments are previewed and can be removed', () => {
  const app = readFileSync('public/app.js','utf8');
  const start = app.indexOf('function renderDraftImages()');
  const end = app.indexOf("$('#draft').addEventListener('paste'",start);
  assert.ok(start >= 0 && end > start);
  const node = tag => ({tag,children:[],append(...children) { this.children.push(...children); },
    replaceChildren() { this.children = []; }});
  const preview = node('preview'), settings = {}, checkbox = {};
  const redraftMedia = ['42'];
  const context = vm.createContext({
    $:selector => ({'#attachment-preview':preview,'#nsfw-setting':settings,'#media-sensitive':checkbox})[selector],
    draftImages:[], editingMedia:[], redraftMedia, postingMedia:false,
    retainedMedia:new Map([['42',{preview_url:'https://example.org/image.png',description:'画像'}]]),
    hasSensitiveMedia:() => !!redraftMedia.length, safeUrl:value => value, el:node, URL
  });
  vm.runInContext(app.slice(start,end)+'\nrenderDraftImages();',context);
  assert.equal(preview.hidden,false);
  assert.equal(preview.children[0].children[0].src,'https://example.org/image.png');
  preview.children[0].children.at(-1).onclick();
  assert.equal(redraftMedia.length,0);
  assert.equal(preview.hidden,true);
});
