import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

function createSubmit() {
  const app = readFileSync('public/app.js','utf8');
  const start = app.indexOf("$('#submit').onclick = async");
  const end = app.indexOf('const defaults =',start);
  assert.ok(start >= 0 && end > start);
  const elements = new Map();
  const element = selector => {
    if (!elements.has(selector)) elements.set(selector,{
      value:'', disabled:false, attrs:{}, classList:{remove() {}},
      setAttribute(key,value) { this.attrs[key] = value; },
      removeAttribute(key) { delete this.attrs[key]; }
    });
    return elements.get(selector);
  };
  let resolve, reject;
  const request = new Promise((yes,no) => { resolve = yes; reject = no; });
  const context = vm.createContext({
    $:element, authenticated:true, postingMedia:false, quotedStatus:null, editingStatus:null,
    draftImages:[], editingMedia:[], redraftMedia:[], retainedMedia:new Map(), replyStatus:null,
    api:() => request, notice() {}, clearReply() {}, previewDraftEmoji() {}, clearQuote() {},
    renderDraftImages() {}, refreshTimelines:async () => {}, hasSensitiveMedia:() => false
  });
  element('#draft').value = '投稿テスト';
  vm.runInContext(app.slice(start,end),context);
  return {button:element('#submit'),draft:element('#draft'),resolve,reject};
}
test('submit is disabled until the post completes', async () => {
  const {button,draft,resolve} = createSubmit();
  const pending = button.onclick();
  assert.equal(button.disabled,true);
  assert.equal(button.attrs['aria-busy'],'true');
  resolve(); await pending;
  assert.equal(button.disabled,false);
  assert.equal(button.attrs['aria-busy'],undefined);
  assert.equal(draft.value,'');
});
test('failed submit enables the button and keeps the draft', async () => {
  const {button,draft,reject} = createSubmit();
  const pending = button.onclick();
  reject(new Error('通信失敗')); await pending;
  assert.equal(button.disabled,false);
  assert.equal(draft.value,'投稿テスト');
});
