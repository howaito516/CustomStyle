const ONOMA_AUDIO_BASE64 = 'SUQzAwAAAAAPdlRQRTEAAAAVAAAB//5PAHQAbwBMAG8AZwBpAGMAAABUSVQyAAAAMQAAAf/+TwBuAG8AbQBhAC0AUABvAHAAMAA0AC0AMgAoAE0AaQBkAC0ARAByAHkAKQAAAFRBTEIAAAAbAAAB//5PAHQAbwBMAG8AZwBpAGMALQBTAEUAAABDT01NAAAADAAAAWVuZ//+AAD//gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7MGT8A9FRCUv4GBBYG2AI1gAAAAOgYTCAPEMgTgBjBAAAAFVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGT9A/D7CEpoBngoGyAIsAAAAAMQHyEABeAgCABjQBAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQZPSD8IAHx8ABeBgLwBjQAAAAAawbIIAFgGAVAGOAAAAGVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk8YPwYAdGwAFIiBiACLAAAAAAYAMYAAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGTdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQZN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk3Y/wAAB/gAAACAAAD/AAAAEAAAH+AAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGTdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQRN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk3Y/wAAB/gAAACAAAD/AAAAEAAAH+AAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGTdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQRN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk3Y/wAAB/gAAACAAAD/AAAAEAAAH+AAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGTdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQRN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk3Y/wAAB/gAAACAAAD/AAAAEAAAH+AAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGTdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQRN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk3Y/wAAB/gAAACAAAD/AAAAEAAAH+AAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EETdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQZN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+xBk3Y/wAAB/gAAACAAAD/AAAAEAAAH+AAAAIAAAP8AAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy45OS41VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7EGTdj/AAAH+AAAAIAAAP8AAAAQAAAf4AAAAgAAA/wAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjk5LjVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//sQZN2P8AAAf4AAAAgAAA/wAAABAAAB/gAAACAAAD/AAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTEFNRTMuOTkuNVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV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';
const $ = s => document.querySelector(s);
const MAX_LTL_SERVERS = 50;
const LTL_FETCH_CONCURRENCY = 8;
const combinedFetchAt = new WeakMap();
let combinedServerFilter = '';
const combinedReloads = new Map();
const isCombinedTimeline = type => type === 'combined' || type === 'combinedHome';
const timelineRefreshers = new Map();
const titles = {
  local:'ローカル',home:'ホーム',homeRestricted:'ホーム（非LTL投稿のみ）',notifications:'通知',dm:'DM',profile:'プロフィール',
  search:'検索',voice:'通話のルーム',events:'イベント',announcements:'お知らせ',
  public:'連合',bookmarks:'ブックマーク',favourites:'お気に入り',lists:'リスト',
  supporters:'サポーター',finance:'運営資金',mixed:'LTL＋ホーム',combined:'複数サーバーLTL',combinedHome:'複数サーバLTL+ホーム',followRequests:'フォロー申請'
};
const catalogue = {...titles,settings:'設定'};
const utilityPaths = {
  dm:'conversations',profile:'accounts/verify_credentials',voice:'voice/rooms',events:'events',
  announcements:'announcements',favourites:'favourites',lists:'lists',supporters:'instance/supporters',followRequests:'follow_requests'
};
const paths = {local:'/api/v1/timelines/local?limit=30',public:'/api/v1/timelines/federated?limit=30',home:'/api/v1/timelines/home?limit=30',notifications:'/api/v1/notifications?limit=30',bookmarks:'/api/v1/bookmarks?limit=30'};
let authenticated = false, view = 'local', sequence = 0, cursor, mixedState, localDomain = 'my.best-friends.chat';
let ownAccountId = null, editingStatus = null, editingMedia = [], editingSensitive = false, redraftMedia = [];
const retainedMedia = new Map();
let replyStatus = null, draftEmojiMode = false;
let profileStatusesSupported = false;
let mediaUploadSupported = false;
let mastodonAuthenticated = false;
let apiRetryAt = 0;
const pendingReads = new Map();
function notice(message = '') { $('#notice').textContent = message; }
async function api(url, data, method = 'POST') {
  if (data === undefined && pendingReads.has(url)) return pendingReads.get(url);
  const request = apiRequest(url,data,method);
  if (data !== undefined) return request;
  pendingReads.set(url,request);
  try { return await request; } finally { pendingReads.delete(url); }
}
async function apiRequest(url, data, method) {
  if (data === undefined && url.startsWith('/api/') && Date.now() < apiRetryAt) {
    const error = new Error('API制限中です。'+Math.ceil((apiRetryAt-Date.now())/1000)+'秒後に再試行します。');
    error.status = 429; throw error;
  }
  const response = await fetch(url, data === undefined ? {} : {method,headers:{'Content-Type':'application/json'},...(['POST','PUT','PATCH','DELETE'].includes(method) ? {body:JSON.stringify(data)} : {})});
  const result = await response.json();
  if (!response.ok) {
    if (response.status === 429) {
      const retry = response.headers.get('Retry-After');
      const seconds = Number(retry) || (retry ? Math.ceil((Date.parse(retry)-Date.now())/1000) : 60) || 60;
      apiRetryAt = Math.max(apiRetryAt,Date.now()+Math.max(1,seconds)*1000);
    }
    const message = response.status === 404
      ? (result.upstream ? '接続先サーバーで取得先が見つかりません（404） '+(result.error || '') : '取得先が見つかりません（404） '+url.split('?')[0])
      : result.error || '通信に失敗しました';
    const error = new Error(message); error.status = response.status; throw error;
  }
  return result;
}
function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined) node.textContent = text;
  return node;
}
function safeUrl(value) {
  try { const u = new URL(value); return u.protocol === 'https:' ? u.href : null; } catch { return null; }
}
const customEmoji = new Map();
const customEmojiCategories = new Map();
function emojiMap(list) {
  const map = new Map(customEmoji);
  for (const emoji of Array.isArray(list) ? list : []) {
    const url = safeUrl(emoji.url?.url || emoji.url || emoji.static_url);
    if (emoji.shortcode && url) map.set(emoji.shortcode,url);
  }
  return map;
}
async function loadCustomEmoji() {
  try {
    const result = await api('/api/v1/custom_emojis');
    const entries = Array.isArray(result) ? result : result.items || [];
    for (const [code,url] of emojiMap(entries)) customEmoji.set(code,url);
    for (const emoji of entries) {
      const category = typeof emoji.category === 'string' ? emoji.category.trim() : '';
      if (emoji.shortcode && category) customEmojiCategories.set(emoji.shortcode,category);
    }
    if ($('#reaction-picker')?.open) drawReactionPicker();
  } catch { /* Status-provided emoji remain available if the catalogue is unavailable. */ }
}
function previewDraftEmoji() {
  const preview = $('#emoji-preview'), text = $('#draft').value;
  preview.replaceChildren();
  if (/:([a-zA-Z0-9_+-]+):/g.test(text) && [...text.matchAll(/:([a-zA-Z0-9_+-]+):/g)].some(m => customEmoji.has(m[1]))) {
    preview.append(emojiText(text,customEmoji)); preview.hidden = false;
  } else preview.hidden = true;
}
function emojiText(text,map) {
  const fragment = document.createDocumentFragment();
  let end = 0;
  for (const match of String(text).matchAll(/:([a-zA-Z0-9_+-]+):/g)) {
    const url = map.get(match[1]); if (!url) continue;
    fragment.append(document.createTextNode(text.slice(end,match.index)));
    const img = el('img','custom-emoji'); img.src = url; img.alt = match[0]; img.title = match[0];
    fragment.append(img); end = match.index+match[0].length;
  }
  fragment.append(document.createTextNode(text.slice(end))); return fragment;
}
function webLinkUrl(value) {
  if (typeof value !== 'string' || !/^(?:https?|ttps?|ttp):\/\//i.test(value)) return null;
  const normalized = /^ttps?:/i.test(value) || /^ttp:/i.test(value) ? 'h'+value : value;
  try {
    const url = new URL(normalized);
    return ['http:','https:'].includes(url.protocol) && url.hostname ? url.href : null;
  } catch { return null; }
}
function linkedText(text,map) {
  const fragment = document.createDocumentFragment();
  let end = 0;
  for (const match of text.matchAll(/(?<![a-zA-Z0-9_])(?:https?|ttps?|ttp):\/\/[^\s<>"'「」『』。、，！？]+/gi)) {
    const label = match[0].replace(/[.,!?;:）)\]】]+$/g,'');
    const href = webLinkUrl(label);
    if (!href) continue;
    fragment.append(emojiText(text.slice(end,match.index),map));
    const link = el('a','',label); link.href = href; link.target = '_blank'; link.rel = 'noopener noreferrer';
    fragment.append(link); end = match.index+label.length;
  }
  fragment.append(emojiText(text.slice(end),map)); return fragment;
}
function richContent(html,emojis) {
  const parsed = new DOMParser().parseFromString(html || '', 'text/html');
  const target = el('div','content');
  const map = emojiMap(emojis);
  function copy(source, dest) {
    for (const child of source.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        dest.append(dest.closest('a,code') ? emojiText(child.textContent,map) : linkedText(child.textContent,map)); continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE || ['SCRIPT','STYLE'].includes(child.tagName)) continue;
      const tag = child.tagName.toLowerCase();
      if (['p','br','a','span','strong','em','blockquote','code'].includes(tag)) {
        const n = el(tag);
        if (tag === 'a') { const href = webLinkUrl(child.getAttribute('href')); if (href) { n.href = href; n.target = '_blank'; n.rel = 'noopener noreferrer'; } }
        copy(child,n); dest.append(n);
      } else copy(child,dest);
    }
  }
  copy(parsed.body,target); return target;
}
function paintPost(card,visibility) {
  card.dataset.visibility = visibility;
  card.classList.remove('colored','light-post','dark-post');
  const color = ['unlisted','private','direct'].includes(visibility) ? postColors[visibility] : null;
  if (!color) { card.style.removeProperty('--post-color'); return; }
  card.style.setProperty('--post-color',color);
  const alpha = (100-prefs.transparency)/100;
  const backdrop = [25,30,46];
  const rgb = color.slice(1).match(/[\da-f]{2}/gi).map((v,i) => (parseInt(v,16)*alpha+backdrop[i]*(1-alpha))/255)
    .map(v => v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4);
  const light = .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2] > .179;
  card.classList.add('colored',light ? 'light-post' : 'dark-post');
}
function profileTrigger(node,account,source) {
  if (!account) return;
  node.classList.add('profile-trigger'); node.tabIndex = 0; node.setAttribute('role','button');
  node.setAttribute('aria-label',(account.display_name || account.acct || account.username || '')+'のプロフィール');
  node.onclick = e => { e.stopPropagation(); showProfile(account,source); };
  node.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); node.click(); } };
}
function visibilityIcon(visibility) {
  if (!['private','direct'].includes(visibility)) return null;
  const icon = el('span','visibility-icon visibility-'+visibility);
  icon.title = visibility === 'private' ? 'フォロワー限定' : 'DM';
  icon.setAttribute('aria-label',icon.title); icon.setAttribute('role','img');
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('fill','none'); svg.setAttribute('stroke','currentColor');
  svg.setAttribute('stroke-width','2'); svg.setAttribute('stroke-linecap','round'); svg.setAttribute('stroke-linejoin','round');
  const path = document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',visibility === 'private' ? 'M7 10V7a5 5 0 0 1 10 0v3 M5 10h14v11H5z M12 14v3' : 'M3 5h18v14H3z M3 6l9 7 9-7');
  svg.append(path); icon.append(svg); return icon;
}
function isRemoteAccount(account,source) {
  const domain = account?.domain || (account?.acct?.includes('@') ? account.acct.split('@').at(-1) : source);
  return !!domain && domain.toLowerCase() !== localDomain.toLowerCase();
}
function fullAccountHandle(account,source) {
  const acct = String(account?.acct || account?.username || '').replace(/^@+/,'');
  if (!acct) return '';
  if (acct.includes('@')) return '@'+acct;
  const domain = account?.domain || source || localDomain;
  return '@'+acct+(domain ? '@'+domain : '');
}
let activePostMenu = null;
function closePostMenu() {
  if (!activePostMenu) return;
  activePostMenu.button.setAttribute('aria-expanded','false');
  activePostMenu.menu.remove(); activePostMenu = null;
}
document.addEventListener('pointerdown',e => {
  if (activePostMenu && !activePostMenu.menu.contains(e.target) && !activePostMenu.button.contains(e.target)) closePostMenu();
});
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && activePostMenu) {
    const button = activePostMenu.button; closePostMenu(); button.focus();
  }
});
window.addEventListener('resize',closePostMenu);
document.addEventListener('scroll',closePostMenu,true);
function statusLink(status) { return safeUrl(status.url) || safeUrl(status.uri); }
async function localStatus(status,external) {
  if (!external) return status;
  if (status.reblog || status.boost) return localStatus(status.reblog || status.boost,true);
  const url = statusLink(status);
  if (!url) throw new Error('投稿のURLを確認できませんでした。');
  // Mycroblog resolves an ActivityPub URL directly to a local status ID.
  const lookupUrls = [...new Set([safeUrl(status.uri),url].filter(Boolean))];
  for (const uri of lookupUrls) {
    try {
      const result = await api('/api/v1/statuses/lookup?'+new URLSearchParams({uri}));
      if (result?.id) return result;
    } catch (e) {
      if (![404,405,501].includes(e.status)) throw e;
    }
  }
  const links = new Set([safeUrl(status.url),safeUrl(status.uri)].filter(Boolean));
  const query = new URLSearchParams({q:url,resolve:'true',limit:'10'});
  const typed = new URLSearchParams(query); typed.set('type','statuses');
  // Mycroblog and Mastodon expose different search endpoints and response shapes.
  for (const route of ['/api/v1/statuses/search?'+query, '/api/v2/search?'+typed, '/api/v1/search?'+query]) {
    try {
      const page = await api(route);
      const entries = Array.isArray(page) ? page : page.items || page.statuses || [];
      const found = entries.find(s => s.id && [s.url,s.uri].some(link => links.has(safeUrl(link))));
      if (found) return found;
    } catch (e) {
      if (e.status === 401 || e.status === 429) throw e;
    }
  }
  throw new Error('接続先サーバーでこの投稿を取得できませんでした。投稿のリンクを開いて確認してください。');
}
async function copyStatusLink(status) {
  const url = statusLink(status);
  if (!url) throw new Error('投稿のURLを確認できませんでした。');
  await navigator.clipboard.writeText(url);
}
async function showThread(status) {
  const context = await api('/api/v1/statuses/'+encodeURIComponent(status.id)+'/context');
  const dialog = el('dialog','thread-dialog'), head = el('div','dialog-head');
  const close = el('button','outline','閉じる'); close.onclick = () => dialog.close();
  head.append(el('h2','','スレッド'),close); dialog.append(head);
  const feed = el('div','thread-feed');
  for (const s of [...(context.ancestors || []),status,...(context.descendants || [])]) feed.append(postCard(s));
  dialog.append(feed); document.body.append(dialog);
  dialog.addEventListener('close',() => dialog.remove(),{once:true});
  dialog.showModal();
}
function statusAction(id,action,data = {}) {
  return api('/status-action/'+encodeURIComponent(id)+'/'+action,data,'POST');
}
async function prepareStatusDraft(status,mode) {
  if (mode !== 'redraft' && (draftImages.length || $('#draft').value || quotedStatus || editingStatus || redraftMedia.length)) {
    if (!confirm('現在の下書きを置き換えますか？')) return;
  }
  const source = await statusAction(status.id,'source');
  const text = source.text ?? source.status;
  if (typeof text !== 'string') throw new Error('投稿の編集用テキストを取得できませんでした。');
  if (mode === 'redraft') {
    await statusAction(status.id,'delete');
  }
  for (const image of draftImages) URL.revokeObjectURL(image.url);
  draftImages.length = 0; renderDraftImages(); clearQuote(); clearReply();
  editingStatus = mode === 'edit' ? status.id : null;
  editingSensitive = mode === 'edit' && !!status.sensitive;
  editingMedia = mode === 'edit' ? (status.media_attachments || []).map(m => m.id) : [];
  redraftMedia = mode === 'redraft' ? (status.media_attachments || []).map(m => m.id) : [];
  retainedMedia.clear();
  for (const media of status.media_attachments || []) retainedMedia.set(media.id,media);
  renderDraftImages(); $('#media-sensitive').checked = !!status.sensitive && hasSensitiveMedia();
  const warning = source.spoiler_text ?? status.spoiler_text ?? '';
  $('#cw-text').value = warning;
  $('#cw-row').hidden = !warning;
  $('#draft-cw').classList.toggle('on',!!warning);
  $('#draft').value = text; $('#visibility').value = status.visibility || 'public';
  $('#submit').textContent = editingStatus ? '編集を保存' : '投稿';
  $('#cancel-edit').hidden = !editingStatus;
  $('#draft').dispatchEvent(new Event('input',{bubbles:true})); $('#draft').focus();
  if (mode === 'redraft') await refreshTimelines();
}
function postMenuButton(status,external) {
  const button = el('button','post-menu-button','⋯');
  button.type = 'button'; button.title = '投稿メニュー'; button.setAttribute('aria-label','投稿メニュー');
  button.setAttribute('aria-haspopup','menu'); button.setAttribute('aria-expanded','false');
  button.onclick = () => {
    if (activePostMenu?.button === button) return closePostMenu();
    closePostMenu();
    const menu = el('div','post-menu'); menu.setAttribute('role','menu');
    const own = !external && ownAccountId && status.account?.id === ownAccountId;
    const add = (icon,label,action) => {
      const item = el('button','post-menu-item'); item.type = 'button'; item.setAttribute('role','menuitem');
      item.append(el('span','post-menu-icon',icon),el('span','',label));
      item.onclick = async () => {
        closePostMenu();
        try { await action(); } catch (e) { notice(e.message); }
      };
      menu.append(item);
    };
    const authenticatedAction = action => async () => {
      if (!authenticated) throw new Error('ログインしてください。');
      return action(await localStatus(status,external));
    };
    add('↗','リンクをコピー',() => copyStatusLink(status));
    add('⇧','共有',async () => {
      const url = statusLink(status); if (!url) throw new Error('投稿のURLを確認できませんでした。');
      if (navigator.share) await navigator.share({url}); else await copyStatusLink(status);
    });
    add('☆',status.bookmarked ? 'ブックマークを解除' : 'ブックマーク',authenticatedAction(async s => {
      const updated = await api('/api/v1/statuses/'+s.id+'/bookmark',{},s.bookmarked ? 'DELETE' : 'POST');
      status.bookmarked = updated.bookmarked; await refreshTimelines();
    }));
    add('≡','スレッドを表示',authenticatedAction(showThread));
    add('♧',status.muted ? 'スレッドのミュートを解除' : 'スレッドをミュート',authenticatedAction(async s => {
      const updated = await api('/api/v1/statuses/'+s.id+'/mute',{},s.muted ? 'DELETE' : 'POST');
      status.muted = updated.muted;
    }));
    if (own) {
      add('✎','編集',authenticatedAction(s => prepareStatusDraft(s,'edit')));
      add('⌖',status.pinned ? 'ピン留めを解除' : 'プロフィールにピン留め',authenticatedAction(async s => {
        const unpin = !!s.pinned;
        await statusAction(s.id,unpin ? 'unpin' : 'pin');
        status.pinned = !unpin;
      }));
      add('▤','削除して書き直す',authenticatedAction(s => prepareStatusDraft(s,'redraft')));
      add('♜','削除',authenticatedAction(async s => {
        if (!confirm('この投稿を削除しますか？')) return;
        await statusAction(s.id,'delete'); await refreshTimelines();
      }));
    }
    (button.closest('dialog') || document.body).append(menu);
    const rect = button.getBoundingClientRect(), box = menu.getBoundingClientRect();
    menu.style.left = Math.max(4,Math.min(rect.right-box.width,window.innerWidth-box.width-4))+'px';
    menu.style.top = Math.max(4,Math.min(rect.bottom+4,window.innerHeight-box.height-4))+'px';
    activePostMenu = {button,menu}; button.setAttribute('aria-expanded','true');
    menu.querySelector('button')?.focus();
  };
  return button;
}
function postCard(item) {
  const status = item.boost || item;
  const card = el('article','post');
  card.tabIndex = -1;
  paintPost(card,status.visibility);
  if (item.boost) card.append(el('div','boost',`${item.account.display_name || item.account.acct} がブースト`));
  const head = el('div','post-head');
  const avatar = el('img','avatar'); avatar.alt = ''; const avatarUrl = safeUrl(status.account.avatar?.small?.url || status.account.avatar); if (avatarUrl) avatar.src = avatarUrl; avatar.loading = 'lazy';
  const identity = el('div','identity');
  const displayName = el('strong');
  if (isRemoteAccount(status.account,item._source)) {
    displayName.classList.add('remote-display-name'); displayName.title = '他のサーバーのアカウント';
  }
  displayName.append(emojiText(status.account.display_name || status.account.username || '',emojiMap(status.account.emojis)));
  identity.append(displayName,el('small','',fullAccountHandle(status.account,item._source)));
  profileTrigger(avatar,status.account,item._source); profileTrigger(identity,status.account,item._source);
  const time = el('time','time post-age'); time.dateTime = status.created_at;
  time.title = new Date(status.created_at).toLocaleString('ja-JP'); updateNotificationAge(time);
  const detail = el('button','post-age-button'); detail.type = 'button';
  detail.title = '投稿の詳細を表示'; detail.setAttribute('aria-label','投稿の詳細を表示');
  detail.append(time); detail.onclick = () => showPostDetail(status,item._source);
  head.append(avatar,identity);
  const visibility = visibilityIcon(status.visibility); if (visibility) head.append(visibility);
  const menu = postMenuButton(status,!!item._source);
  head.append(menu,detail); card.append(head);
  const content = richContent(status.content,status.emojis);
  if (status.sensitive || status.spoiler_text) {
    const details = el('details');
    details.dataset.defaultReveal = status.spoiler_text ? 'cw' : 'nsfw';
    details.open = status.spoiler_text ? prefs.showCw : prefs.showNsfw;
    details.append(el('summary','cw',status.spoiler_text || '閲覧注意'),content); card.append(details);
  } else card.append(content);
  const quoted = status.quote?.quoted_status || (status.quote?.account ? status.quote : null);
  if (quoted?.account) {
    const quote = el('div','quoted-post');
    quote.append(el('strong','',quoted.account.display_name || quoted.account.acct || ''),richContent(quoted.content,quoted.emojis));
    card.append(quote);
  }
  const attachments = status.media_attachments || [];
  let mediaTarget = card;
  if (status.sensitive && attachments.some(m => safeUrl(m.url || m.preview_url))) {
    const reveal = el('details','sensitive-media');
    reveal.dataset.defaultReveal = 'nsfw';
    reveal.open = prefs.showNsfw;
    reveal.append(el('summary','','センシティブなメディアを表示'));
    card.append(reveal); mediaTarget = reveal;
  }
  const images = attachments.filter(m => m.type === 'image' && safeUrl(m.url || m.preview_url));
  const imageGrid = images.length > 1 ? el('div','post-image-grid') : null;
  if (imageGrid) {
    imageGrid.dataset.count = String(images.length);
    mediaTarget.append(imageGrid);
  }
  for (const m of attachments) {
    const url = safeUrl(m.url || m.preview_url);
    if (!url) continue;
    if (m.type === 'image') {
      const img = el('img','media'); img.src = url; img.alt = m.description || ''; img.loading = 'lazy';
      const preview = el('button','image-trigger'); preview.setAttribute('aria-label','画像をプレビュー');
        preview.append(img); preview.onclick = () => showImage(url,img.alt); (imageGrid || mediaTarget).append(preview);
    } else if (['video','gifv','audio'].includes(m.type)) {
      const player = el(m.type === 'audio' ? 'audio' : 'video','media');
      player.src = url; player.controls = true; player.preload = 'metadata';
      const poster = safeUrl(m.preview_url); if (poster && player.tagName === 'VIDEO') player.poster = poster;
        mediaTarget.append(player);
    } else {
        const a = el('a','','添付メディアを開く'); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; mediaTarget.append(a);
    }
  }
  renderReactions(card,status,!!item._source);
  let resolvedStatus = item._source ? null : status;
  async function getActionStatus() {
    if (!authenticated) throw new Error('操作するにはログインしてください。');
    if (!resolvedStatus) resolvedStatus = await localStatus(status,true);
    return resolvedStatus;
  }
  async function runAction(button,action) {
    button.disabled = true;
    try { await action(await getActionStatus()); }
    catch(e) { notice(e.message); } finally { button.disabled = false; }
  }
  const actions = el('div','actions');
  const configs = [
    ['↩','返信','reply'],
    ['♡','お気に入り','favourited','favourite','favourite'],
    ['⇄','ブースト','boosted','boost','boost'],
    ['❝','引用','quote'],
    ['☆','保存','bookmarked','bookmark','bookmark']
  ];
  for (const [icon,label,key,on,off] of configs) {
    if (key === 'reply') {
      const button = el('button'); button.title = label; button.setAttribute('aria-label',label);
      button.append(el('span','action-icon',icon)); button.onclick = () => runAction(button,startReply); actions.append(button); continue;
    }
    if (key === 'quote') {
      const button = el('button'); button.title = label; button.setAttribute('aria-label',label);
      button.append(el('span','action-icon',icon),el('span','action-label',label));
      button.onclick = () => runAction(button,startQuote); actions.append(button); continue;
    }
    const button = el('button',status[key] ? 'on' : '');
    button.append(el('span','action-icon',icon),el('span','action-label',label));
    button.title = {favourited:'お気に入りに登録・解除',boosted:'ブースト・解除',bookmarked:'ブックマークに保存・解除'}[key] || label;
    button.setAttribute('aria-label',label); button.setAttribute('aria-pressed',String(!!status[key]));
    button.onclick = () => runAction(button,async target => {
      const updated = await api('/api/v1/statuses/'+target.id+'/'+(target[key] ? off : on),{},target[key] ? 'DELETE' : 'POST');
      target[key] = updated[key]; status[key] = updated[key];
      if (updated.reactions) { status.reactions = updated.reactions; renderReactions(card,status,!!item._source); }
      button.classList.toggle('on',!!target[key]); button.setAttribute('aria-pressed',String(!!target[key])); notice();
    });
    actions.append(button);
  }
  const reaction = el('button'); reaction.type = 'button'; reaction.title = 'リアクション';
  reaction.setAttribute('aria-label','リアクション'); reaction.append(el('span','action-icon','☺'));
  reaction.onclick = () => runAction(reaction,target => openReactionPicker(card,target,reaction)); actions.append(reaction);
  head.insertBefore(actions,menu); return card;
}
function reactionGlyph(name,emoji) {
  const url = safeUrl(emoji?.url?.url || emoji?.url || emoji?.static_url) || customEmoji.get(name);
  if (!url) return document.createTextNode(name);
  const img = el('img','custom-emoji'); img.src = url; img.alt = name; return img;
}
function renderReactions(card,status,readOnly = false) {
  card.querySelector(':scope > .reaction-list')?.remove();
  const reactions = (status.reactions || []).filter(r => r.count > 0);
  if (!reactions.length) return;
  const row = el('div','reaction-list');
  for (const r of reactions) {
    const button = el('button','reaction-chip'+(r.me ? ' on' : ''));
    button.title = r.me ? 'リアクションを解除' : 'このリアクションを付ける';
    button.append(reactionGlyph(r.name,r.emoji),document.createTextNode(' '+r.count));
    button.disabled = readOnly;
    button.onclick = () => changeReaction(card,status,r.me ? null : r.name,button);
    row.append(button);
  }
  card.append(row);
}
async function changeReaction(card,status,emoji,button) {
  if (!authenticated) return notice('リアクションにはログインしてください。');
  if (button) button.disabled = true;
  try {
    const updated = await api('/api/v1/statuses/'+status.id+'/reaction',emoji ? {emoji} : {},emoji ? 'PUT' : 'DELETE');
    status.reactions = updated.reactions || []; renderReactions(card,status); notice();
    $('#reaction-picker').close();
  } catch(e) { notice(e.message); }
  finally { if (button) button.disabled = false; }
}
const reactionGroups = [
  ['☺','顔',['😊','😂','🤣','😃','😍','🥰','😎','🤔','😮','😢','😭','😡','🥺','😴','🙃','😅']],
  ['👋','手・人',['👋','👍','👎','👏','🙏','👌','✌️','🙌','💪','🤝','🫶']],
  ['🐾','動物',['🐶','🐱','🐼','🐧','🐰','🦊','🐸','🐻','🐾']],
  ['🍴','食べ物',['🍎','🍰','🍣','🍜','🍕','🍙','☕','🍺','🍵']],
  ['✈','旅行',['✈️','🚀','🚗','🚃','🌍','🏠']],
  ['⚽','活動',['⚽','🎉','🎮','🎵','🎨','🏆']],
  ['♡','記号',['❤️','💜','💙','💚','💛','🔥','✨','⭐','✅','❗']]
];
let reactionContext = null, reactionCategory = 'recent';
let recentReactions = [];
try { recentReactions = JSON.parse(localStorage.getItem('friends-desk-recent-reactions') || '[]'); } catch {}
function rememberReaction(name) {
  recentReactions = [name,...recentReactions.filter(n => n !== name)].slice(0,24);
  try { localStorage.setItem('friends-desk-recent-reactions',JSON.stringify(recentReactions)); } catch {}
}
function drawReactionPicker() {
  const options = $('#reaction-options'), categories = $('#reaction-categories');
  options.replaceChildren(); categories.replaceChildren();
  const query = $('#reaction-search').value.trim().toLowerCase().replace(/^:|:$/g,'');
  const groups = [['◷','よく使う絵文字',recentReactions],['✦','カスタム絵文字',[...customEmoji.keys()]],...reactionGroups];
  for (const [icon,label] of groups) {
    const button = el('button','reaction-category',icon); button.type = 'button'; button.title = label;
    button.setAttribute('aria-label',label); button.classList.toggle('active',reactionCategory === label || (reactionCategory === 'recent' && label === 'よく使う絵文字'));
    button.onclick = () => { reactionCategory = label; $('#reaction-search').value = ''; drawReactionPicker(); };
    categories.append(button);
  }
  let found = 0;
  for (const [,label,names] of groups) {
    if (!query && reactionCategory === 'recent' && !['よく使う絵文字','カスタム絵文字'].includes(label) && !(recentReactions.length === 0 && label === '顔')) continue;
    if (!query && reactionCategory !== 'recent' && reactionCategory !== label) continue;
    const matches = names.filter(n => !query || (n+' '+label+' '+(customEmojiCategories.get(n) || '')).toLowerCase().includes(query));
    if (!matches.length) continue;
    const sections = new Map();
    for (const name of matches) {
      const heading = label === 'カスタム絵文字' ? customEmojiCategories.get(name) || 'カテゴリなし' : label;
      if (!sections.has(heading)) sections.set(heading,[]);
      sections.get(heading).push(name);
    }
    for (const [heading,groupNames] of sections) {
      const section = el('section','reaction-group'), grid = el('div','reaction-grid');
      section.append(el('h3','',heading),grid); options.append(section);
      for (const name of groupNames) {
      const button = el('button','reaction-option'); button.type = 'button'; button.title = name;
      button.setAttribute('aria-label',name); button.append(reactionGlyph(name));
      button.onclick = async () => {
        if (draftEmojiMode) {
          const draft = $('#draft'), value = customEmoji.has(name) ? ':'+name+':' : name;
          draft.setRangeText(value,draft.selectionStart,draft.selectionEnd,'end');
          draft.dispatchEvent(new Event('input',{bubbles:true}));
          rememberReaction(name); $('#reaction-picker').close(); draft.focus(); return;
        }
        if (!reactionContext) return;
        const {card,status} = reactionContext;
        await changeReaction(card,status,name,button);
        if (!$('#reaction-picker').open) rememberReaction(name);
      };
        grid.append(button); found++;
      }
    }
  }
  if (!found) options.append(el('div','panel-message','該当する絵文字はありません'));
}
function openReactionPicker(card,status,anchor) {
  if (!authenticated) return notice('リアクションにはログインしてください。');
  draftEmojiMode = false; reactionContext = {card,status}; reactionCategory = 'recent';
  const picker = $('#reaction-picker'); $('#reaction-search').value = ''; drawReactionPicker();
  if (!picker.open) picker.show();
  const rect = anchor.getBoundingClientRect(), width = picker.offsetWidth, height = picker.offsetHeight;
  picker.style.left = Math.max(8,Math.min(window.innerWidth-width-8,rect.left))+'px';
  picker.style.top = Math.max(8,Math.min(window.innerHeight-height-8,rect.bottom+4))+'px';
  $('#reaction-search').focus();
}
$('#reaction-search').oninput = drawReactionPicker;
document.addEventListener('click',e => {
  const picker = $('#reaction-picker');
  if (picker.open && !picker.contains(e.target) && !e.target.closest('#draft-emoji, button[title="リアクション"]')) picker.close();
});
$('#reaction-close').onclick = () => $('#reaction-picker').close();
$('#reaction-picker').addEventListener('close',() => { draftEmojiMode = false; reactionContext = null; });
let quotedStatus = null;
function clearQuote() {
  quotedStatus = null; $('#quote-preview').replaceChildren(); $('#quote-preview').hidden = true;
}
function startQuote(status) {
  if (!authenticated) return notice('引用するにはログインしてください。');
  quotedStatus = status;
  const preview = $('#quote-preview'), close = el('button','outline','引用を解除'); close.type = 'button';
  close.onclick = clearQuote;
  const body = el('div','quote-body');
  body.append(el('strong','',status.account?.display_name || status.account?.acct || ''),richContent(status.content,status.emojis));
  preview.replaceChildren(body,close); preview.hidden = false;
  $('#draft').focus();
}
function clearReply() {
  replyStatus = null; $('#reply-preview').replaceChildren(); $('#reply-preview').hidden = true;
}
function startReply(status) {
  if (!authenticated) return notice('返信するにはログインしてください。');
  replyStatus = status;
  const preview = $('#reply-preview'), cancel = el('button','outline','解除');
  cancel.type = 'button'; cancel.onclick = clearReply;
  preview.replaceChildren(el('span','','返信先　'+(status.account?.display_name || status.account?.acct || '')),cancel);
  preview.hidden = false; $('#visibility').value = status.visibility || 'public'; $('#draft').focus();
}
$('#draft-cw').onclick = () => {
  $('#cw-row').hidden = !$('#cw-row').hidden;
  $('#draft-cw').classList.toggle('on',!$('#cw-row').hidden);
  if (!$('#cw-row').hidden) $('#cw-text').focus(); else $('#cw-text').value = '';
};
$('#draft-emoji').onclick = () => {
  draftEmojiMode = true; reactionCategory = 'recent'; $('#reaction-search').value = ''; drawReactionPicker();
  const picker = $('#reaction-picker'); if (!picker.open) picker.show();
  const rect = $('#draft-emoji').getBoundingClientRect();
  picker.style.left = Math.max(8,Math.min(window.innerWidth-picker.offsetWidth-8,rect.left))+'px';
  picker.style.top = Math.max(8,Math.min(window.innerHeight-picker.offsetHeight-8,rect.bottom+4))+'px';
  $('#reaction-search').focus();
};
$('#attachment-file').onchange = e => {
  const files = [...e.target.files]; e.target.value = '';
  addDraftFiles(files);
};
function addDraftFiles(files) {
  if (postingMedia) return;
  for (const file of files) {
    if (!/^(image|video)\//.test(file.type) || file.size > 39*1024*1024) { notice('添付形式またはサイズを確認してください。'); continue; }
    if (draftImages.length >= 4) { notice('添付は4件までです。'); break; }
    draftImages.push({file,url:URL.createObjectURL(file),description:'',id:null});
  }
  renderDraftImages();
}
const composerDropZone = $('.composer');
let fileDragDepth = 0;
function isFileDrag(event) {
  return Array.from(event.dataTransfer?.types || []).includes('Files');
}
function clearFileDrag() {
  fileDragDepth = 0;
  composerDropZone.classList.remove('file-drag-over');
}
composerDropZone.addEventListener('dragenter',event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  fileDragDepth++;
  if (!postingMedia) composerDropZone.classList.add('file-drag-over');
});
composerDropZone.addEventListener('dragover',event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = postingMedia ? 'none' : 'copy';
});
composerDropZone.addEventListener('dragleave',event => {
  if (!fileDragDepth) return;
  fileDragDepth--;
  if (!fileDragDepth) clearFileDrag();
});
composerDropZone.addEventListener('drop',event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  clearFileDrag();
  addDraftFiles(Array.from(event.dataTransfer.files));
});
document.addEventListener('dragend',clearFileDrag);
function newMixedState() {
  return {sources:['local','home'].map(type => ({type,cursor:null,done:false,items:[]})),seen:new Set()};
}
async function mixedPage(state) {
  async function fill(source) {
    while (!source.items.length && !source.done) {
      const page = await api(paths[source.type]+(source.cursor ? '&cursor='+encodeURIComponent(source.cursor) : ''));
      source.cursor = page.next_cursor; source.done = !source.cursor;
      source.items = (page.items || []).filter(s => source.type === 'local' || isOwnBoostOrQuote(s) ||
        (ownAccountId && s.account?.id === ownAccountId && s.visibility === 'unlisted') ||
        (s.account?.domain && s.account.domain.toLowerCase() !== localDomain));
    }
  }
  const items = [];
  while (items.length < 30) {
    await Promise.all(state.sources.map(fill));
    const available = state.sources.filter(s => s.items.length);
    if (!available.length) break;
    available.sort((a,b) => Date.parse(b.items[0].created_at)-Date.parse(a.items[0].created_at));
    const item = available[0].items.shift(), id = item.id;
    if (!state.seen.has(id)) { state.seen.add(id); items.push(item); }
  }
  const hasMore = state.sources.some(s => s.items.length || !s.done);
  return {items,next_cursor:hasMore ? 'more' : null};
}
function isRestrictedHomePost(status) {
  return ['unlisted','private','direct'].includes((status.boost || status).visibility) ||
    isOwnBoostOrQuote(status);
}
function isOwnBoostOrQuote(status) {
  return !!ownAccountId && status.account?.id === ownAccountId && !!(status.boost || status.quote);
}
async function restrictedHomePage(next,pollOnly = false) {
  let cursor = next, items = [], pages = 0;
  const seen = new Set();
  do {
    const page = await api(paths.home+(cursor ? '&cursor='+encodeURIComponent(cursor) : ''));
    items.push(...(page.items || []).filter(isRestrictedHomePost));
    cursor = page.next_cursor; pages++;
    if (!cursor || seen.has(cursor)) { cursor = null; break; }
    seen.add(cursor);
  } while (!items.length && pages < (pollOnly ? 1 : 3));
  return {items,next_cursor:cursor};
}
async function getPage(type, next, state, pollOnly = false) {
  if (!authenticated && ['home','homeRestricted','mixed','combinedHome','notifications','bookmarks','dm','profile','search','voice','events','announcements','favourites','lists','followRequests','supporters','finance'].includes(type)) throw new Error('ログインしてください。');
  if (type === 'homeRestricted') return restrictedHomePage(next,pollOnly);
  if (type === 'mixed') return mixedPage(state);
  if (type === 'combined') return combinedPage(state,combinedServerFilter);
  if (type === 'combinedHome') return combinedHomePage(state,combinedServerFilter);
  if (type === 'search') return {items:[]};
  if (type === 'finance') {
    const now = new Date(), from = new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-5,1)).toISOString().slice(0,10);
    const query = new URLSearchParams({granularity:'month',from,to:now.toISOString().slice(0,10)});
    const [cost,income] = await Promise.allSettled(['cost_totals','income_totals'].map(p => api('/api/v1/instance/'+p+'?'+query)));
    if (cost.status === 'rejected' && income.status === 'rejected') throw cost.reason;
    return {items:[{cost:cost.value,income:income.value}]};
  }
  if (utilityPaths[type]) {
    const query = new URLSearchParams();
    if (!['profile','announcements','lists'].includes(type)) query.set('limit','30');
    if (next && !['profile','announcements','lists'].includes(type)) query.set('cursor',next);
    const page = await api('/api/v1/'+utilityPaths[type]+'?'+query);
    return type === 'profile' ? {items:[page]} : page;
  }
  return api(paths[type]+(next ? '&cursor='+encodeURIComponent(next) : ''));
}
async function combinedPage(state,filter = '') {
  if (!state.combined) {
    if (!prefs.servers.length) throw new Error('設定でLTLサーバーを指定してください。');
    const selected = prefs.servers.filter(s => !filter || s.host === filter);
    state.combined = {
      sources:(selected.length ? selected : prefs.servers).map(s => ({...s,cursor:null,done:false,items:[],cursors:new Set()})),
      seen:new Set(),warnings:[]
    };
  }
  const group = state.combined;
  async function fill(s) {
    if (s.done || s.items.length) return;
    try {
      const query = new URLSearchParams({host:s.host,type:s.type});
      if (s.cursor) query.set('cursor',s.cursor);
      const page = await api('/external-timeline?'+query);
      s.items = (page.items || []).map(item => ({...item,_source:s.host}));
      s.cursor = page.next_cursor;
      if (!s.cursor || s.cursors.has(s.cursor)) s.done = true;
      else s.cursors.add(s.cursor);
    } catch(e) {
      s.done = true; group.warnings.push(s.host+' · '+e.message);
    }
  }
  const items = [];
  while (items.length < 30) {
    for (let i = 0; i < group.sources.length; i += LTL_FETCH_CONCURRENCY) {
      await Promise.all(group.sources.slice(i,i+LTL_FETCH_CONCURRENCY).map(fill));
    }
    const available = group.sources.filter(s => s.items.length);
    if (!available.length) break;
    available.sort((a,b) => Date.parse(b.items[0].created_at)-Date.parse(a.items[0].created_at));
    const item = available[0].items.shift(), key = item._source+':'+item.id;
    if (!group.seen.has(key)) { group.seen.add(key); items.push(item); }
  }
  return {items,next_cursor:group.sources.some(s => s.items.length || !s.done) ? 'more' : null,warnings:group.warnings};
}
async function combinedHomePage(state,filter = '') {
  if (!state.combinedHome) state.combinedHome = {
    sources:[{type:'home',cursor:null,done:false,items:[]},{type:'combined',cursor:null,done:!prefs.servers.length,items:[]}],
    externalState:{},seen:new Set(),warnings:[]
  };
  const group = state.combinedHome;
  async function fill(source) {
    if (source.done || source.items.length) return;
    if (source.type === 'home') {
      const page = await api(paths.home+(source.cursor ? '&cursor='+encodeURIComponent(source.cursor) : ''));
      source.items = page.items || []; source.cursor = page.next_cursor; source.done = !source.cursor;
    } else {
      const page = await combinedPage(group.externalState,filter);
      source.items = page.items || []; source.done = !page.next_cursor;
      group.warnings = page.warnings || [];
    }
  }
  const items = [];
  while (items.length < 30) {
    await Promise.all(group.sources.map(fill));
    const available = group.sources.filter(s => s.items.length);
    if (!available.length) break;
    available.sort((a,b) => Date.parse(b.items[0].created_at)-Date.parse(a.items[0].created_at));
    const item = available[0].items.shift();
    const keys = [item.uri,item.url, item._source ? item._source+':'+item.id : 'local:'+item.id].filter(Boolean);
    const duplicate = keys.some(key => group.seen.has(key));
    for (const key of keys) group.seen.add(key);
    if (!duplicate) items.push(item);
  }
  return {items,next_cursor:group.sources.some(s => s.items.length || !s.done) ? 'more' : null,warnings:group.warnings};
}
function notificationCard(item) {
  const block = el('article','notification-row'); block.dataset.notificationType = item.type;
  const icons = {favourite:'☆',follow:'♙',boost:'⇄',reaction:'✦',mention:'＠',update:'✎'};
  const messages = {favourite:'さんがあなたの投稿をお気に入りに登録しました',follow:'さんにフォローされました',
    boost:'さんがあなたの投稿をブーストしました',reaction:'さんがあなたの投稿にリアクションしました',mention:'さんがあなたにメンションしました',update:'さんが投稿を編集しました'};
  block.append(el('span','notification-icon',icons[item.type] || '•'));
  const body = el('div','notification-body'), head = el('div','notification-line');
  const avatar = el('img','notification-avatar'); avatar.alt = '';
  const url = safeUrl(item.account?.avatar?.small?.url || item.account?.avatar); if (url) avatar.src = url;
  const actor = el('strong');
  actor.append(emojiText(item.account?.display_name || item.account?.acct || item.account?.username || 'ユーザー',emojiMap(item.account?.emojis)));
  profileTrigger(avatar,item.account); profileTrigger(actor,item.account);
  const description = el('span','notification-description');
  description.append(actor,document.createTextNode(messages[item.type] || ' · '+(item.type || '通知')));
  head.append(avatar,description);
  if (item.created_at) {
    const age = el('time','notification-age'); age.dateTime = item.created_at;
    updateNotificationAge(age); head.append(age);
  }
  body.append(head);
  if (item.status) {
    const status = item.status.boost || item.status;
    if (status.sensitive || status.spoiler_text) {
      const details = el('details','notification-excerpt');
        details.dataset.defaultReveal = status.spoiler_text ? 'cw' : 'nsfw';
        details.open = status.spoiler_text ? prefs.showCw : prefs.showNsfw;
      details.append(el('summary','',status.spoiler_text || '閲覧注意'),richContent(status.content,status.emojis)); body.append(details);
    } else {
      const excerpt = richContent(status.content,status.emojis); excerpt.classList.add('notification-excerpt'); body.append(excerpt);
    }
  } else if (item.type === 'follow' && item.account) {
    const handle = el('div','notification-excerpt','@'+(item.account.acct || '')); body.append(handle);
  }
  block.append(body);
  return block;
}
function updateNotificationAge(node) {
  const seconds = Math.max(0,Math.floor((Date.now()-Date.parse(node.dateTime))/1000));
  if (!Number.isFinite(seconds)) { node.textContent = ''; return; }
  node.textContent = seconds < 60 ? seconds+'秒前'
    : seconds < 3600 ? Math.floor(seconds/60)+'分前'
    : seconds < 86400 ? Math.floor(seconds/3600)+'時間前'
    : Math.floor(seconds/86400)+'日前';
}
function accountSummary(account) {
  const card = el('article','post');
  const head = el('div','post-head'), avatar = el('img','avatar');
  const url = safeUrl(account.avatar?.small?.url || account.avatar); if (url) avatar.src = url;
  avatar.alt = '';
  const name = el('div','identity');
  profileTrigger(avatar,account); profileTrigger(name,account);
  const displayName = el('strong'); displayName.append(emojiText(account.display_name || account.username || '',emojiMap(account.emojis)));
  name.append(displayName,el('small','','@'+(account.acct || '')));
  head.append(avatar,name); card.append(head);
  if (account.note) card.append(richContent(account.note));
  if (account.url && safeUrl(account.url)) {
    const link = el('a','','プロフィールを開く'); link.href = safeUrl(account.url); link.target = '_blank'; link.rel = 'noopener noreferrer'; card.append(link);
  }
  return card;
}
let profileRequest = 0;
function profileView(account,localId) {
  const view = el('div','profile-view'), banner = el('div','profile-banner');
  const headerUrl = safeUrl(account.header?.large?.url || account.header?.url || account.header);
  if (headerUrl) { const image = el('img'); image.src = headerUrl; image.alt = ''; banner.append(image); }
  const avatar = el('img','profile-avatar'); avatar.alt = '';
  const avatarUrl = safeUrl(account.avatar?.large?.url || account.avatar?.small?.url || account.avatar);
  if (avatarUrl) avatar.src = avatarUrl;
  banner.append(avatar); view.append(banner);
  const info = el('div','profile-info'), name = el('h2');
  name.append(emojiText(account.display_name || account.username || '',emojiMap(account.emojis)));
  info.append(name,el('div','profile-handle','@'+(account.acct || '')));
  if (account.note) info.append(richContent(account.note,account.emojis));
  const stats = el('div','profile-stats');
  if (account.created_at && !Number.isNaN(Date.parse(account.created_at))) {
    const date = new Date(account.created_at); stats.append(el('span','',date.getFullYear()+'年'+(date.getMonth()+1)+'月に登録'));
  }
  if (account.following_count !== undefined) stats.append(el('span','','フォロー '+account.following_count));
  if (account.followers_count !== undefined) stats.append(el('span','','フォロワー '+account.followers_count));
  info.append(stats); view.append(info);
  if (Array.isArray(account.fields)) {
    const fields = el('div','profile-fields');
    for (const field of account.fields) {
      const row = el('div','profile-field'); row.append(el('strong','',field.name || ''),richContent(field.value));
      if (field.verified_at) row.append(el('small','','✓ リンク認証済み'));
      fields.append(row);
    }
    info.append(fields);
  }
  if (authenticated && localId) {
    const controls = el('div','profile-actions'); info.append(controls);
    if (localId === ownAccountId) {
      const edit = el('a','outline','サーバーでプロフィールを編集');
      edit.href = 'https://my.best-friends.chat/settings'; edit.target = '_blank'; edit.rel = 'noopener noreferrer'; controls.append(edit);
    } else {
      let relationship = {}, revision = 0;
      const render = rel => {
        relationship = rel || relationship;
        const r = relationship; controls.replaceChildren();
        const follow = el('button','outline',r.requested ? '申請を取り消す' : r.following ? 'フォロー解除' : 'フォロー');
        follow.onclick = () => change('follow',r.following || r.requested ? 'DELETE' : 'POST');
        const bell = el('button','outline profile-bell'+(r.notify ? ' on' : ''));
        const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
        svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('fill','none'); svg.setAttribute('stroke','currentColor');
        svg.setAttribute('stroke-width','2'); svg.setAttribute('stroke-linecap','round'); svg.setAttribute('stroke-linejoin','round');
        const path = document.createElementNS('http://www.w3.org/2000/svg','path');
        path.setAttribute('d','M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9 M10 20a2 2 0 0 0 4 0');
        svg.append(path); bell.append(svg);
        bell.title = r.notify ? '投稿通知をオフ' : '投稿通知をオン'; bell.setAttribute('aria-label',bell.title);
        bell.onclick = () => change('subscribe',r.notify ? 'DELETE' : 'POST');
        const menu = el('button','outline','⋯'); menu.title = 'プロフィールメニュー';
        menu.setAttribute('aria-label',menu.title); menu.onclick = () => profileActionMenu(menu,account,localId,r,change);
        controls.append(follow,bell,menu);
      };
      async function change(path,method,data = {}) {
        revision++;
        try {
          const result = await api('/api/v1/accounts/'+localId+'/'+path,data,method);
          render(result?.id ? result : relationship);
        } catch(e) { notice(e.message); }
      }
      render({});
      const initialRevision = revision;
      (async () => {
        try {
          const q = new URLSearchParams({id:localId});
          const result = await api('/api/v1/accounts/relationships?'+q);
          const rel = (Array.isArray(result) ? result : result.items || [])[0];
          if (rel && revision === initialRevision) render(rel);
        } catch { /* Keep the follow button available if relationship lookup fails. */ }
      })();
    }
  }
  const tabs = el('div','profile-tabs'), feed = el('div','profile-posts');
  view.append(tabs,feed);
  let generation = 0;
  async function loadTab(type,append = false,cursor = null) {
    const ticket = ++generation;
    if (!append) feed.replaceChildren();
    if (!localId) { feed.append(el('div','panel-message','接続先で投稿を取得できません。')); return; }
    if (!profileStatusesSupported) {
      feed.append(el('div','panel-message','CustomStyle のサーバーを再起動してから、ページを再読み込みしてください。')); return;
    }
    const loading = el('div','panel-message','読み込み中…'); feed.append(loading);
    try {
      const query = new URLSearchParams({limit:'30'});
      if (cursor) query.set('cursor',cursor);
      if (type === 'posts') query.set('exclude_replies','true');
      if (type === 'media') query.set('only_media','true');
      const page = await api('/api/v1/accounts/'+encodeURIComponent(localId)+'/statuses?'+query);
      if (ticket !== generation) return;
      loading.remove();
      const items = Array.isArray(page) ? page : page.items || [];
      const filtered = items.filter(s => type === 'media' ? (s.media_attachments || []).length :
        type === 'links' ? /<a\s/i.test(s.content || '') : type === 'articles' ? s.type === 'article' || !!s.article : true);
      for (const status of filtered) feed.append(postCard(status));
      const next = !Array.isArray(page) && page.next_cursor;
      if (next) {
        const more = el('button','outline','さらに読み込む');
        more.onclick = () => { more.remove(); loadTab(type,true,next); }; feed.append(more);
      } else if (!feed.children.length) feed.append(el('div','panel-message','表示する投稿はありません'));
    } catch(e) { if (ticket === generation) loading.textContent = e.message; }
  }
  for (const [type,label] of [['posts','投稿'],['replies','投稿と返信'],['media','メディア'],['links','リンク'],['articles','記事']]) {
    const button = el('button','',label); button.type = 'button'; button.classList.toggle('active',type === 'posts');
    button.onclick = () => { tabs.querySelectorAll('button').forEach(b => b.classList.toggle('active',b === button)); loadTab(type); };
    tabs.append(button);
  }
  loadTab('posts'); return view;
}
function profileActionMenu(button,account,id,rel,change) {
  if (activePostMenu?.button === button) return closePostMenu();
  closePostMenu();
  const menu = el('div','post-menu'); menu.setAttribute('role','menu');
  const handle = fullAccountHandle(account);
  function add(icon,label,action) {
    const item = el('button','post-menu-item'); item.type = 'button'; item.setAttribute('role','menuitem');
    item.append(el('span','post-menu-icon',icon),el('span','',label));
    item.onclick = async () => { closePostMenu(); try { await action(); } catch(e) { notice(e.message); } };
    menu.append(item);
  }
  function composeMention(direct) {
    const draft = $('#draft');
    if (direct && draft.value.trim() && !confirm('現在の下書きをDMに変更しますか？')) return;
    if (!draft.value.includes(handle)) draft.setRangeText(handle+' ',draft.selectionStart,draft.selectionEnd,'end');
    if (direct) { clearReply(); clearQuote(); $('#visibility').value = 'direct'; paintComposer(); }
    draft.dispatchEvent(new Event('input',{bubbles:true})); draft.focus();
  }
  add('@',handle+'さんにメンション',() => composeMention(false));
  add('✉',handle+'さんにダイレクトメッセージ',() => composeMention(true));
  add('↗','プロフィールを共有する',async () => {
    const url = safeUrl(account.url); if (!url) throw new Error('プロフィールURLを取得できませんでした。');
    if (navigator.share) await navigator.share({url}); else await navigator.clipboard.writeText(url);
  });
  if (rel.following || rel.requested) {
    add('⇄',rel.show_boosts === false ? 'ブーストを表示する' : 'ブーストを非表示にする',
      () => change('follow','POST',{show_boosts:rel.show_boosts === false}));
  }
  add('☷','リストに追加または外す',() => manageAccountLists(id));
  add('♧',rel.muting ? 'ミュートを解除' : handle+'さんをミュート',() => change('mute',rel.muting ? 'DELETE' : 'POST'));
  add('⊘',rel.blocking ? 'ブロックを解除' : handle+'さんをブロック',async () => {
    if (rel.blocking || confirm('このユーザーをブロックしますか？')) await change('block',rel.blocking ? 'DELETE' : 'POST');
  });
  add('⚑',handle+'さんを通報',() => reportAccount(id));
  document.body.append(menu);
  const rect = button.getBoundingClientRect(), box = menu.getBoundingClientRect();
  menu.style.left = Math.max(4,Math.min(rect.right-box.width,window.innerWidth-box.width-4))+'px';
  menu.style.top = Math.max(4,Math.min(rect.bottom+4,window.innerHeight-box.height-4))+'px';
  activePostMenu = {button,menu}; button.setAttribute('aria-expanded','true');
  menu.querySelector('button')?.focus();
}
async function reportAccount(id) {
  const category = prompt('通報理由を入力してください（スパム: spam、違反: violation、その他: other）','other');
  if (!category) return;
  if (!['spam','violation','other'].includes(category)) return notice('理由は spam、violation、other から選んでください。');
  const comment = prompt('通報内容を入力してください。',''); if (comment === null || !confirm('モデレーターに通報しますか？')) return;
  try { await api('/api/v1/reports',{account_id:id,category,comment}); notice('通報を送信しました。'); } catch(e) { notice(e.message); }
}
async function manageAccountLists(id) {
  try {
    const [page,membership] = await Promise.all([api('/api/v1/lists'),api('/api/v1/accounts/'+id+'/lists')]);
    const lists = Array.isArray(page) ? page : page.items || [];
    const current = new Set((Array.isArray(membership) ? membership : membership.items || []).map(l => l.id));
    if (!lists.length) return notice('先にリストを作成してください。');
    const dialog = el('dialog','list-membership-dialog'), head = el('div','dialog-head');
    const close = el('button','outline','閉じる'); close.onclick = () => dialog.close();
    head.append(el('h2','','リストへの追加・解除'),close); dialog.append(head);
    const changes = new Map();
    for (const list of lists) {
      const row = el('label','list-membership-row'), check = el('input'); check.type = 'checkbox';
      check.checked = current.has(list.id);
      check.onchange = () => changes.set(list.id,check.checked);
      row.append(check,el('span','',list.title || list.name)); dialog.append(row);
    }
    const save = el('button','outline','保存'); save.onclick = async () => {
      save.disabled = true;
      try {
        for (const [listId,checked] of changes) {
          if (checked === current.has(listId)) continue;
          await api('/api/v1/lists/'+listId+'/accounts/'+id,{},checked ? 'POST' : 'DELETE');
          if (checked) current.add(listId); else current.delete(listId);
        }
        dialog.close();
      } catch(e) { notice(e.message); } finally { save.disabled = false; }
    };
    dialog.append(save); document.body.append(dialog);
    dialog.addEventListener('close',() => dialog.remove(),{once:true}); dialog.showModal();
  } catch(e) { notice(e.message); }
}
function closeProfile() {
  profileRequest++;
  document.querySelector('.profile-overlay')?.remove();
}
function detailColumnStack() {
  const count = prefs.extraColumns.length+1;
  const index = prefs.profileColumn === 'last' ? count-1 : Math.min(count-1,Math.max(0,Number(prefs.profileColumn)-1 || 0));
  return $('#workspace').querySelector('.timeline-stack[data-column="'+index+'"]');
}
async function showPostDetail(status,source) {
  closeProfile();
  const ticket = ++profileRequest, stack = detailColumnStack();
  if (!stack) return;
  const overlay = el('section','profile-overlay post-detail-overlay');
  const head = el('div','timeline-head'), close = el('button','outline','閉じる');
  close.onclick = closeProfile; head.append(el('strong','','投稿の詳細'),close);
  const content = el('div','profile-content post-detail-content');
  content.append(postCard(source ? {...status,_source:source} : status));
  overlay.append(head,content); stack.append(overlay);
  try {
    const resolved = await localStatus(status,!!source);
    const context = await api('/api/v1/statuses/'+encodeURIComponent(resolved.id)+'/context');
    if (ticket !== profileRequest || !overlay.isConnected) return;
    const target = postCard(resolved);
    target.classList.add('detail-target');
    content.replaceChildren(...(context.ancestors || []).map(s => postCard(s)),target,
      ...(context.descendants || []).map(s => postCard(s)));
    content.scrollTop = Math.max(0,target.offsetTop-content.offsetTop);
  } catch(e) {
    if (ticket !== profileRequest || !overlay.isConnected) return;
    content.append(el('div','panel-message','スレッドを取得できませんでした。'+e.message));
    const url = statusLink(status);
    if (url) {
      const link = el('a','detail-original-link','元の投稿を開く');
      link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; content.append(link);
    }
  }
}
async function showProfile(account,source) {
  closeProfile();
  const ticket = ++profileRequest;
  const stack = detailColumnStack();
  if (!stack) return;
  const overlay = el('section','profile-overlay');
  const head = el('div','timeline-head'), close = el('button','outline','閉じる');
  close.onclick = closeProfile;
  head.append(el('strong','','プロフィール'),close);
  const content = el('div','profile-content');
  content.append(profileView(account,source ? null : account.id)); overlay.append(head,content); stack.append(overlay);
  if (!source && account.id && authenticated) {
    try {
      const result = await api('/api/v1/accounts/'+encodeURIComponent(account.id));
      if (ticket === profileRequest && overlay.isConnected) content.replaceChildren(profileView(result,result.id));
    } catch { /* Keep the available account details. */ }
  } else if (source && authenticated) {
    try {
      const handle = account.acct?.includes('@') ? account.acct : account.acct+'@'+(account.domain || source);
      const query = new URLSearchParams({q:handle,resolve:'true',limit:'10'});
      const result = await api('/api/v1/accounts/search?'+query);
      const match = (result.items || result || []).find(a => a.acct?.toLowerCase() === handle.toLowerCase());
      if (match && ticket === profileRequest && overlay.isConnected) content.replaceChildren(profileView(match,match.id));
    } catch { /* Keep the public account details supplied by the timeline. */ }
  }
}
function profileColumnOptions() {
  const select = $('#profile-column'), count = prefs.extraColumns.length+1;
  select.replaceChildren();
  const last = el('option','','最後の列（既定）'); last.value = 'last'; select.append(last);
  for (let i = 1; i <= count; i++) {
    const option = el('option','',i+'列目'); option.value = String(i); select.append(option);
  }
  select.value = prefs.profileColumn === 'last' || Number(prefs.profileColumn) > count ? 'last' : String(prefs.profileColumn);
}
$('#profile-column').onchange = e => { prefs.profileColumn = e.target.value; savePrefs(); closeProfile(); };
function searchForm() {
  const box = el('div','post'), form = el('form','search-form');
  const input = el('input'); input.type = 'search'; input.placeholder = '@ユーザー名@サーバー名 または投稿を検索'; input.maxLength = 300; input.required = true;
  const submit = el('button','','検索'); submit.type = 'submit';
  const results = el('div'); form.append(input,submit); box.append(form,results);
  form.onsubmit = async e => {
    e.preventDefault(); const q = input.value.trim(); if (!q) return;
    submit.disabled = true; results.textContent = '検索中…';
    try {
      const query = new URLSearchParams({q,limit:'20',resolve:'true'});
      const [accounts,statuses] = await Promise.allSettled([
        api('/api/v1/accounts/search?'+query),api('/api/v1/statuses/search?'+new URLSearchParams({q,limit:'20'}))
      ]);
      results.replaceChildren();
      if (accounts.status === 'fulfilled') for (const a of accounts.value.items || []) results.append(accountSummary(a));
      if (statuses.status === 'fulfilled') for (const s of statuses.value.items || []) results.append(postCard(s));
      for (const r of [accounts,statuses]) if (r.status === 'rejected') results.append(el('div','panel-message',r.reason.message));
      if (!results.children.length) results.textContent = '検索結果はありません。';
    } finally { submit.disabled = false; }
  };
  return box;
}
function utilityCard(type,item) {
  if (type === 'profile') return profileView(item,item.id);
  if (type === 'followRequests') {
    const card = accountSummary(item.account || item);
    for (const [verb,label] of [['accept','承認'],['reject','拒否']]) {
      const button = el('button','outline',label); button.onclick = async () => {
        try { await api('/api/v1/follow_requests/'+(item.account || item).id+'/'+verb,{}); card.remove(); }
        catch(e) { notice(e.message); }
      }; card.append(button);
    }
    return card;
  }
  if (type === 'dm') return item.last_status ? postCard(item.last_status) : el('article','post','DM');
  if (type === 'supporters') return item.account ? accountSummary(item.account) : el('article','post','サポーター');
  if (type === 'announcements') {
    const card = el('article','post'); card.append(el('strong','',item.title || 'お知らせ'),richContent(item.content)); return card;
  }
  if (type === 'events' || type === 'voice') {
    const card = el('article','post');
    card.append(el('strong','',item.title || item.name || titles[type]),el('div','content',item.description || ''));
    if (item.starts_at) card.append(el('small','',new Date(item.starts_at).toLocaleString('ja-JP')));
    if (type === 'voice') {
      card.append(el('small','','参加者 '+(item.participants_count ?? 0)));
      const join = el('button','outline','通話に参加'); join.onclick = () => joinVoiceRoom(item);
      card.append(join);
    } else {
      const controls = el('div','profile-actions');
      for (const [answer,label] of [['going','参加'],['maybe','保留'],['declined','不参加']]) {
        const b = el('button','outline',label); b.classList.toggle('on',item.viewer?.answer === answer);
        b.onclick = async () => {
          try {
            await api('/api/v1/events/'+item.id+'/rsvp',{answer},'PUT');
            controls.querySelectorAll('button').forEach(x => x.classList.remove('on')); b.classList.add('on');
          } catch(e) { notice(e.message); }
        }; controls.append(b);
      }
      const board = el('button','outline','掲示板'), feed = el('div'); board.onclick = () => openEventBoard(item,feed);
      controls.append(board); card.append(controls,feed);
    }
    return card;
  }
  if (type === 'lists') {
    const card = el('article','post'), button = el('button','outline',item.name || 'リスト');
    const list = el('div'); button.onclick = async () => {
      if (list.children.length) { list.replaceChildren(); return; }
      list.textContent = '読み込み中…';
      try {
        const page = await api('/api/v1/timelines/list/'+encodeURIComponent(item.id)+'?limit=30');
        list.replaceChildren(...(page.items || []).map(postCard));
        if (!list.children.length) list.textContent = '投稿はありません。';
      } catch(e) { list.textContent = e.message; }
    };
    const rename = el('button','outline','名前を変更'), remove = el('button','outline','削除');
    rename.onclick = async () => {
      const name = prompt('リスト名',item.title || item.name || ''); if (!name?.trim()) return;
      try { await api('/api/v1/lists/'+item.id,{name:name.trim()},'PATCH'); button.textContent = name.trim(); }
      catch(e) { notice(e.message); }
    };
    remove.onclick = async () => {
      if (!confirm('このリストを削除しますか？')) return;
      try { await api('/api/v1/lists/'+item.id,{},'DELETE'); card.remove(); } catch(e) { notice(e.message); }
    };
    const members = el('button','outline','メンバー');
    members.onclick = async () => {
      list.textContent = '読み込み中…';
      try {
        const page = await api('/api/v1/lists/'+item.id+'/accounts');
        list.replaceChildren();
        for (const account of page.items || []) {
          const row = accountSummary(account), del = el('button','outline','リストから削除');
          del.onclick = async () => { try { await api('/api/v1/lists/'+item.id+'/accounts/'+account.id,{},'DELETE'); row.remove(); } catch(e) { notice(e.message); } };
          row.append(del); list.append(row);
        }
        if (!list.children.length) list.textContent = 'メンバーはいません。';
      } catch(e) { list.textContent = e.message; }
    };
    card.append(button,rename,remove,members,list); return card;
  }
  if (type === 'finance') {
    const card = el('article','post');
    for (const [label,data,field] of [['運営費',item.cost,'totals'],['収入',item.income,'net']]) {
      card.append(el('strong','',label));
      if (!data) { card.append(el('div','panel-message','公開されていません')); continue; }
      for (const period of data.periods || []) {
        const amounts = (period[field] || []).map(m => m.amount+' '+m.currency).join(' / ');
        card.append(el('div','content',period.label+'　'+(amounts || '—')));
      }
    }
    return card;
  }
  return null;
}
async function openEventBoard(event,feed) {
  if (feed.children.length) { feed.replaceChildren(); return; }
  feed.textContent = '読み込み中…';
  try {
    const page = await api('/api/v1/events/'+event.id+'/board');
    feed.replaceChildren(...(page.items || []).map(postCard));
    const form = el('form','search-form'), input = el('input'); input.required = true; input.placeholder = '掲示板に投稿';
    const send = el('button','outline','投稿'); send.type = 'submit'; form.append(input,send);
    form.onsubmit = async e => {
      e.preventDefault();
      try { const s = await api('/api/v1/events/'+event.id+'/board',{text:input.value}); input.value = ''; feed.prepend(postCard(s)); }
      catch(err) { notice(err.message); }
    }; feed.prepend(form);
  } catch(e) { feed.textContent = e.message; }
}
function renderEntry(type,item) {
  const node = type === 'notifications' ? notificationCard(item) : utilityCard(type,item) || postCard(item);
  if (item.id) node.dataset.entryKey = (item._source || '')+':'+item.id;
  return node;
}
function renderSearch(type,feed) {
  if (type === 'events' || type === 'voice') {
    const create = el('button','outline',type === 'events' ? 'イベントを作成' : '通話ルームを作成');
    create.onclick = () => createGathering(type); feed.append(create);
  }
  if (type === 'lists') {
    const create = el('button','outline','リストを作成');
    create.onclick = async () => {
      const name = prompt('リスト名'); if (!name?.trim()) return;
      try { await api('/api/v1/lists',{name:name.trim()}); setupPanels(); await load(); } catch(e) { notice(e.message); }
    };
    feed.append(create);
  }
  if (type === 'search') feed.append(searchForm());
  if (type === 'notifications') {
    const head = feed.closest('.timeline-panel')?.querySelector('.timeline-head');
    if (!head) return;
    head.querySelector('.notification-tabs')?.remove();
    const tabs = el('div','notification-tabs');
    const current = feed.classList.contains('mentions-only') ? 'mention' : 'all';
    for (const [filter,label] of [['all','すべて'],['mention','メンション']]) {
      const button = el('button','',label); button.type = 'button';
      button.classList.toggle('active',filter === current); button.setAttribute('aria-pressed',String(filter === current));
      button.onclick = () => {
        feed.classList.toggle('mentions-only',filter === 'mention');
        tabs.querySelectorAll('button').forEach(b => {
          b.classList.toggle('active',b === button); b.setAttribute('aria-pressed',String(b === button));
        });
      };
      tabs.append(button);
    }
    head.firstElementChild.after(tabs);
  }
}
function createGathering(type) {
  const dialog = el('dialog','gathering-dialog'), form = el('form','gathering-form');
  const head = el('div','dialog-head'), close = el('button','outline','閉じる'); close.type = 'button';
  close.onclick = () => dialog.close();
  head.append(el('h2','',type === 'events' ? 'イベントを作成' : '通話ルームを作成'),close);
  const name = el('input'); name.required = true; name.maxLength = 100;
  const desc = el('textarea'); desc.maxLength = type === 'events' ? 3000 : 500;
  const label = (text,input) => { const l = el('label','',text); l.append(input); form.append(l); };
  label('名前',name); label('説明',desc);
  let start, end;
  if (type === 'events') {
    start = el('input'); start.type = 'datetime-local'; start.required = true;
    end = el('input'); end.type = 'datetime-local'; end.required = true;
    label('開始日時',start); label('終了日時',end);
  }
  const submit = el('button','','作成'); submit.type = 'submit'; form.append(submit);
  form.onsubmit = async e => {
    e.preventDefault(); submit.disabled = true;
    try {
      if (type === 'events' && Date.parse(end.value) <= Date.parse(start.value)) throw new Error('終了日時を開始日時より後にしてください。');
      const result = await api(type === 'events' ? '/api/v1/events' : '/api/v1/voice/rooms',
        type === 'events' ? {title:name.value,description:desc.value,starts_at:new Date(start.value).toISOString(),
          ends_at:new Date(end.value).toISOString(),time_zone:Intl.DateTimeFormat().resolvedOptions().timeZone}
          : {name:name.value,description:desc.value});
      dialog.close(); setupPanels(); await load();
      if (type === 'voice') await joinVoiceRoom(result.room,result);
    } catch(err) { notice(err.message); } finally { submit.disabled = false; }
  };
  dialog.append(head,form); document.body.append(dialog);
  dialog.addEventListener('close',() => dialog.remove(),{once:true}); dialog.showModal();
}
async function load(append = false) {
  const ticket = ++sequence;
  notice();
  const type = view;
  if (!append) { cursor = null; mixedState = newMixedState(); }
  $('#more').hidden = true;
  $('#updated').textContent = '読み込み中…';
  if (isCombinedTimeline(type) && !append) combinedFetchAt.set($('#feed'),Date.now());
  try {
    const page = await getPage(type,append ? cursor : null,mixedState);
    if (ticket !== sequence) return;
    const feed = $('#feed'), panel = feed.closest('.timeline-panel'), scrollTop = panel?.scrollTop || 0;
    if (!append) feed.replaceChildren();
    if (!append) renderSearch(type,feed);
    cursor = page.next_cursor;
    for (const item of page.items || []) {
      feed.append(renderEntry(type,item));
    }
    if (!append && panel) panel.scrollTop = scrollTop;
    $('#more').hidden = !cursor;
    if (page.warnings?.length) notice('取得できないサーバー　'+page.warnings.join(' / '));
    $('#updated').textContent = new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'})+' 更新';
  } catch (e) {
    if (ticket !== sequence) return;
    $('#updated').textContent = ''; notice(e.message);
    $('#more').hidden = !append || !cursor;
  }
}
async function refreshTimelines() {
  const refreshable = ['local','home','homeRestricted','public','mixed','combined','combinedHome','notifications','bookmarks','favourites','dm'];
  const tasks = [];
  if (refreshable.includes(view)) tasks.push(load());
  for (const [feed,refresh] of timelineRefreshers) {
    if (feed.isConnected) tasks.push(refresh());
  }
  await Promise.all(tasks);
}
async function login() {
  try { notice('認証ページを準備しています…'); const result = await api('/login',{}); location.href = result.url; }
  catch (e) { notice(e.message); }
}
function renderMastodonConnection() {
  const button = $('#mastodon-connect');
  button.textContent = mastodonAuthenticated ? 'best-friends.chat からログアウト' : 'ログインしてLTLに追加';
  $('#mastodon-state').textContent = mastodonAuthenticated ? ' 接続中' : ' 未接続';
  const include = $('#mastodon-include');
  include.hidden = !mastodonAuthenticated;
  include.textContent = prefs.servers.some(s => s.host === 'best-friends.chat' && s.type === 'mastodon')
    ? 'LTL一覧から外す' : 'LTL一覧に追加';
}
function renderComposerAccount(account) {
  const avatar = safeUrl(account.avatar?.large?.url || account.avatar?.small?.url || account.avatar);
  const image = $('#composer-avatar');
  if (avatar) image.src = avatar; else image.removeAttribute('src');
  image.hidden = !avatar;
  const name = account.display_name || account.username || account.acct;
  $('#composer-account-name').replaceChildren(emojiText(name,emojiMap(account.emojis)));
  const url = safeUrl(account.url || account.uri) || 'https://my.best-friends.chat/@'+encodeURIComponent(account.username || account.acct);
  for (const link of [$('#composer-avatar-link'),$('#composer-profile-link')]) {
    link.href = url;
    link.onclick = e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault(); showProfile(account);
    };
  }
  $('#composer-heading').hidden = true; $('#composer-account').hidden = false;
}
$('#mastodon-include').onclick = () => {
  const index = prefs.servers.findIndex(s => s.host === 'best-friends.chat');
  if (index >= 0) prefs.servers.splice(index,1);
  else if (prefs.servers.length < MAX_LTL_SERVERS) prefs.servers.push({host:'best-friends.chat',type:'mastodon'});
  else { $('#settings-message').textContent = 'サーバー一覧を50件未満にしてください。'; return; }
  savePrefs(); $('#server-list').value = prefs.servers.map(s => s.host+' '+s.type).join('\n');
  renderMastodonConnection(); $('#settings-message').textContent = 'LTL一覧を更新しました。';
  setupPanels(); load();
};
$('#mastodon-connect').onclick = async () => {
  const button = $('#mastodon-connect'); button.disabled = true;
  try {
    if (mastodonAuthenticated) {
      await api('/external-logout',{}); mastodonAuthenticated = false;
      renderMastodonConnection();
      $('#settings-message').textContent = 'best-friends.chat からログアウトしました。';
      setupPanels(); load();
      return;
    }
    if (!authenticated) throw new Error('先に CustomStyle にログインしてください。');
    if (!prefs.servers.some(s => s.host === 'best-friends.chat') && prefs.servers.length >= MAX_LTL_SERVERS)
      throw new Error('サーバー一覧を50件未満にしてください。');
    const result = await api('/external-login',{}); location.href = result.url;
  } catch (e) { $('#settings-message').textContent = e.message; }
  finally { button.disabled = false; }
};
async function init() {
  try {
    const session = await api('/session');
    authenticated = session.authenticated;
    mastodonAuthenticated = session.mastodonAuthenticated === true;
    const currentUrl = new URL(location.href);
    if (currentUrl.searchParams.get('mastodon') === 'connected' && mastodonAuthenticated) {
      const existing = prefs.servers.find(s => s.host === 'best-friends.chat');
      if (existing) existing.type = 'mastodon';
      else if (prefs.servers.length < MAX_LTL_SERVERS) prefs.servers.push({host:'best-friends.chat',type:'mastodon'});
      savePrefs(); currentUrl.searchParams.delete('mastodon');
      history.replaceState(null,'',currentUrl.pathname+currentUrl.search+currentUrl.hash);
    }
    renderMastodonConnection();
    profileStatusesSupported = session.capabilities?.profileStatuses === true;
    mediaUploadSupported = session.capabilities?.mediaUpload === true;
    if (authenticated) {
      try {
        const me = await api('/api/v1/accounts/verify_credentials');
        ownAccountId = me.id;
        renderComposerAccount(me);
        if (me.domain) localDomain = me.domain.toLowerCase();
        $('#account-detail').textContent = me.display_name+' · @'+me.acct;
      } catch (e) { if (e.status !== 429) notice(e.message); }
      $('#login').textContent = 'ログアウト';
      $('#login').onclick = async () => { try { await api('/logout',{}); location.reload(); } catch(e) { notice(e.message); } };
      $('#session-action').textContent = 'ログアウト';
      $('#session-action').onclick = $('#login').onclick;
      $('#submit').textContent = '投稿';
    } else { $('#login').onclick = login; $('#session-action').onclick = login; }
    setupPanels();
    checkNotificationSound();
    await load();
    loadCustomEmoji();
  } catch (e) { notice(e.message); }
}
function renderCombinedFilter(menu) {
  const summary = menu.querySelector('summary');
  summary.replaceChildren(document.createTextNode('フィルター'));
  if (combinedServerFilter) {
    const selected = el('span','combined-filter-selected',combinedServerFilter);
    const clear = el('button','combined-filter-clear','×'); clear.type = 'button';
    clear.setAttribute('aria-label','サーバーフィルターを解除');
    clear.onclick = e => {
      e.preventDefault(); e.stopPropagation(); combinedServerFilter = '';
      document.querySelectorAll('.combined-filter').forEach(other => { other.open = false; renderCombinedFilter(other); });
      for (const reload of combinedReloads.values()) reload();
    };
    summary.append(selected,clear);
  }
  const list = menu.querySelector('.combined-filter-list'); list.replaceChildren();
  for (const [host,label] of [['','すべて'],...prefs.servers.map(s => [s.host,s.host])]) {
    const button = el('button','outline',label); button.type = 'button';
    button.setAttribute('aria-pressed',String(combinedServerFilter === host));
    button.onclick = () => {
      menu.open = false;
      if (combinedServerFilter === host) return;
      combinedServerFilter = host;
      document.querySelectorAll('.combined-filter').forEach(other => { other.open = false; renderCombinedFilter(other); });
      for (const reload of combinedReloads.values()) reload();
    };
    list.append(button);
  }
  if (!prefs.servers.length) list.append(el('span','','サーバーが設定されていません。'));
}
function combinedFilterMenu() {
  const menu = el('details','combined-filter'), summary = el('summary','outline','フィルター');
  menu.append(summary,el('div','combined-filter-list')); renderCombinedFilter(menu);
  menu.addEventListener('toggle',() => { if (menu.open) renderCombinedFilter(menu); });
  return menu;
}
function timelineTopButton(panel) {
  const button = el('button','outline timeline-top-button','↑'); button.type = 'button';
  button.title = 'このタイムラインの先頭へ'; button.setAttribute('aria-label',button.title);
  button.onclick = () => panel.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  return button;
}
document.addEventListener('pointerdown',e => {
  document.querySelectorAll('.combined-filter[open]').forEach(menu => { if (!menu.contains(e.target)) menu.open = false; });
});
function selectPrimary(type) {
  if (!titles[type]) return;
  if (view !== type) {
    $('#feed').replaceChildren(); $('#feed').classList.remove('mentions-only');
    $('#primary-panel .notification-tabs')?.remove();
  }
  view = type;
  prefs.panels[0] = type; savePrefs();
  $('#timeline-title').textContent = titles[type]+(['local','mixed','home','public'].includes(type) ? 'タイムライン' : '');
  $('#primary-server-settings').hidden = !isCombinedTimeline(type);
  const head = $('#primary-panel .timeline-head');
  if (!head.querySelector('.timeline-top-button')) head.insertBefore(timelineTopButton($('#primary-panel')),head.children[1] || null);
  let filter = head.querySelector('.combined-filter');
  if (!filter) { filter = combinedFilterMenu(); head.insertBefore(filter,$('#updated')); }
  filter.hidden = !isCombinedTimeline(type);
  if (isCombinedTimeline(type)) combinedReloads.set($('#feed'),() => load());
  else combinedReloads.delete($('#feed'));
  $('#updated').hidden = type === 'notifications';
}
function openServerSettings() {
  $('#settings-open').click(); selectSettingsTab($('#tab-servers'));
}
$('#primary-server-settings').onclick = openServerSettings;
$('#more').onclick = () => load(true);
$('#draft').oninput = () => $('#count').textContent = Array.from($('#draft').value).length;
$('#draft').addEventListener('input',previewDraftEmoji);
$('#cancel-edit').onclick = () => {
  editingStatus = null; editingMedia = []; retainedMedia.clear(); $('#cancel-edit').hidden = true; $('#submit').textContent = '投稿';
  renderDraftImages();
  $('#cw-row').hidden = true; $('#cw-text').value = ''; $('#draft-cw').classList.remove('on');
  $('#draft').value = ''; $('#draft').dispatchEvent(new Event('input',{bubbles:true}));
};
const draftImages = [];
let postingMedia = false;
function hasSensitiveMedia() { return !!(draftImages.length || editingMedia.length || redraftMedia.length); }
function renderDraftImages() {
  const preview = $('#attachment-preview'); preview.replaceChildren();
  preview.hidden = !(draftImages.length || editingMedia.length || redraftMedia.length);
  const hasMedia = hasSensitiveMedia();
  $('#nsfw-setting').hidden = !hasMedia;
  if (!hasMedia) $('#media-sensitive').checked = false;
  for (const [ids,id] of [...editingMedia.map(id => [editingMedia,id]),...redraftMedia.map(id => [redraftMedia,id])]) {
    const media = retainedMedia.get(id) || {};
    const item = el('div','attachment-preview-item');
    const url = safeUrl(media.preview_url || media.url);
    if (url) {
      const thumb = el('img'); thumb.src = url; thumb.alt = media.description || '添付メディア'; item.append(thumb);
    } else item.append(el('span','','添付メディア'));
    if (media.description) item.append(el('span','attachment-description',media.description));
    const remove = el('button','outline','削除'); remove.type = 'button';
    remove.onclick = () => {
      if (postingMedia) return;
      const index = ids.indexOf(id); if (index >= 0) ids.splice(index,1);
      retainedMedia.delete(id); renderDraftImages();
    };
    item.append(remove); preview.append(item);
  }
  for (const image of draftImages) {
    const item = el('div','attachment-preview-item'), thumb = el(image.file.type.startsWith('video/') ? 'video' : 'img');
    thumb.src = image.url; thumb.alt = image.description; if (thumb.tagName === 'VIDEO') thumb.controls = true;
    const alt = el('input'); alt.type = 'text'; alt.placeholder = '代替テキスト'; alt.maxLength = 1500; alt.value = image.description;
    alt.setAttribute('aria-label','画像の代替テキスト'); alt.oninput = () => { image.description = alt.value; thumb.alt = alt.value; };
    const remove = el('button','outline','削除'); remove.type = 'button';
    remove.onclick = () => {
      if (postingMedia) return;
      const index = draftImages.indexOf(image); if (index >= 0) draftImages.splice(index,1);
      URL.revokeObjectURL(image.url); renderDraftImages();
    };
    item.append(thumb,alt,remove); preview.append(item);
  }
}
$('#draft').addEventListener('paste',e => {
  const images = [...(e.clipboardData?.files || [])].filter(f => ['image/png','image/jpeg','image/gif','image/webp'].includes(f.type));
  if (!images.length) return;
  e.preventDefault();
  if (postingMedia) return;
  addDraftFiles(images);
  const text = e.clipboardData.getData('text/plain');
  if (text) {
    const draft = $('#draft'); draft.setRangeText(text,draft.selectionStart,draft.selectionEnd,'end');
    draft.dispatchEvent(new Event('input',{bubbles:true}));
  }
});
async function uploadDraftImage(image) {
  if (!image.id) {
    const form = new FormData(); form.append('file',image.file,image.file.name || 'clipboard.png');
    form.append('purpose','attachment');
    const response = await fetch('/api/v1/media',{method:'POST',body:form});
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || '画像をアップロードできませんでした。');
    image.id = result.id; image.state = result.state;
  }
  for (let attempt = 0; image.state !== 'ready' && attempt < 40; attempt++) {
    if (image.state === 'failed') throw new Error('画像の処理に失敗しました。削除して貼り直してください。');
    await new Promise(resolve => setTimeout(resolve,1500));
    const result = await api('/api/v1/media/'+encodeURIComponent(image.id)); image.state = result.state;
  }
  if (image.state !== 'ready') throw new Error('画像を処理中です。少し待って再度投稿してください。');
  return {id:image.id,...(image.description.trim() ? {description:image.description.trim()} : {})};
}
$('#submit').onclick = async () => {
  if (postingMedia) return;
  if (!authenticated) return login();
  const status = $('#draft').value.trim(); if (!status && !quotedStatus && !draftImages.length && !editingMedia.length && !redraftMedia.length) return notice('投稿内容を入力してください。');
  if (draftImages.length && !mediaUploadSupported) return notice('CustomStyle のサーバーを再起動してから再読み込みしてください。');
  const submitButton = $('#submit');
  submitButton.disabled = true; submitButton.setAttribute('aria-busy','true'); postingMedia = true;
  let posted = false;
  try {
    const media = [];
    for (const image of draftImages) media.push(await uploadDraftImage(image));
    const cw = $('#cw-row').hidden ? '' : $('#cw-text').value.trim();
    if (editingStatus) {
      await statusAction(editingStatus,'edit',{text:status,spoiler_text:cw,
        sensitive:!!cw || (hasSensitiveMedia() ? $('#media-sensitive').checked : editingSensitive),
        media:[...editingMedia.map(id => ({id})),...media]});
    } else {
      await api('/api/v1/statuses',{text:status,visibility:$('#visibility').value,
        ...(cw ? {spoiler_text:cw} : {}),...(cw || (hasSensitiveMedia() && $('#media-sensitive').checked) ? {sensitive:true} : {}),
        ...(replyStatus ? {in_reply_to_id:replyStatus.id} : {}),
        ...(media.length || redraftMedia.length ? {media:[...redraftMedia.map(id => ({id})),...media]} : {}),
        ...(quotedStatus ? {quoted_status_id:quotedStatus.id} : {})});
    }
    editingStatus = null; editingMedia = []; redraftMedia = []; retainedMedia.clear(); clearReply(); $('#cw-row').hidden = true; $('#cw-text').value = '';
    $('#draft-cw').classList.remove('on'); $('#cancel-edit').hidden = true; $('#submit').textContent = '投稿';
    $('#draft').value = ''; $('#count').textContent = '0'; previewDraftEmoji(); clearQuote();
    for (const image of draftImages) URL.revokeObjectURL(image.url);
    draftImages.length = 0; renderDraftImages();
    posted = true;
  } catch (e) { notice(e.message); }
  finally {
    submitButton.disabled = false; submitButton.removeAttribute('aria-busy'); postingMedia = false;
  }
  if (posted) await refreshTimelines();
};
const defaults = {unlisted:'#803e80',private:'#34346d',direct:'#5a5a2a'};
const palettes = [
  {name:'紫・藍・黄',transparency:30,colors:{unlisted:'#803e80',private:'#34346d',direct:'#5a5a2a'}},
  {name:'深い森',colors:{unlisted:'#18574f',private:'#455a21',direct:'#793c1d'}},
  {name:'くっきり',colors:{unlisted:'#4596ac',private:'#9271bb',direct:'#c56a57'}},
  {name:'淡い花',colors:{unlisted:'#c9e4ff',private:'#ccefd4',direct:'#ffd1e2'}},
  {name:'春の光',colors:{unlisted:'#ffe6a0',private:'#ffd3ad',direct:'#dfd0ff'}}
];
const defaultServers = [{host:'my.best-friends.chat',type:'mycroblog'}];
const themes = [
  {id:'night',name:'夜空',swatches:['#10131e','#191e2e','#22283b']},
  {id:'forest',name:'深緑',swatches:['#101e1b','#19312a','#294638']},
  {id:'plum',name:'紫紺',swatches:['#1c1527','#30233e','#43334f']},
  {id:'day',name:'青空',swatches:['#e8f0f5','#f8fbff','#d8e6f0']},
  {id:'sand',name:'砂浜',swatches:['#f3eadb','#fff8ed','#e8dac5']}
];
let prefs = {colors:{...defaults},transparency:30,backgroundDarkness:70,columnDarkness:[0,0,0,0,0],columnWidths:[1,1,1],panels:['notifications'],heights:[100],extraColumns:[{panels:['mixed'],heights:[100]},{panels:['combined'],heights:[100]}],available:Object.keys(catalogue),homeRestrictedAdded:true,combinedHomeAdded:true,ctrlEnter:true,profileColumn:'last',composerPosition:'top',theme:'night',textTone:'light',showCw:false,showNsfw:false,combinedRefreshSeconds:60,soundEnabled:true,soundPreset:'onoma',soundVolume:50,soundPresetVersion:1,
  servers:defaultServers.map(s => ({...s})),serverPresetVersion:2};
function validServerHost(host) {
  return host.length <= 253 && host.includes('.') && host.split('.').every(s => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i.test(s)) &&
    /[a-z]/i.test(host.split('.').at(-1)) && !/\.(?:localhost|local|internal|lan)$/i.test(host);
}
try {
  const saved = JSON.parse(localStorage.getItem('friends-desk-settings') || '{}');
  if (Array.isArray(saved.columnWidths) && saved.columnWidths.length >= 1 && saved.columnWidths.length <= 5 &&
    saved.columnWidths.every(w => Number.isFinite(w) && w > 0)) prefs.columnWidths = saved.columnWidths;
  prefs.showCw = saved.showCw === true;
  prefs.showNsfw = saved.showNsfw === true;
  prefs.soundEnabled = saved.soundEnabled !== false;
  if (['onoma','chime','pop','bell','custom'].includes(saved.soundPreset)) {
    prefs.soundPreset = !saved.soundPresetVersion && saved.soundPreset === 'chime' ? 'onoma' : saved.soundPreset;
  }
  if (Number.isInteger(saved.soundVolume) && saved.soundVolume >= 0 && saved.soundVolume <= 100) prefs.soundVolume = saved.soundVolume;
  if ([30,60].includes(saved.combinedRefreshSeconds)) prefs.combinedRefreshSeconds = saved.combinedRefreshSeconds;
  for (const key of Object.keys(defaults)) if (/^#[0-9a-f]{6}$/i.test(saved.colors?.[key])) prefs.colors[key] = saved.colors[key];
  if (Array.isArray(saved.panels) && saved.panels.length >= 1 &&
    new Set(saved.panels).size === saved.panels.length && saved.panels.every(p => Object.hasOwn(titles,p))) {
    prefs.panels = saved.panels.slice(0,3);
    if (Array.isArray(saved.heights) && saved.heights.length === prefs.panels.length &&
      saved.heights.every(h => Number.isFinite(h) && h > 0 && h <= 100)) prefs.heights = saved.heights;
  }
  if (Array.isArray(saved.available)) {
    const available = [...new Set(saved.available.filter(p => Object.hasOwn(catalogue,p)))];
    if (!saved.homeRestrictedAdded && !available.includes('homeRestricted')) available.push('homeRestricted');
    if (!saved.combinedHomeAdded && !available.includes('combinedHome')) available.push('combinedHome');
    if (available.some(p => p !== 'settings')) prefs.available = available;
  }
  prefs.ctrlEnter = saved.ctrlEnter === true;
  if (themes.some(t => t.id === saved.theme)) prefs.theme = saved.theme;
  if (['auto','light','dark'].includes(saved.textTone)) prefs.textTone = saved.textTone;
  if (Number.isInteger(saved.backgroundDarkness) && saved.backgroundDarkness >= 0 && saved.backgroundDarkness <= 100 && saved.backgroundDarkness % 5 === 0)
    prefs.backgroundDarkness = saved.backgroundDarkness;
  if (Array.isArray(saved.columnDarkness)) prefs.columnDarkness = prefs.columnDarkness.map((_,i) => {
    const value = saved.columnDarkness[i]; return Number.isInteger(value) && value >= 0 && value <= 100 && value % 5 === 0 ? value : 0;
  });
  if (saved.profileColumn === 'last' || /^[1-5]$/.test(saved.profileColumn)) prefs.profileColumn = String(saved.profileColumn);
  if (['top','bottom'].includes(saved.composerPosition)) prefs.composerPosition = saved.composerPosition;
  if (Array.isArray(saved.extraColumns)) prefs.extraColumns = saved.extraColumns.slice(0,4).filter(c =>
    c && Array.isArray(c.panels) && c.panels.length >= 1 && c.panels.length <= 3 &&
    new Set(c.panels).size === c.panels.length && c.panels.every(p => Object.hasOwn(titles,p))
  ).map(c => ({panels:c.panels,heights:Array.isArray(c.heights) && c.heights.length === c.panels.length &&
    c.heights.every(h => Number.isFinite(h) && h > 0 && h <= 100) ? c.heights : defaultHeights(c.panels.length)}));
  if (Number.isInteger(saved.transparency) && saved.transparency >= 0 && saved.transparency <= 100 && saved.transparency % 10 === 0)
    prefs.transparency = saved.transparency;
  if (Array.isArray(saved.servers) && saved.servers.length <= MAX_LTL_SERVERS &&
    saved.servers.every(s => typeof s.host === 'string' && validServerHost(s.host) && ['mycroblog','mastodon'].includes(s.type))) {
    prefs.servers = saved.servers;
    if (saved.serverPresetVersion !== 2 && prefs.servers.length === 2 &&
      prefs.servers[0].host === 'my.best-friends.chat' && prefs.servers[0].type === 'mycroblog' &&
      prefs.servers[1].host === 'best-friends.chat' && prefs.servers[1].type === 'mastodon')
      prefs.servers = defaultServers.map(s => ({...s}));
  }
} catch {}
prefs.panels = prefs.panels.filter(p => prefs.available.includes(p));
if (!prefs.panels.length) prefs.panels = [prefs.available.find(p => p !== 'settings') || 'local'];
function defaultHeights(count) { return count === 0 ? [] : count === 1 ? [100] : count === 2 ? [50,50] : [40,30,30]; }
function heightPercentages(weights) {
  const total = weights.reduce((a,b) => a+b,0);
  return weights.map(w => Math.round(100*w/total));
}
if (prefs.heights.length !== prefs.panels.length) prefs.heights = defaultHeights(prefs.panels.length);
for (const column of prefs.extraColumns) {
  column.panels = column.panels.filter(p => prefs.available.includes(p));
  if (!column.panels.length) column.panels = [prefs.available.find(p => p !== 'settings') || 'local'];
  if (column.heights.length !== column.panels.length) column.heights = defaultHeights(column.panels.length);
}
$('#ctrl-enter').checked = prefs.ctrlEnter;
$('#ctrl-enter').onchange = e => { prefs.ctrlEnter = e.target.checked; savePrefs(); };
for (const field of [$('#draft'), $('#cw-text')]) {
  field.addEventListener('keydown',e => {
    if (prefs.ctrlEnter && e.ctrlKey && e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      if (!e.repeat && authenticated && !$('#submit').disabled) $('#submit').click();
    }
  });
}
const postColors = prefs.colors;
function applyTheme() {
  document.documentElement.dataset.theme = prefs.theme;
  document.documentElement.dataset.textTone = prefs.textTone;
  $('#text-tone').value = prefs.textTone;
}
function applyComposerPosition() {
  document.documentElement.dataset.composerPosition = prefs.composerPosition;
  $('#composer-position').value = prefs.composerPosition;
}
$('#composer-position').onchange = e => { prefs.composerPosition = e.target.value; applyComposerPosition(); savePrefs(); };
applyComposerPosition();
$('#text-tone').onchange = e => { prefs.textTone = e.target.value; applyTheme(); savePrefs(); };
function themeSettings() {
  const area = $('#theme-presets'); area.replaceChildren();
  for (const theme of themes) {
    const button = el('button','palette-button'); button.type = 'button';
    button.setAttribute('aria-pressed',String(prefs.theme === theme.id));
    button.append(el('span','',theme.name));
    const swatches = el('span','swatches');
    for (const color of theme.swatches) { const swatch = el('i'); swatch.style.backgroundColor = color; swatches.append(swatch); }
    button.append(swatches);
    button.onclick = () => { prefs.theme = theme.id; applyTheme(); savePrefs(); themeSettings(); };
    area.append(button);
  }
}
applyTheme();
function applyTransparency() {
  document.documentElement.style.setProperty('--post-visibility',(100-prefs.transparency)+'%');
  $('#post-transparency').value = String(prefs.transparency);
  $('#transparency-value').textContent = prefs.transparency+'%';
}
$('#post-transparency').oninput = e => {
  prefs.transparency = Number(e.target.value); applyTransparency(); savePrefs(); repaint();
};
applyTransparency();
function paintComposer() {
  paintPost($('.composer'),$('#visibility').value);
}
$('#visibility').onchange = paintComposer;
paintComposer();
function savePrefs() {
  try { localStorage.setItem('friends-desk-settings',JSON.stringify(prefs)); }
  catch { $('#settings-message').textContent = '設定を保存できませんでした。'; }
}
function showImage(url,alt) {
  $('#preview-image').src = url; $('#preview-image').alt = alt || '';
  $('#image-viewer').showModal();
}
$('#image-close').onclick = () => $('#image-viewer').close();
$('#image-viewer').onclick = e => { if (e.target === $('#image-viewer')) e.currentTarget.close(); };
$('#image-viewer').onclose = () => { $('#preview-image').removeAttribute('src'); };

function imageStore(mode,operation) {
  return new Promise((resolve,reject) => {
    const request = indexedDB.open('friends-desk-images',1);
    request.onupgradeneeded = () => request.result.createObjectStore('images');
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result, tx = db.transaction('images',mode);
      const result = operation(tx.objectStore('images'));
      tx.oncomplete = () => { db.close(); resolve(result.result); };
      tx.onerror = () => { db.close(); reject(tx.error); };
      tx.onabort = () => { db.close(); reject(tx.error); };
    };
  });
}
let notificationAudioContext, customSound, customSoundBuffer, onomaSoundBuffer;
let notificationPlayer, notificationPlayerUrl;
function onomaAudioBytes() {
  return Uint8Array.from(atob(ONOMA_AUDIO_BASE64),character => character.charCodeAt(0));
}
async function playFileNotificationSound(blob,volume) {
  if (!notificationPlayer) notificationPlayer = new Audio();
  if (notificationPlayerUrl) URL.revokeObjectURL(notificationPlayerUrl);
  notificationPlayerUrl = URL.createObjectURL(blob);
  notificationPlayer.src = notificationPlayerUrl;
  notificationPlayer.volume = volume;
  await notificationPlayer.play();
}
function soundContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) throw new Error('このブラウザーは音声再生に対応していません。');
  return notificationAudioContext ||= new AudioContextClass();
}
function unlockNotificationSound() {
  if (!prefs.soundEnabled) return;
  try {
    const context = soundContext();
    if (context.state === 'suspended') context.resume().catch(() => {});
  } catch {}
}
document.addEventListener('pointerdown',unlockNotificationSound,true);
document.addEventListener('keydown',unlockNotificationSound,true);
async function playNotificationSound(test = false) {
  if ((!prefs.soundEnabled && !test) || prefs.soundVolume === 0) return;
  const volume = prefs.soundVolume/100;
  const file = prefs.soundPreset === 'onoma' ? new Blob([onomaAudioBytes()],{type:'audio/mpeg'}) :
    prefs.soundPreset === 'custom' ? customSound?.blob : null;
  if (file) {
    try { await playFileNotificationSound(file,volume); return; }
    catch (error) {
      // Some browsers only allow Web Audio after a user gesture.
      const context = soundContext();
      if (context.state !== 'running') await context.resume();
      if (context.state !== 'running') throw error;
      const buffer = prefs.soundPreset === 'onoma'
        ? await (onomaSoundBuffer ||= context.decodeAudioData(onomaAudioBytes().buffer))
        : await (customSoundBuffer ||= context.decodeAudioData(await file.arrayBuffer()));
      const source = context.createBufferSource(), gain = context.createGain();
      source.buffer = buffer; gain.gain.value = volume;
      source.connect(gain).connect(context.destination); source.start();
      return;
    }
  }
  const context = soundContext();
  if (test && context.state !== 'running') await context.resume();
  if (context.state !== 'running') return;
  const notes = prefs.soundPreset === 'pop' ? [[660,0,0.12]] :
    prefs.soundPreset === 'bell' ? [[880,0,0.48]] : [[659.25,0,0.17],[880,0.13,0.25]];
  for (const [frequency,offset,duration] of notes) {
    const start = context.currentTime+offset, oscillator = context.createOscillator(), gain = context.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0,start);
    gain.gain.linearRampToValueAtTime(volume*0.35,start+0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001,start+duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start); oscillator.stop(start+duration+0.01);
  }
}
function renderNotificationSoundSettings() {
  $('#notification-sound-enabled').checked = prefs.soundEnabled;
  const select = $('#notification-sound-preset');
  select.querySelector('[value="custom"]').disabled = !customSound?.blob;
  select.value = prefs.soundPreset;
  $('#notification-sound-volume').value = String(prefs.soundVolume);
  $('#notification-sound-level').textContent = prefs.soundVolume+'％';
  $('#notification-sound-name').textContent = customSound?.name || '';
  $('#notification-sound-remove').hidden = !customSound?.blob;
}
$('#notification-sound-enabled').onchange = e => {
  prefs.soundEnabled = e.target.checked; notificationSoundInitialized = false; seenSoundNotifications.clear();
  savePrefs(); unlockNotificationSound(); if (prefs.soundEnabled) checkNotificationSound();
};
$('#notification-sound-preset').onchange = e => { prefs.soundPreset = e.target.value; savePrefs(); };
$('#notification-sound-volume').oninput = e => {
  prefs.soundVolume = Number(e.target.value); $('#notification-sound-level').textContent = prefs.soundVolume+'％'; savePrefs();
};
$('#notification-sound-file').onchange = async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  const status = $('#notification-sound-status');
  if (file.size > 10*1024*1024) { status.textContent = '音声ファイルは10 MB以下にしてください。'; return; }
  try {
    const decoded = await soundContext().decodeAudioData(await file.arrayBuffer());
    const sound = {blob:file,name:file.name};
    await imageStore('readwrite',store => store.put(sound,'notification-sound'));
    customSound = sound; customSoundBuffer = decoded; prefs.soundPreset = 'custom'; savePrefs();
    renderNotificationSoundSettings(); status.textContent = '音声ファイルを保存しました。';
  } catch { status.textContent = '音声を読み込めませんでした。別の音声ファイルを選択してください。'; }
};
$('#notification-sound-remove').onclick = async () => {
  try {
    await imageStore('readwrite',store => store.delete('notification-sound'));
    customSound = customSoundBuffer = undefined;
    if (prefs.soundPreset === 'custom') prefs.soundPreset = 'onoma';
    savePrefs(); renderNotificationSoundSettings(); $('#notification-sound-status').textContent = '音声ファイルを削除しました。';
  } catch { $('#notification-sound-status').textContent = '音声ファイルを削除できませんでした。'; }
};
$('#notification-sound-test').onclick = async () => {
  try {
    await playNotificationSound(true);
    $('#notification-sound-status').textContent = prefs.soundVolume ? 'テスト再生しました。' : '音量が0％です。';
  } catch (error) {
    const reason = error?.name === 'NotAllowedError' ? 'ブラウザーが音声再生を許可していません。サイトの音声設定を確認してください。' :
      error?.name === 'NotSupportedError' || error?.name === 'EncodingError' ? 'このブラウザーで音声形式を再生できません。別の音声ファイルを試してください。' :
      '音声を再生できませんでした。'+(error?.name ? '（'+error.name+'）' : '');
    $('#notification-sound-status').textContent = reason;
  }
};
renderNotificationSoundSettings();
const notificationSoundReady = imageStore('readonly',store => store.get('notification-sound')).then(sound => {
  customSound = sound;
}).catch(() => {}).then(() => {
  if (prefs.soundPreset === 'custom' && !customSound?.blob) { prefs.soundPreset = 'onoma'; savePrefs(); }
  renderNotificationSoundSettings();
});
let notificationSoundInitialized = false, notificationSoundPolling = false;
const seenSoundNotifications = new Set();
async function checkNotificationSound() {
  if (!authenticated || !prefs.soundEnabled || notificationSoundPolling || Date.now() < apiRetryAt) return;
  notificationSoundPolling = true;
  try {
    const page = await api(paths.notifications);
    const ids = (page.items || []).map(item => item.id).filter(Boolean);
    const hasNew = notificationSoundInitialized && ids.some(id => !seenSoundNotifications.has(id));
    for (const id of ids) seenSoundNotifications.add(id);
    while (seenSoundNotifications.size > 500) seenSoundNotifications.delete(seenSoundNotifications.values().next().value);
    notificationSoundInitialized = true;
    if (hasNew && prefs.soundEnabled) {
      await notificationSoundReady;
      await playNotificationSound();
    }
  } catch { /* Retry on the next poll without interrupting the timeline. */ }
  finally { notificationSoundPolling = false; }
}
let backgroundUrl;
const columnBackgroundUrls = new Map();
function applyColumnBackgrounds() {
  const stacks = $('#workspace').querySelectorAll('.timeline-stack');
  for (const stack of stacks) {
    const index = Number(stack.dataset.column);
    const url = columnBackgroundUrls.get(index);
    const darkness = (prefs.columnDarkness[index] || 0)/100;
    if (url) stack.style.setProperty('--column-image','linear-gradient(rgba(0,0,0,'+darkness+'),rgba(0,0,0,'+darkness+')), url("'+url+'")');
    else stack.style.removeProperty('--column-image');
  }
}
function setColumnBackground(index,blob) {
  const old = columnBackgroundUrls.get(index); if (old) URL.revokeObjectURL(old);
  if (blob) columnBackgroundUrls.set(index,URL.createObjectURL(blob)); else columnBackgroundUrls.delete(index);
  applyColumnBackgrounds();
}
function columnBackgroundSettings() {
  const area = $('#column-background-settings'); area.replaceChildren();
  for (let index = 0; index <= prefs.extraColumns.length; index++) {
    const row = el('div','column-background-option'), label = el('label','file-label',index+1+'列目');
    const file = el('input'); file.type = 'file'; file.accept = 'image/*'; label.append(file);
    const reset = el('button','outline','解除'); reset.type = 'button';
    file.onchange = async () => {
      const image = file.files[0]; if (!image) return;
      try {
        if (!image.type.startsWith('image/')) throw new Error();
        await imageStore('readwrite',s => s.put(image,'column-background-'+index));
        setColumnBackground(index,image); $('#settings-message').textContent = (index+1)+'列目の背景を保存しました。';
      } catch { $('#settings-message').textContent = '列の背景画像を保存できませんでした。'; }
      file.value = '';
    };
    reset.onclick = async () => {
      try { await imageStore('readwrite',s => s.delete('column-background-'+index)); setColumnBackground(index,null); }
      catch { $('#settings-message').textContent = '列の背景画像を解除できませんでした。'; }
    };
    const darkness = el('label','column-darkness'), output = el('output','',''+prefs.columnDarkness[index]+'%');
    darkness.append(el('span','','背景画像の暗さ'),output);
    const range = el('input'); range.type = 'range'; range.min = '0'; range.max = '100'; range.step = '5';
    range.value = String(prefs.columnDarkness[index]); range.setAttribute('aria-label',(index+1)+'列目の背景画像の暗さ');
    range.oninput = () => {
      prefs.columnDarkness[index] = Number(range.value); output.textContent = range.value+'%'; applyColumnBackgrounds(); savePrefs();
    };
    row.append(label,reset,darkness,range); area.append(row);
  }
}
function applyBackgroundStyle() {
  const darkness = prefs.backgroundDarkness / 100;
  const root = document.documentElement;
  if (backgroundUrl) root.style.setProperty('--workspace-image','linear-gradient(rgba(0,0,0,'+darkness+'),rgba(0,0,0,'+darkness+')), url("' + backgroundUrl + '")');
  else root.style.removeProperty('--workspace-image');
  document.body.style.backgroundImage = '';
  $('#background-darkness').value = String(prefs.backgroundDarkness);
  $('#background-darkness-value').textContent = prefs.backgroundDarkness+'%';
}
$('#background-darkness').oninput = e => {
  prefs.backgroundDarkness = Number(e.target.value); applyBackgroundStyle(); savePrefs();
};
applyBackgroundStyle();
function applyBackground(blob) {
  if (backgroundUrl) URL.revokeObjectURL(backgroundUrl);
  backgroundUrl = blob ? URL.createObjectURL(blob) : null;
  document.body.classList.toggle('has-background',!!backgroundUrl);
  applyBackgroundStyle();
}
$('#background-file').onchange = async e => {
  const file = e.target.files[0]; if (!file) return;
  try {
    if (!file.type.startsWith('image/')) throw new Error();
    await imageStore('readwrite',s => s.put(file,'background')); applyBackground(file);
    $('#settings-message').textContent = '背景画像を保存しました。';
  } catch { $('#settings-message').textContent = '画像を保存できませんでした。'; }
  e.target.value = '';
};
$('#background-reset').onclick = async () => {
  try {
    await imageStore('readwrite',s => s.delete('background')); applyBackground(null);
    $('#settings-message').textContent = '背景画像を解除しました。';
  } catch { $('#settings-message').textContent = '背景画像を解除できませんでした。'; }
};
function repaint() {
  document.querySelectorAll('.post[data-visibility]').forEach(c => paintPost(c,c.dataset.visibility));
  paintComposer();
}
function colorSettings() {
  const presets = $('#palette-presets'); presets.replaceChildren();
  for (const palette of palettes) {
    const button = el('button','palette-button'); button.type = 'button';
    button.append(el('span','',palette.name));
    const swatches = el('span','swatches');
    for (const [kind,color] of Object.entries(palette.colors)) {
      const swatch = el('i'); swatch.style.backgroundColor = color;
      swatch.title = {unlisted:'未収載',private:'フォロワー限定',direct:'DM'}[kind]+' '+color; swatches.append(swatch);
    }
    button.append(swatches);
    button.onclick = () => {
      Object.assign(postColors,palette.colors);
      if (palette.transparency !== undefined) { prefs.transparency = palette.transparency; applyTransparency(); }
      savePrefs(); repaint(); colorSettings();
    };
    presets.append(button);
  }
  const area = $('#color-settings'); area.replaceChildren();
  const labels = {unlisted:'未収載',private:'非公開',direct:'DM'};
  for (const key of Object.keys(defaults)) {
    const row = el('div','color-row'), label = el('span','',labels[key]);
    const picker = el('input'); picker.type = 'color'; picker.value = postColors[key];
    picker.setAttribute('aria-label',labels[key]+'の色');
    const hex = el('input'); hex.type = 'text'; hex.value = postColors[key]; hex.maxLength = 7;
    hex.setAttribute('aria-label',labels[key]+'のカラーコード');
    function update(value) {
      if (!/^#[0-9a-f]{6}$/i.test(value)) { hex.setCustomValidity('#RRGGBB で指定してください'); return; }
      hex.setCustomValidity(''); postColors[key] = value.toLowerCase();
      picker.value = value; savePrefs(); repaint();
    }
    picker.oninput = () => { hex.value = picker.value; update(picker.value); };
    hex.oninput = () => update(hex.value);
    hex.onblur = () => { hex.value = postColors[key]; hex.setCustomValidity(''); };
    row.append(label,picker,hex); area.append(row);
  }
}
$('#color-reset').onclick = () => { Object.assign(postColors,defaults); savePrefs(); colorSettings(); repaint(); };
let layoutColumn = 0;
let layoutDraft = null;
let layoutLastSelection = null;
function layoutGroup(index) { return index === 0 ? prefs : prefs.extraColumns[index-1]; }
function normalizedSizes(sizes) {
  const total = sizes.reduce((a,b) => a+b,0);
  return sizes.map(size => Math.max(0.01,Math.round(size/total*10000)/100));
}
function resizeHandle(axis,readSizes,applySizes) {
  const handle = el('div','timeline-resize-handle resize-'+axis);
  handle.tabIndex = 0; handle.setAttribute('role','separator');
  handle.setAttribute('aria-orientation',axis === 'x' ? 'vertical' : 'horizontal');
  handle.setAttribute('aria-label',axis === 'x' ? '列の幅を調整' : 'タイムラインの高さを調整');
  const minimum = axis === 'x' ? 240 : 70;
  const adjust = (sizes,delta) => {
    const [all,index] = sizes;
    const next = [...all], pair = all[index]+all[index+1];
    const min = Math.min(minimum,pair/2);
    next[index] = Math.max(min,Math.min(pair-min,all[index]+delta));
    next[index+1] = pair-next[index]; applySizes(normalizedSizes(next));
  };
  handle.onpointerdown = e => {
    if (e.button !== 0) return;
    e.preventDefault(); const sizes = readSizes(), start = axis === 'x' ? e.clientX : e.clientY;
    handle.setPointerCapture(e.pointerId); handle.classList.add('dragging');
    const move = event => adjust(sizes,(axis === 'x' ? event.clientX : event.clientY)-start);
    const end = () => {
      handle.classList.remove('dragging'); handle.removeEventListener('pointermove',move);
      handle.removeEventListener('pointerup',end); handle.removeEventListener('pointercancel',end); savePrefs();
    };
    handle.addEventListener('pointermove',move); handle.addEventListener('pointerup',end); handle.addEventListener('pointercancel',end);
  };
  handle.onkeydown = e => {
    const keys = axis === 'x' ? ['ArrowLeft','ArrowRight'] : ['ArrowUp','ArrowDown'];
    if (!keys.includes(e.key)) return;
    e.preventDefault(); adjust(readSizes(),(e.key === keys[0] ? -1 : 1)*(e.shiftKey ? 40 : 10)); savePrefs();
  };
  return handle;
}
function applyLayout() {
  const columns = [prefs,...prefs.extraColumns];
  const workspace = $('#workspace');
  workspace.style.setProperty('--column-count',String(columns.length));
  workspace.classList.toggle('multiple-columns',columns.length > 1);
  workspace.querySelectorAll('.resize-x').forEach(h => h.remove());
  const columnNodes = [...workspace.querySelectorAll(':scope > .primary-column, :scope > .timeline-stack')];
  if (prefs.columnWidths.length !== columns.length) prefs.columnWidths = columns.map(() => 1);
  const applyWidths = widths => {
    prefs.columnWidths = widths;
    workspace.style.gridTemplateColumns = widths.map(w => 'minmax(240px,'+w+'fr)').join(' 8px ');
  };
  workspace.style.gap = '0'; applyWidths(prefs.columnWidths);
  for (let i = 0; i < columnNodes.length-1; i++) {
    const handle = resizeHandle('x',() => [columnNodes.map(n => n.getBoundingClientRect().width),i],applyWidths);
    columnNodes[i].after(handle);
  }
  workspace.querySelectorAll('.timeline-stack').forEach(stack => {
    const group = columns[Number(stack.dataset.column)];
    if (!group) return;
    if (group.heights.length !== group.panels.length) group.heights = defaultHeights(group.panels.length);
    stack.classList.toggle('multi',group.panels.length > 1);
    stack.querySelectorAll(':scope > .resize-y').forEach(h => h.remove());
    const panels = [...stack.querySelectorAll(':scope > .timeline-panel')];
    const applyHeights = heights => {
      group.heights = heights;
      stack.style.gridTemplateRows = heights.map(h => 'minmax(70px,'+h+'fr)').join(' 8px ');
    };
    stack.style.gap = '0'; applyHeights(group.heights);
    for (let i = 0; i < panels.length-1; i++) {
      const handle = resizeHandle('y',() => [panels.map(n => n.getBoundingClientRect().height),i],applyHeights);
      panels[i].after(handle);
    }
  });
}
function renderLayout() {
  const group = layoutDraft;
  const options = $('#layout-options');
  options.replaceChildren();
  const order = [...group.panels,...prefs.available.filter(p => p !== 'settings' && !group.panels.includes(p))];
  for (const type of order) {
    const index = group.panels.indexOf(type), row = el('div','layout-option');
    const label = el('label'), check = el('input'); check.type = 'checkbox'; check.checked = index >= 0;
    check.disabled = index < 0 && group.panels.length >= 3;
    label.append(check,el('span','',titles[type])); row.append(label);
    check.onchange = () => {
      if (check.checked && group.panels.length < 3) { group.panels.push(type); layoutLastSelection = type; }
      else if (!check.checked && group.panels.includes(type)) {
        layoutLastSelection = type; group.panels.splice(group.panels.indexOf(type),1);
      }
      group.heights = defaultHeights(group.panels.length);
      renderLayout();
    };
    if (index >= 0) {
      const controls = el('div','move-controls');
      for (const [delta,icon] of [[-1,'↑'],[1,'↓']]) {
        const button = el('button','outline',icon); button.type = 'button';
        button.disabled = index+delta < 0 || index+delta >= group.panels.length;
        button.setAttribute('aria-label',titles[type]+(delta < 0 ? 'を上へ' : 'を下へ'));
        button.onclick = () => {
          const target = index+delta;
          [group.panels[index],group.panels[target]] = [group.panels[target],group.panels[index]];
          [group.heights[index],group.heights[target]] = [group.heights[target],group.heights[index]];
          renderLayout();
        };
        controls.append(button);
      }
      row.append(controls);
    }
    options.append(row);
  }
}
function openLayout(index = 0) {
  layoutColumn = index;
  const group = layoutGroup(index);
  layoutDraft = {panels:[...group.panels],heights:[...group.heights]};
  layoutLastSelection = group.panels.at(-1);
  $('#layout-settings .dialog-head h2').textContent = '列 '+(index+1)+' · タイムラインの選択・配置';
  renderLayout(); $('#layout-settings').showModal();
}
$('#timeline-title').onclick = () => openLayout(0);
$('#layout-close').onclick = () => $('#layout-settings').close();
$('#layout-settings').addEventListener('close',() => {
  if (!layoutDraft) return;
  const group = layoutGroup(layoutColumn);
  if (!layoutDraft.panels.length) {
    layoutDraft.panels = [layoutLastSelection || group.panels[0]];
    layoutDraft.heights = [100];
  }
  const changed = JSON.stringify([group.panels,group.heights]) !== JSON.stringify([layoutDraft.panels,layoutDraft.heights]);
  if (changed) {
    group.panels = layoutDraft.panels; group.heights = layoutDraft.heights;
    savePrefs(); setupPanels(); load();
  }
  layoutDraft = null;
});
function availableSettings() {
  const area = $('#available-settings'); area.replaceChildren();
  for (const [type,title] of Object.entries(catalogue)) {
    const label = el('label','available-choice'), check = el('input'); check.type = 'checkbox';
    check.checked = prefs.available.includes(type);
    check.onchange = () => {
      if (check.checked) prefs.available.push(type);
      else {
        if (type !== 'settings' && !prefs.available.some(p => p !== type && p !== 'settings')) {
          check.checked = true; $('#settings-message').textContent = '選択肢を最低1項目残してください。'; return;
        }
        prefs.available = prefs.available.filter(p => p !== type);
        for (const group of [prefs,...prefs.extraColumns]) {
          group.panels = group.panels.filter(p => p !== type);
          if (!group.panels.length) group.panels = [prefs.available.find(p => p !== 'settings')];
          if (group.heights.length !== group.panels.length) group.heights = defaultHeights(group.panels.length);
        }
      }
      savePrefs(); setupPanels(); load();
    };
    label.append(check,el('span','',title)); area.append(label);
  }
}
function createExtraPanel(type,column) {
  const panel = el('section','timeline-panel extra-panel');
  const head = el('div','timeline-head'), title = el('button','timeline-select',titles[type]);
  title.onclick = () => openLayout(column); title.title = 'タイムラインの選択・配置';
  head.append(title,timelineTopButton(panel));
  if (isCombinedTimeline(type)) {
    const settings = el('button','outline timeline-server-settings','設定'); settings.type = 'button';
      settings.onclick = openServerSettings; head.append(settings,combinedFilterMenu());
  }
  const feed = el('div','extra-feed'), more = el('button','outline','さらに読み込む'); more.hidden = true;
  pollTargets.set(feed,type);
  panel.append(head,feed,more);
  let next, state, generation = 0;
  async function loadPanel(append = false) {
    const ticket = ++generation;
    if (!append) { next = null; state = newMixedState(); }
    more.hidden = true;
    if (isCombinedTimeline(type) && !append) combinedFetchAt.set(feed,Date.now());
    const loading = feed.children.length ? null : el('div','panel-message','読み込み中…');
    if (loading) feed.append(loading);
    try {
      const page = await getPage(type,append ? next : null,state);
      if (ticket !== generation) return;
      const scrollTop = panel.scrollTop;
      if (!append) feed.replaceChildren(); else loading?.remove();
      next = page.next_cursor;
      if (!append) renderSearch(type,feed);
      for (const item of page.items || []) feed.append(renderEntry(type,item));
      if (page.warnings?.length) feed.append(el('div','panel-message','取得できないサーバー　'+page.warnings.join(' / ')));
      if (!feed.children.length) feed.append(el('div','panel-message','表示する投稿はありません'));
      more.hidden = !next;
      if (!append) panel.scrollTop = scrollTop;
    } catch(e) {
      if (ticket === generation) {
        if (loading) loading.textContent = e.message; else notice(e.message);
      }
    }
  }
  more.onclick = () => loadPanel(true);
  if (['local','home','homeRestricted','public','mixed','combined','combinedHome','notifications','bookmarks','favourites','dm'].includes(type))
    timelineRefreshers.set(feed,() => loadPanel());
    if (isCombinedTimeline(type)) combinedReloads.set(feed,() => loadPanel());
  loadPanel();
  return panel;
}
function setupPanels() {
  closeProfile();
  const workspace = $('#workspace'), primary = $('#timelines');
  pollTargets.clear();
  timelineRefreshers.clear();
  combinedReloads.clear();
  workspace.querySelectorAll('.timeline-stack[data-column]:not([data-column="0"])').forEach(c => c.remove());
  primary.querySelectorAll('.extra-panel').forEach(p => p.remove());
  selectPrimary(prefs.panels[0]);
  pollTargets.set($('#feed'),view);
  for (let i = 1; i < prefs.panels.length; i++) primary.append(createExtraPanel(prefs.panels[i],0));
  prefs.extraColumns.forEach((group,i) => {
    const stack = el('div','timelines vertical timeline-stack extra-column');
    stack.dataset.column = String(i+1);
    for (const type of group.panels) stack.append(createExtraPanel(type,i+1));
    workspace.append(stack);
  });
  applyLayout();
  applyColumnBackgrounds();
}
function newColumn() {
  const used = new Set([prefs.panels[0],...prefs.extraColumns.map(c => c.panels[0])]);
  const type = ['home','mixed','public','notifications','local',...prefs.available].find(p =>
    p !== 'settings' && prefs.available.includes(p) && !used.has(p)
  ) || prefs.available.find(p => p !== 'settings') || 'local';
  return {panels:[type],heights:[100]};
}
$('#column-count').onchange = e => {
  const count = Math.max(1,Math.min(5,Number(e.target.value) || 1));
  while (prefs.extraColumns.length < count-1) prefs.extraColumns.push(newColumn());
  prefs.extraColumns.length = count-1;
  if (prefs.profileColumn !== 'last' && Number(prefs.profileColumn) > count) prefs.profileColumn = 'last';
  profileColumnOptions(); savePrefs(); setupPanels(); load();
};
$('#settings-open').onclick = () => {
  $('#column-count').value = String(prefs.extraColumns.length+1);
  profileColumnOptions();
  $('#settings-message').textContent = ''; availableSettings(); colorSettings(); themeSettings(); columnBackgroundSettings(); $('#settings').showModal();
  $('#server-list').value = prefs.servers.map(s => s.host+' '+s.type).join('\n');
  $('#show-cw-default').checked = prefs.showCw;
  $('#show-nsfw-default').checked = prefs.showNsfw;
  $('#combined-refresh-interval').value = String(prefs.combinedRefreshSeconds);
};
function applyDefaultReveal(type,open) {
  document.querySelectorAll('details[data-default-reveal="'+type+'"]').forEach(details => { details.open = open; });
}
$('#show-cw-default').onchange = e => { prefs.showCw = e.target.checked; savePrefs(); applyDefaultReveal('cw',prefs.showCw); };
$('#show-nsfw-default').onchange = e => { prefs.showNsfw = e.target.checked; savePrefs(); applyDefaultReveal('nsfw',prefs.showNsfw); };
$('#combined-refresh-interval').onchange = e => {
  const seconds = Number(e.target.value);
  if ([30,60].includes(seconds)) { prefs.combinedRefreshSeconds = seconds; savePrefs(); }
};
const settingsTabs = [...document.querySelectorAll('.settings-tabs [role="tab"]')];
function selectSettingsTab(tab) {
  for (const item of settingsTabs) {
    const selected = item === tab;
    item.setAttribute('aria-selected',String(selected)); item.tabIndex = selected ? 0 : -1;
    $('#'+item.getAttribute('aria-controls')).hidden = !selected;
  }
}
settingsTabs.forEach((tab,index) => {
  tab.onclick = () => selectSettingsTab(tab);
  tab.onkeydown = e => {
    let next;
    if (e.key === 'ArrowRight') next = (index+1)%settingsTabs.length;
    else if (e.key === 'ArrowLeft') next = (index+settingsTabs.length-1)%settingsTabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = settingsTabs.length-1;
    else return;
    e.preventDefault(); selectSettingsTab(settingsTabs[next]); settingsTabs[next].focus();
  };
});
$('#servers-save').onclick = () => {
  try {
    const lines = $('#server-list').value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    if (lines.length > MAX_LTL_SERVERS) throw new Error(MAX_LTL_SERVERS+'件以内で指定してください。');
    const servers = lines.map(line => {
      const [raw,type='mastodon',...rest] = line.toLowerCase().split(/\s+/);
      const host = raw.replace(/^https:\/\//,'').replace(/\/$/,'');
      if (rest.length || !validServerHost(host) || !['mycroblog','mastodon'].includes(type))
        throw new Error('「ホスト名 mycroblog」または「ホスト名 mastodon」で指定してください。');
      return {host,type};
    });
    if (new Set(servers.map(s => s.host)).size !== servers.length) throw new Error('同じサーバーが重複しています。');
    prefs.servers = servers; savePrefs();
    if (combinedServerFilter && !servers.some(s => s.host === combinedServerFilter)) combinedServerFilter = '';
    $('#settings-message').textContent = 'サーバー一覧を保存しました。';
    if ([prefs,...prefs.extraColumns].some(c => c.panels.some(isCombinedTimeline))) { setupPanels(); load(); }
  } catch(e) { $('#settings-message').textContent = e.message; }
};
$('#settings-close').onclick = () => $('#settings').close();
$('#about-open').onclick = () => $('#about-dialog').showModal();
$('#about-close').onclick = () => $('#about-dialog').close();
for (const dialog of [$('#settings'),$('#layout-settings')]) {
  dialog.addEventListener('click',e => {
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) dialog.close();
  });
}
let polling = false;
async function autoRefresh() {
  document.querySelectorAll('.notification-age').forEach(updateNotificationAge);
  if (polling || document.hidden || !pollTargets.size || Date.now() < apiRetryAt) return;
  polling = true;
  try {
    await Promise.all([...pollTargets].map(async ([feed,type]) => {
      if (!['local','home','homeRestricted','public','mixed','combined','combinedHome','notifications','bookmarks','favourites','dm'].includes(type)) return;
      const panel = feed.closest('.timeline-panel'), workspace = $('#workspace');
      if (!panel || !workspace) return;
      const bounds = panel.getBoundingClientRect(), area = workspace.getBoundingClientRect();
      if (bounds.right <= area.left || bounds.left >= area.right || bounds.bottom <= 0 || bounds.top >= window.innerHeight) return;
      if (isCombinedTimeline(type)) {
        const now = Date.now();
        if (now-(combinedFetchAt.get(feed) ?? 0) < prefs.combinedRefreshSeconds*1000) return;
        combinedFetchAt.set(feed,now);
      }
      const requestedFilter = combinedServerFilter;
      try {
        const page = await getPage(type,null,newMixedState(),true);
        if (isCombinedTimeline(type) && requestedFilter !== combinedServerFilter) return;
        if (/API制限|もう一度試してください/.test($('#notice').textContent)) notice();
        if (!feed.isConnected || pollTargets.get(feed) !== type || (feed === $('#feed') && view !== type)) return;
        const keys = new Set([...feed.querySelectorAll(':scope > [data-entry-key]')].map(n => n.dataset.entryKey));
        const fragment = document.createDocumentFragment();
        for (const item of page.items || []) {
          const key = (item._source || '')+':'+item.id;
          if (!item.id || keys.has(key)) continue;
          keys.add(key); fragment.append(renderEntry(type,item));
        }
        if (fragment.childNodes.length) {
          const panel = feed.closest('.timeline-panel'), oldTop = panel?.scrollTop || 0, oldHeight = panel?.scrollHeight || 0;
          const tabs = feed.querySelector(':scope > .notification-tabs');
          if (tabs) feed.insertBefore(fragment,tabs.nextSibling); else feed.prepend(fragment);
          if (panel && oldTop > 0) panel.scrollTop = oldTop + panel.scrollHeight-oldHeight;
        }
      } catch { /* Keep the existing timeline on transient failures. */ }
    }));
  } finally { polling = false; }
}
const pollTargets = new Map();
const shortcutDefaults = {next:'j',previous:'k',open:'o',quote:'q',reaction:'e',bookmark:'s',profile:'p',warning:'x',media:'v',newest:'.',compose:'n'};
const shortcutLabels = {next:'次の投稿',previous:'前の投稿',open:'スレッドを開く',quote:'引用',reaction:'リアクション',bookmark:'保存',profile:'プロフィール',warning:'閲覧注意を開閉',media:'メディア',newest:'最新へ',compose:'投稿欄へ'};
let shortcuts = {...shortcutDefaults}, shortcutsEnabled = true;
try {
  const saved = JSON.parse(localStorage.getItem('friends-desk-shortcuts') || '{}');
  shortcutsEnabled = saved.enabled !== false;
  for (const key of Object.keys(shortcuts)) if (typeof saved.keys?.[key] === 'string') shortcuts[key] = saved.keys[key];
} catch {}
function saveShortcuts() {
  try { localStorage.setItem('friends-desk-shortcuts',JSON.stringify({enabled:shortcutsEnabled,keys:shortcuts})); } catch {}
}
function renderShortcuts() {
  $('#shortcuts-enabled').checked = shortcutsEnabled;
  const area = $('#shortcut-keys'); area.replaceChildren();
  for (const key of Object.keys(shortcuts)) {
    const row = el('label','shortcut-row',shortcutLabels[key]), input = el('input');
    input.maxLength = 1; input.value = shortcuts[key]; input.setAttribute('aria-label',shortcutLabels[key]+'のキー');
    input.onchange = () => { shortcuts[key] = input.value.toLowerCase(); saveShortcuts(); };
    row.append(input); area.append(row);
  }
}
$('#shortcuts-open').onclick = () => { renderShortcuts(); $('#shortcut-dialog').showModal(); };
$('#client-reset').onclick = async () => {
  if (!confirm('クライアントの設定を初期化しますか？ 列配置、配色、背景画像、ショートカットなどが初期値に戻ります。ログイン状態やサーバー上の投稿は変更されません。')) return;
  const button = $('#client-reset'); button.disabled = true;
  try {
    await imageStore('readwrite',store => store.clear());
    for (const key of ['friends-desk-settings','friends-desk-shortcuts','friends-desk-recent-reactions']) localStorage.removeItem(key);
    location.reload();
  } catch {
    $('#settings-message').textContent = '設定を初期化できませんでした。ブラウザーの保存設定を確認してください。';
    button.disabled = false;
  }
};
$('#shortcut-close').onclick = () => $('#shortcut-dialog').close();
$('#shortcuts-enabled').onchange = e => { shortcutsEnabled = e.target.checked; saveShortcuts(); };
$('#shortcut-reset').onclick = () => { shortcuts = {...shortcutDefaults}; shortcutsEnabled = true; saveShortcuts(); renderShortcuts(); };
let focusedPost = null, goPrefixAt = 0;
document.addEventListener('focusin',e => { if (e.target.closest('.post')) focusedPost = e.target.closest('.post'); });
document.addEventListener('keydown',e => {
  if (!shortcutsEnabled || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,textarea,select,[contenteditable],dialog')) return;
  const key = e.key.toLowerCase();
  if (key === '?') { e.preventDefault(); $('#shortcuts-open').click(); return; }
  if (goPrefixAt && Date.now()-goPrefixAt < 1000) {
    goPrefixAt = 0;
    const type = {h:'home',n:'notifications',i:'lists',l:'local',f:'public',s:'search'}[key];
    if (type) { e.preventDefault(); selectPrimary(type); setupPanels(); load(); } return;
  }
  if (key === 'g') { goPrefixAt = Date.now(); return; }
  const action = Object.keys(shortcuts).find(k => shortcuts[k] && shortcuts[k] === key); if (!action) return;
  const posts = [...document.querySelectorAll('.timeline-panel .post')].filter(p => p.getClientRects().length);
  const index = posts.indexOf(focusedPost);
  if (action === 'next' || action === 'previous') {
    const next = posts[Math.max(0,Math.min(posts.length-1,index+(action === 'next' ? 1 : -1)))];
    if (next) { e.preventDefault(); next.focus(); next.scrollIntoView({block:'nearest'}); } return;
  }
  if (action === 'compose') { e.preventDefault(); $('#draft').focus(); return; }
  if (action === 'newest') { e.preventDefault(); document.querySelectorAll('.timeline-panel').forEach(p => p.scrollTop = 0); autoRefresh(); return; }
  if (!focusedPost?.isConnected) return;
  const label = {quote:'引用',reaction:'リアクション',bookmark:'保存'}[action];
  if (label) { const b = focusedPost.querySelector('button[aria-label="'+label+'"]'); if (b) { e.preventDefault(); b.click(); } }
  else if (action === 'profile') { e.preventDefault(); focusedPost.querySelector('.profile-trigger')?.click(); }
  else if (action === 'warning') { const d = focusedPost.querySelector('details'); if (d) { e.preventDefault(); d.open = !d.open; } }
  else if (action === 'media') { e.preventDefault(); focusedPost.querySelector('.image-trigger')?.click(); }
  else if (action === 'open') { e.preventDefault(); focusedPost.querySelector('.post-menu-button')?.click(); }
});
function measureComposer() {
  document.documentElement.style.setProperty('--composer-height',$('.composer').offsetHeight+'px');
}
measureComposer();
if (typeof ResizeObserver !== 'undefined') new ResizeObserver(measureComposer).observe($('.composer'));
const primaryStack = $('#timelines');
const primaryColumn = el('div','primary-column');
primaryStack.before(primaryColumn);
primaryColumn.append($('.composer'),primaryStack);
setInterval(() => document.querySelectorAll('.notification-age,.post-age').forEach(updateNotificationAge),1000);
setInterval(autoRefresh,10000);
setInterval(checkNotificationSound,10000);
document.addEventListener('visibilitychange',() => { if (!document.hidden) autoRefresh(); });
imageStore('readonly',s => s.get('background')).then(applyBackground).catch(() => {});
for (let index = 0; index < 5; index++) {
  imageStore('readonly',s => s.get('column-background-'+index)).then(blob => { if (blob) setColumnBackground(index,blob); }).catch(() => {});
}
init();
