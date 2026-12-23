'use strict';
/* もしもカード・そよぎ 本体(SPEC_V1・v0.2)
   ・端末内だけに保存(localStorage)・完全オフライン・匿名・広告なし
   ・「もしもの時は、これを見せてください。」= かきこみ→みせる の2動作が核
   ・click禁止: 操作は全て Tap.bind(tap.js)。select/file input だけはネイティブイベント
   ・カードは1枚(2026-07-23ヒロさん監修)。項目10・バックアップ・みせる演出はSPEC_V1参照 */
(function(){

const VER = '1.18';
const LS_CARD = 'moshimo.card.v1';
const LS_PREF = 'moshimo.pref.v1';
const LS_BK   = 'moshimo.bk.v1';   // バックアップの取り忘れの知らせ用(端末の中だけ・どこにも送らない)

/* カード項目(保存キー・言語非依存)。表示名は i18n の edit.* と1:1 */
const FIELD_KEYS = ['name','blood','cond','meds','allergy','doctor','trouble','request','contact','free'];

/* せっていの選択肢(並びは i18n の set.themes 等と1:1) */
const LANGS  = ['ja','en','de','fr','es','it','pt','nl','sv','ko','zh','ar'];
const RTL_LANGS = ['ar'];
const THEMES = ['green','aqua','white','dark'];
const BGMS   = ['off','green','blue'];
const FXS    = ['plain','invert','blink','invertBlink'];
const ALERTS = ['none','chime','alarm','whistle'];
const ORDERS = ['normal','important'];   // みせる画面の並び: ふつう / だいじな ものを うえに
/* だいじな ものを うえに: びょうき・アレルギー・くすり・緊急連絡先を先に(あとは今までの順) */
const IMPORTANT_FIRST = ['cond','allergy','meds','contact'];
const VOL_LEVELS = 4;    // ちいさい / ふつう / おおきい / 爆音(災害用)
const BOOM_VOL = 3;      // 爆音(災害用)

const $ = id => document.getElementById(id);

function loadJSON(key){
  try{ const s = localStorage.getItem(key); return s ? JSON.parse(s) : null; }
  catch(_){ return null; }
}
function saveJSON(key, val){
  try{ localStorage.setItem(key, JSON.stringify(val)); return true; }
  catch(_){ return false; }
}

/* prefは常にホワイトリスト経由(バックアップ読み込みでも同じ道を通す) */
function sanitizePref(p){
  p = p || {};
  return {
    lang:  LANGS.indexOf(p.lang)   >= 0 ? p.lang  : 'ja',
    fs:    [0,1,2].indexOf(p.fs)   >= 0 ? p.fs    : 0,
    sound: (p.sound === undefined) ? true : !!p.sound,
    theme: THEMES.indexOf(p.theme) >= 0 ? p.theme : 'green',
    bgm:   BGMS.indexOf(p.bgm)     >= 0 ? p.bgm   : 'green',
    fx:    FXS.indexOf(p.fx)       >= 0 ? p.fx    : 'plain',
    alert: ALERTS.indexOf(p.alert) >= 0 ? p.alert : 'none',
    order: ORDERS.indexOf(p.order) >= 0 ? p.order : 'normal',
    peek:  (p.peek === undefined) ? true : !!p.peek,   // ホームの下見に中身の先頭を出す(2026-12-23)
    vol:   (Number.isInteger(p.vol) && p.vol >= 0 && p.vol < VOL_LEVELS) ? p.vol : 1
  };
}
let pref = sanitizePref(loadJSON(LS_PREF));
function savePref(){ saveJSON(LS_PREF, pref); }
function next(list, cur){ return list[(list.indexOf(cur) + 1) % list.length]; }

/* ---- i18n ---- */
function walk(obj, key){
  return key.split('.').reduce((a, c) => (a && a[c] !== undefined) ? a[c] : undefined, obj);
}
function T(key){
  const tbl = window.MOSHIMO_I18N;
  const v = walk(tbl[pref.lang] || tbl.ja, key);
  return (v === undefined) ? walk(tbl.ja, key) : v;
}

/* 静的要素id → i18nキー(疑似DOMスモークで機械検証できるよう明示マップ方式) */
const I18N_MAP = {
  'hd-title':'app.name', 'home-hint':'app.tagline', 'btn-show':'home.show',
  'edit-hint':'edit.allOptional',
  'lbl-name':'edit.name', 'lbl-blood':'edit.blood', 'lbl-cond':'edit.cond',
  'lbl-meds':'edit.meds', 'lbl-allergy':'edit.allergy', 'lbl-doctor':'edit.doctor',
  'lbl-trouble':'edit.trouble', 'lbl-request':'edit.request',
  'lbl-contact':'edit.contact', 'lbl-free':'edit.free',
  'btn-save':'edit.save',
  'show-head':'show.head', 'show-close':'show.close',
  'show-rot':'show.rot',
  'set-h-normal':'set.hNormal', 'set-h-show':'set.hShow', 'set-h-backup':'set.hBackup',
  'lbl-fs':'set.fs', 'lbl-lang':'set.lang', 'lbl-theme':'set.theme',
  'lbl-bgm':'set.bgm', 'lbl-sound':'set.sound',
  'lbl-fx':'set.fx', 'lbl-alert':'set.alert', 'lbl-vol':'set.vol', 'boom-hint':'set.boomHint',
  'lbl-order':'set.order', 'hint-contact':'edit.contactHint', 'btn-print':'set.print',
  'bk-remind-txt':'home.bkRemind',
  's119-btn':'show.call119', 's119-q':'show.call119Ask', 's119-go':'show.call119Go',
  's119-cancel':'show.call119Cancel', 's119-net':'show.net119',
  'bk-hint':'set.bkHint', 'bk-export':'set.bkExport', 'bk-import':'set.bkImport',
  'paper-note':'set.paperNote', 'link-privacy':'set.privacy', 'about-credit':'set.credit',
  'tab-card':'tab.card', 'tab-edit':'tab.edit', 'tab-set':'tab.set',
  'lbl-guide':'guide.title', 'btn-guide':'guide.again'   // はじめての つかいかた を もう一度(せっていの行・2026-09-30)
};

Object.assign(I18N_MAP, { 'lbl-memo':'edit.memoH', 'hint-memo':'edit.memoHint', 'btn-add-person':'edit.addPerson', 'lbl-peek':'set.peek' });

function applyI18n(){
  for(const id in I18N_MAP){
    const el = $(id);
    if(el) el.textContent = T(I18N_MAP[id]);
  }
  addShowHeadJa();   // みせる画面の見出しに日本語も添える(日本語以外のとき・2026-10-30)
  document.documentElement.lang = pref.lang;
  document.documentElement.dir = (RTL_LANGS.indexOf(pref.lang) >= 0) ? 'rtl' : 'ltr';
  $('btn-fs').textContent    = T('set.fsSizes')[pref.fs];
  $('btn-theme').textContent = T('set.themes')[THEMES.indexOf(pref.theme)];
  $('btn-bgm').textContent   = T('set.bgms')[BGMS.indexOf(pref.bgm)];
  $('btn-sound').textContent = pref.sound ? T('set.on') : T('set.off');
  $('btn-fx').textContent    = T('set.fxs')[FXS.indexOf(pref.fx)];
  $('btn-alert').textContent = T('set.alerts')[ALERTS.indexOf(pref.alert)];
  $('btn-vol').textContent   = T('set.vols')[pref.vol];
  $('btn-order').textContent = T('set.orders')[ORDERS.indexOf(pref.order)];
  $('btn-peek').textContent  = T(pref.peek ? 'set.peekOn' : 'set.peekOff');
  renderContactRows();   // 呼び名と番号の欄も訳し直す
  /* かきこみ欄のうすい文字(れい) */
  FIELD_KEYS.forEach(k => { $('fld-' + k).placeholder = T('edit.ph.' + k) || ''; });
  $('bk-remind-close').setAttribute('aria-label', T('show.close'));
  /* 爆音を選んだときだけ、耳の近くで鳴らさない・本体音量も上げる、の注意を出す */
  if($('boom-hint')) $('boom-hint').classList.toggle('hidden', pref.vol !== BOOM_VOL);
  $('about-ver').textContent = 'v' + VER;
  updateSoundBtn();
  renderHome();
  if(guideOv) guideOv._draw();   // はじめての つかいかた も訳し直す(いまのページのまま)
  applyBarSpace();   // 文字サイズ・言語でタブの高さが変わるので測り直す
}

/* ---- 下タブの実寸を余白に反映(セーフエリア対応) ----
   Android15+(targetSdk36)はエッジtoエッジ強制で、WebViewがナビゲーションバーの下まで描かれる。
   タブの高さは文字サイズ・言語・端末の下部インセットで変わるため、固定値ではなく実測してCSSに渡す */
function applyBarSpace(){
  const st = document.documentElement && document.documentElement.style;
  if(!st || !st.setProperty) return;
  const bar = $('tabbar');
  if(!bar || !bar.getBoundingClientRect) return;
  const h = Math.ceil(bar.getBoundingClientRect().height);
  if(h > 0) st.setProperty('--tabbar-h', h + 'px');
}
/* タブバーの実寸が変わった瞬間に測り直す。フォントの読み込み・画面回転・文字サイズ変更の
   どれで変わっても取りこぼさないよう、イベント頼みではなく箱そのものを見張る
   (ResizeObserver 非対応環境は init の load/resize/orientationchange で代替) */
function watchBarSpace(){
  const bar = $('tabbar');
  if(!bar || typeof ResizeObserver === 'undefined') return false;
  try{ new ResizeObserver(applyBarSpace).observe(bar); return true; }
  catch(_){ return false; }
}

/* ---- 見た目/音の反映 ---- */
function applyTheme(){ document.body.setAttribute('data-theme', pref.theme); }
function applySoundPrefs(){
  Sound.setEnabled(pref.sound);
  if(pref.bgm !== 'off') Sound.setBgmMode(pref.bgm);
  Sound.setBgmEnabled(pref.bgm !== 'off');
}
function applyAll(){
  document.body.className = 'fs' + pref.fs;
  applyTheme();
  applySoundPrefs();
  $('set-lang').value = pref.lang;
  fillEditForm();
  applyI18n();
}

/* ---- 画面切替 ---- */
const SCREENS = { 'scr-home':'tab-card', 'scr-edit':'tab-edit', 'scr-set':'tab-set' };
function showScreen(id){
  for(const s in SCREENS){
    $(s).classList.toggle('hidden', s !== id);
    $(SCREENS[s]).classList.toggle('active', s === id);
  }
  if(id === 'scr-edit') fillEditForm();
  if(id === 'scr-home') renderHome();
}

/* ---- ホーム ---- */
function renderHome(){
  const card = loadJSON(LS_CARD);
  let n = card ? FIELD_KEYS.filter(k => card.fields[k]).length : 0;
  if(card && !card.fields.contact && cardRows(card).length) n++;   // 呼び名と番号の欄だけに書いた連絡先も1項目
  $('home-preview').textContent = n
    ? T('home.filled').replace('{n}', String(n))
    : T('home.empty');
  renderPeek(card);
  $('bk-remind').classList.toggle('hidden', !bkRemindDue(Date.now()));
}

/* ---- バックアップの取り忘れをやさしく知らせる(2026-11-11) ----
   端末の中だけに保存なので、機種変更や初期化で消える。カードに中身が入ってから14日たっても一度も「かきだす」をしていなければ、
   ホームに小さく一行だけ出す。閉じると30日は出さない。記録(since・exported・dismissed)は端末の中だけ・どこにも送らない。
   「かきだす」の流れ(共有の画面で保存先を選ぶ)は今のまま */
const BK_AFTER_MS  = 14 * 24 * 60 * 60 * 1000;
const BK_SNOOZE_MS = 30 * 24 * 60 * 60 * 1000;
function bkState(){ const b = loadJSON(LS_BK); return (b && typeof b === 'object' && !Array.isArray(b)) ? b : {}; }
function noteCardWritten(){
  if(!cardFilled()) return;
  const b = bkState();
  if(typeof b.since !== 'number'){ b.since = Date.now(); saveJSON(LS_BK, b); }
}
function noteExported(){
  const b = bkState(); b.exported = Date.now(); saveJSON(LS_BK, b);
}
function bkRemindDue(now){
  if(!cardFilled()) return false;
  const b = bkState();
  if(typeof b.exported === 'number') return false;
  if(typeof b.since !== 'number' || now - b.since < BK_AFTER_MS) return false;
  if(typeof b.dismissed === 'number' && now - b.dismissed < BK_SNOOZE_MS) return false;
  return true;
}
function dismissBkRemind(){
  const b = bkState(); b.dismissed = Date.now(); saveJSON(LS_BK, b);
  renderHome();
}

/* ---- かきこみ ---- */
function fillEditForm(){
  const card = loadJSON(LS_CARD);
  FIELD_KEYS.forEach(k => {
    $('fld-' + k).value = (card && card.fields[k]) || '';
  });
  /* 呼び名と番号の欄(card.contacts)。前の版のカードには無いので、はっきり分けられる行だけを欄に入れて見せる(元の文はそのまま) */
  const memo = (card && card.fields.contact) || '';
  editRows = (card && Array.isArray(card.contacts)) ? card.contacts.filter(r => r && typeof r === 'object').map(r => ({ name: String(r.name || ''), tel: String(r.tel || '') })) : rowsFromMemo(memo);
  if(!editRows.length && !memo) editRows.push({ name:'', tel:'' });
  $('memo-box').classList.toggle('hidden', !memo);   // 前に書いた文が無い人には メモ欄を出さない
  rowsOwned = !!(card && Array.isArray(card.contacts));
  renderContactRows();
  renderMemoPreview();
}
function collectCard(){
  const fields = {};
  FIELD_KEYS.forEach(k => { fields[k] = ($('fld-' + k).value || '').trim(); });
  return fields;
}
function persistCard(){
  const data = { v:1, fields: collectCard(), updated: Date.now() };
  if(editRows && rowsOwned) data.contacts = filledRows(editRows).map(r => ({ name: r.name.trim(), tel: r.tel.trim() }));
  const ok = saveJSON(LS_CARD, data);
  if(ok) noteCardWritten();
  return ok;
}
/* 自動保存: 入力のたびに静かに保存(押し忘れで消えるのを防ぐ)。保存できたときはトーストを出さない。
   保存できなかったら(容量いっぱい等)「ほぞんできませんでした」を1回だけ出す(打つたびには出さない。保存できたら次の失敗でまた1回・2026-10-30) */
let autoSaveWarned = false;
function autoSaveCard(){
  if(persistCard()){ autoSaveWarned = false; return; }
  if(!autoSaveWarned){ autoSaveWarned = true; toast(T('edit.saveFail')); }
}
/* 「ほぞんする」ボタン=明示保存。自動保存済みでも「保存できた」実感のため残す */
function saveCard(){
  if(persistCard()) toast(T('edit.saved'));
  else toast(T('edit.saveFail'));
  renderHome();
}

/* ---- 緊急連絡先の 呼び名と番号(2026-12-23)。下の4つは おちつきポーチ・ひとつずつ と同じ作り ---- */
/* 番号の欄から、かける番号を取り出す。ふつうは extractPhones。欄ぜんぶが短い番号(119・#7119)のときだけ、その番号 */
function fieldTels(s){
  const list = extractPhones(s);
  if(list.length) return list;
  let t = String(s == null ? '' : s);
  try{ t = t.normalize('NFKC'); }catch(_){}
  const m = /^\s*([#*]?)(\d{3,5})\s*$/.exec(t);
  if(!m || (m[2].charAt(0) === '0' && m[2] !== '000')) return [];   // 打ちかけの 090 などには ボタンを出さない
  return [{ tel: m[1] + m[2], label: m[1] + m[2] }];
}
/* 前に書いた文の1行が「呼び名 番号」とはっきり分けられるときだけ { name, tel }。迷う行は null(メモに残るだけ) */
function splitLine(line){
  let t = String(line == null ? '' : line);
  try{ t = t.normalize('NFKC'); }catch(_){}
  t = t.replace(/[\u30fc\u2010-\u2015\u2212](?=\d)/g, '-').trim();
  const all = extractPhones(t);
  if(all.length !== 1) return null;
  let name = '', num = t, m;
  if((m = /^([^\d+]*?[^\d+\s\-(:、,・])\s*[:、,・]?\s*(\+?\(?\d[\d\-().\s]*)$/.exec(t))){ name = m[1]; num = m[2]; }
  else if((m = /^(\+?\(?\d[\d\-().\s]*\d)\s*[:、,・]?\s*([^\d\-+().:、,・\s][^\d]*)$/.exec(t))){ num = m[1]; name = m[2]; }
  else if(!/^\+?\(?\d[\d\-().\s]*$/.test(t)) return null;
  name = name.trim(); num = num.trim();
  if(name.length > 30 || /内線|〒|郵便|\bext/i.test(name)) return null;
  const got = extractPhones(num);
  if(got.length !== 1 || got[0].tel !== all[0].tel) return null;
  return { name: name, tel: num };
}
function memoLines(text){ return String(text == null ? '' : text).split(/[\r\n\u2028\u2029]+/).filter(l => !!l.trim()); }
function rowsFromMemo(text){ return memoLines(text).map(splitLine).filter(r => !!r); }
/* メモの行が ぜんぶ欄に入っている(みせる画面で同じ人を2回ならべない) */
function memoCovered(text, rows){
  return memoLines(text).every(l => {
    const x = splitLine(l);
    return !!x && rows.some(r => {
      const a = fieldTels(r.tel)[0], b = fieldTels(x.tel)[0];
      return !!a && !!b && a.tel === b.tel && r.name.trim() === x.name;
    });
  });
}
function ltr(s){ return '\u2066' + s + '\u2069'; }   // 番号は アラビア語でも左から
function filledRows(rows){ return (rows || []).filter(r => r.name.trim() || r.tel.trim()); }
function cardRows(card){
  const a = card && Array.isArray(card.contacts) ? card.contacts : [];
  return filledRows(a.filter(r => r && typeof r === 'object').map(r => ({ name: String(r.name || ''), tel: String(r.tel || '') })));
}
/* みせる画面・印刷の 緊急連絡先の文と発信ボタン(無ければ null)。ボタンは 欄の番号(呼び名つき)+メモの番号(重ねない) */
function contactParts(card){
  const rows = cardRows(card), memo = (card.fields && card.fields.contact) || '';
  if(!rows.length && !memo) return null;
  const tels = [], seen = {};
  const push = (p, name) => { if(seen[p.tel]) return; seen[p.tel] = 1; tels.push({ tel: p.tel.replace(/#/g, '%23'), label: p.label, name: name }); };
  rows.forEach(r => fieldTels(r.tel).forEach(p => push(p, r.name.trim())));
  extractPhones(memo).forEach(p => push(p, ''));
  let text = rows.map(r => (r.name.trim() + ' ' + (r.tel.trim() ? ltr(r.tel.trim()) : '')).trim()).join('\n');
  if(memo && !(rows.length && memoCovered(memo, rows))) text = text ? text + '\n\n' + T('edit.memoH') + '\n' + memo : memo;
  return { text: text, tels: tels };
}
function willButtonText(list){
  return T('edit.willButton').replace('{n}', '\n' + list.map(p => ltr(p.label)).join('\n'));
}
let editRows = null;   // かきこみ画面の欄(開くまでは null)
/* 欄を card.contacts に保存するのは、欄にさわってから。さわる前は「前に書いたメモ」から写して見せるだけ(メモの番号を直したのに 古い番号が欄に残らないように) */
let rowsOwned = false;
function renderMemoPreview(){
  const v = $('fld-contact').value || '', p = $('memo-preview');
  const list = extractPhones(v);
  p.textContent = !v.trim() ? '' : list.length ? willButtonText(list) : T('edit.noButton');
}
function renderContactRows(){
  const box = $('contact-rows');
  if(!box || !editRows) return;
  box.textContent = '';
  editRows.forEach((row, i) => {
    const card = document.createElement('div');
    card.className = 'person-row';
    const pre = document.createElement('p');
    pre.className = 'field-hint tel-preview';
    const preview = () => {
      const v = row.tel.trim(), got = fieldTels(v);
      pre.textContent = !v ? '' : got.length ? willButtonText(got) : T('edit.noButton');
    };
    ['name', 'tel'].forEach(key => {
      const lb = document.createElement('label');
      lb.setAttribute('for', 'person-' + key + '-' + i);
      lb.textContent = T(key === 'name' ? 'edit.contactName' : 'edit.contactTel');
      const inp = document.createElement('input');
      inp.type = 'text';
      inp.className = 'person-input person-' + key;
      inp.setAttribute('id', 'person-' + key + '-' + i);
      if(key === 'tel'){ inp.setAttribute('inputmode', 'tel'); inp.setAttribute('dir', 'ltr'); } else inp.setAttribute('dir', 'auto');
      inp.value = row[key];
      inp.addEventListener('input', () => { row[key] = inp.value; rowsOwned = true; autoSaveCard(); preview(); });
      card.appendChild(lb); card.appendChild(inp);
    });
    preview();
    card.appendChild(pre);
    /* けす: 中身があるときは もう一度おして確定 */
    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'set-btn person-del';
    del.textContent = T('edit.delPerson');
    let armed = false, timer = 0;
    Tap.bind(del, () => {
      if(!armed && (row.name.trim() || row.tel.trim())){
        armed = true; del.textContent = T('edit.delAgain'); del.classList.add('armed');
        timer = setTimeout(() => { armed = false; del.textContent = T('edit.delPerson'); del.classList.remove('armed'); }, 4000);
        return;
      }
      clearTimeout(timer);
      const at = editRows.indexOf(row);
      if(at < 0) return;
      editRows.splice(at, 1);
      rowsOwned = true;
      autoSaveCard();
      renderContactRows();
    });
    card.appendChild(del);
    box.appendChild(card);
  });
}

/* ---- ホームの下見(名前・アレルギーの先頭。せっていで かくせる・2026-12-23) ---- */
const PEEK_MAX = 20;
function clip(v){
  const a = Array.from(String(v).replace(/\s+/g, ' ').trim());
  return a.length > PEEK_MAX ? a.slice(0, PEEK_MAX).join('') + '…' : a.join('');
}
function renderPeek(card){
  const box = $('home-peek');
  box.textContent = '';
  if(!pref.peek || !card || !card.fields) return;
  ['name', 'allergy'].forEach(k => {
    if(!String(card.fields[k] || '').trim()) return;
    const p = document.createElement('p');
    p.className = 'peek-line';
    const l = document.createElement('span');
    l.className = 'peek-label';
    l.textContent = T('edit.' + k);
    const v = document.createElement('span');
    v.className = 'peek-value';
    v.setAttribute('dir', 'auto');
    v.textContent = clip(card.fields[k]);
    p.appendChild(l); p.appendChild(v);
    box.appendChild(p);
  });
}

/* ---- よみこむ の前の確かめ(2026-12-23)。いまのカードが空なら聞かずに選ぶ画面へ ---- */
let impOv = null;
function closeImportAsk(){
  if(impOv && impOv.parentNode) impOv.parentNode.removeChild(impOv);
  impOv = null;
}
function askImport(){
  if(!cardFilled()){ $('bk-file').click(); return; }
  closeImportAsk();
  const ov = document.createElement('div');
  ov.className = 'imp-ov';
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  ov.setAttribute('aria-label', T('set.impAsk'));
  const box = document.createElement('div');
  box.className = 'imp-box';
  const q = document.createElement('p');
  q.className = 'imp-q';
  q.textContent = T('set.impAsk');
  box.appendChild(q);
  [['imp-export', 'set.impExportFirst', exportBackup],
   ['imp-go', 'set.impGo', () => { closeImportAsk(); $('bk-file').click(); }],
   ['imp-cancel', 'set.impCancel', closeImportAsk]].forEach(x => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'set-btn ' + x[0];
    b.textContent = T(x[1]);
    Tap.bind(b, x[2]);
    box.appendChild(b);
  });
  ov.appendChild(box);
  impOv = ov;
  document.body.appendChild(ov);
}

/* ---- みせる(全画面・でか文字・演出/音/wakeLock) ---- */
let showing = false;
let soundPlaying = false;
let wakeLock = null;
/* おとなし設定でも緊急時にその場で鳴らせるようにする既定音(せってい未設定時) */
const DEFAULT_ALERT = 'alarm';

function acquireWake(){
  try{
    if(navigator.wakeLock && navigator.wakeLock.request){
      navigator.wakeLock.request('screen').then(l => {
        wakeLock = l;
        if(!showing){ try{ l.release(); }catch(_){} wakeLock = null; }
      }).catch(() => { wakeLock = null; });
    }
  }catch(_){ wakeLock = null; }
}
function releaseWake(){
  try{ if(wakeLock) wakeLock.release(); }catch(_){}
  wakeLock = null;
}

/* 緊急連絡先の文字列から電話番号を最大3つ取り出す([{ tel:'09012345678', label:'090-1234-5678' }])。
   🔴間違った番号に発信しないことが最優先。あやしいものは番号にしない(出さないほうが安全)。
   ・全角を半角にそろえる(NFKC+ハイフンの仲間)・改行をまたがない
   ・1つの番号は 国内 10〜11桁 / + 始まり 8〜15桁。それを超えてつながりそうなら分ける(2つの番号が空白1つで並んでも別)
   ・〒のあとの郵便番号・「内線」「ext」のあとの番号・10桁未満は番号にしない */
/* 時刻・時間帯・「2番」などの書きそえを区切りに変える(番号の数字につながって別の番号になるのを防ぐ・2026-12-23) */
function cutNotes(line){
  return line
    .replace(/(^|[^\d])([01]?\d|2[0-4])\s*:\s*([0-5]\d)(?!\d)/g, function(m, pre, h, mi, at, all){
      // 「1:03-1234-5678」の 03 は市外局番なので消さない
      return /^(03|04|06)$/.test(mi) && /^[\s\-(.)]*\d{4}/.test(all.slice(at + m.length)) ? m : pre + '|';
    })
    .replace(/(^|[^\d\-])\d{1,2}\s*[-~〜]\s*\d{1,2}(?=\s*(?:[時时点點시h]|Uhr|am\b|pm\b))/gi, '$1|')
    .replace(/(^|[^\d\-])\d{1,2}(?=\s*(?:[時时点點시番號号階歳才月日分]|h\b|hrs?\b|hours?\b|Uhr|a\.?m\b|p\.?m\b))/gi, '$1|')
    .replace(/([\s(])(\d{1,2})\s*[-~〜]\s*(\d{1,2})(?=\s*(?:$|[^\d\-\s]))/g, function(m, pre, a, b){
      return (+a >= 6 && +a <= 13 && +b >= 12 && +b <= 24) ? pre + '|' : m;
    });
}
/* 国番号のうしろの番号の長さが決まっている国だけ(国番号こみの上限) */
var CC_MAX = { '1':11, '33':11, '44':12, '82':12, '86':13 };
function ccCap(d){
  if(d.indexOf('81') === 0) return /^81(?:[5789]0|20)/.test(d) ? 12 : (d.length >= 4 ? 11 : 12);
  for(var c in CC_MAX) if(d.indexOf(c) === 0) return CC_MAX[c];
  return 15;
}
/* 00・010 で始まる国際電話の番号(2026-12-23)。国番号:国内番号のけた数。ここに無い国番号や、けた数が合わない物はボタンを出さない */
var INTL = ('1:10 7:10 20:8-10 27:9 30:10 31:9 32:8-9 33:9 34:9 36:8-9 39:8-11 40:9 41:9 43:8-12 44:9-10 45:8 46:7-9 47:8 48:9 49:9-11 ' +
  '51:8-9 52:10 54:10-11 55:10-11 56:9 57:10 58:10 60:8-10 61:9 62:9-12 63:9-10 64:8-10 65:8 66:8-9 81:9-10 82:8-10 84:9-10 86:10-11 90:10 91:10 92:10 94:9 98:10 ' +
  '212:9 234:8-10 254:9 351:9 352:8-9 353:8-9 354:7 358:8-10 359:8-9 370:8 371:8 372:7-8 380:9 381:8-9 385:8-9 386:8 420:9 421:9 ' +
  '852:8 853:8 855:8-9 880:10 886:8-9 961:7-8 962:8-9 965:8 966:9 971:8-9 972:8-9 974:8 977:8-10').split(' ').reduce(function(o, x){
    var p = x.split(':'), r = p[1].split('-'); o[p[0]] = [p[0].length + Number(r[0]), p[0].length + Number(r[r.length - 1])]; return o; }, {});
function intlCc(d){
  for(var n = 1; n <= 3; n++){ var c = d.slice(0, n); if(c.length === n && INTL[c]) return c; }
  return '';
}
/* 「00 81…」「0081…」「010 81…」を、しるし(U+0001)つきの「+81…」に書きかえる。迷う形は書きかえない(いままでどおりボタンは出ない) */
function markIntl(line){
  var re = /\(?0(?:0|10)/g, m, out = '', done = 0;
  while((m = re.exec(line))){
    var at = m.index, before = line.slice(0, at), rest = line.slice(at), hit = null, cc = '';
    // 「0033 010 81…」= 日本の電話会社の番号のあとの 010。行き先は 010 のうしろの国番号(うしろの数字だけを番号にすると まちがい電話になる)
    var carrier = /^010/.test(rest) && /(^|\D)(001|0033|0036|0038|0039|0041|0061|0077|0088)[\s\-]*$/.test(before);
    if(!carrier){
      if(before && !/(\s|[^\d\-.\s+])$/.test(before) && !/(^|[^\d\s])[\-.]$/.test(before)) continue;   // 数字の途中(9.00 など)
      var run = /[\d\-().\s]*$/.exec(before)[0].replace(/\D/g, '').length;
      if(run > 0 && run < 10) continue;                                                     // 番号の途中の 00(090 0081 2345・+81 90 0081 …)
    }
    if(/^\(?010/.test(rest)){
      // 010 は韓国の携帯・北京の市外局番でもある。国番号が 1つの かたまりで、うしろが 10けた以上のときだけ
      hit = /^\(?010[\s\-]+(\d{1,3})(?=[\s\-()]|$)/.exec(rest);
      if(hit && INTL[hit[1]] && /^\(?010([\d\-().\s]*)/.exec(rest)[1].replace(/\D/g, '').length >= 10) cc = hit[1];
    } else if(!/^\(?00(?:34|44|61)[\s\-]*800(?!\d)/.test(rest) && !/^\(?00(?:66|70|77|53)/.test(rest) && !/^\(?0088(?![06])/.test(rest) && !/^\(?0037[\s\-)]/.test(rest)   // 日本の 0066・0077・0088 などの番号
              && !/^\(?00\d-\d{4}(?!\d)/.test(rest)){                                                   // 郵便番号の形(001-0001)
      hit = /^\(?00(?:[\s\-]{0,3}|\)\s*)(\d+)/.exec(rest);
      if(hit) cc = intlCc(hit[1]);
    }
    if(!cc) continue;
    var head = hit[0].slice(0, hit[0].length - hit[1].length) , after = line.slice(at + head.length + cc.length);
    var nat = after.replace(/^[\s\-()]*/, '');
    if(!/^\d/.test(nat)) continue;
    if(/^[\s\-]*010(?!\d)/.test(after)) continue;                                    // 電話会社の番号のあとの 010(0033-010-…)
    if((cc === '1' || cc === '7') && !/^(\d{3}|\d{10})(?!\d)/.test(nat)) continue;   // 市外局番が3けたの形だけ
    if(nat.charAt(0) === '0' && !/^(81|82|44|33|49|86|39)$/.test(cc) && !/^[\s\-]*\(0\)/.test(after)) continue;
    // 「0033 03-…」「0039 06-…」は、日本の電話会社の番号のあとの国内番号かもしれない。外国の番号にすると まちがい電話になるので書きかえない
    if(nat.charAt(0) === '0' && !/^\(?010/.test(rest) && !/^[\s\-]*\(0\)/.test(after) && (/^(33|39|44)$/.test(cc)
       || (cc !== '81' && /^(0[5789]0\d{8}|0120\d{6}|0800\d{7})$/.test(/^[\d\-().\s]*/.exec(nat)[0].replace(/\D/g, ''))))) continue;
    out += line.slice(done, at) + '\u0001+' + cc;
    done = at + head.length + cc.length;
    re.lastIndex = done;
  }
  return (out + line.slice(done)).replace(/(\u0001\+\d{1,3}[\s\-]*)\(0\)/g, '$1');
}
function isKoreanUi(){ try{ return /^ko/.test(document.documentElement.lang || ''); }catch(_){ return false; } }
function extractPhones(text){
  var s = String(text == null ? '' : text);
  try{ s = s.normalize('NFKC'); }catch(_){}
  s = s.replace(/[\u30fc\u2010-\u2015\u2212]/g, '-').replace(/(\+\d{1,3}[\s\-]*)\(0\)/g, '$1');
  var out = [];
  function scan(line){
    var re = /\+?\(?\d[\d\-().\s]*/g, m, got = [], ok = true;
    while((m = re.exec(line))){
      var ctx = line.slice(Math.max(0, m.index - 12), m.index);
      var intl = ctx.slice(-1) === '\u0001';
      ctx = ctx.replace(/\u0001/g, '');
      var plus = m[0].charAt(0) === '+';
      // 〒の無い郵便番号「150-0002 03-1234-5678」: 先頭の 3桁-4桁 のすぐ後に 0 で始まる番号が続くときは捨てる
      var body = plus ? m[0] : m[0].replace(/^\d{3}-\d{4}(?=\s+\(?0\d)/, '');
      var groups = [], seps = [], gr = /\d+/g, g1, end = 0;
      while((g1 = gr.exec(body))){ groups.push(g1[0]); seps.push(body.slice(end, g1.index)); end = g1.index + g1[0].length; }
      var drop = 0;
      if(/(内線|\bext\.?|\bextension|\bx)\s*[:：]?\s*$/i.test(ctx)) drop = 1;                                   // 内線の番号
      else if(/(〒|郵便番号)\s*[:：]?\s*$/.test(ctx) && body === m[0]){                                          // 郵便番号
        if(groups.length > 1 && groups[0].length === 3 && groups[1].length === 4) drop = 2;
        else if(groups.length && groups[0].length === 7) drop = 1;
      }
      groups = groups.slice(drop); seps = seps.slice(drop);
      var acc = null, nums = [];
      groups.forEach(function(g, i){
        if(acc){
          // 国番号のすぐあとの 0 は取る(+81 090… → +8190…)
          if(acc.plus && acc.g.length === 1 && /^(81|82|44|33|49|86)$/.test(acc.d) && /^0\d/.test(g)) g = g.slice(1);
          var next = acc.d + g;
          var range = !acc.intl ? null : next.indexOf('81') === 0 ? [ccCap(next), ccCap(next)] : INTL[intlCc(next)];
            var cap = range ? range[1] : acc.plus ? ccCap(next) : acc.kr ? acc.kr : ((next.length >= 3 && next.charAt(0) === '0' && !/^0[5789]0/.test(next)) ? 10 : 11);
          // 0以外で始まる並びのあとに 0 で始まる塊が来たら別の番号(日付や郵便番号のあとの電話番号を巻き込まない)
          var fresh = !acc.plus && acc.d.charAt(0) !== '0' && g.length >= 2 && g.charAt(0) === '0';
            // 00・010 の番号は、けた数が足りたあとの 0 始まりは別の番号・長い塊のあとの 1〜2桁は書きそえ
            if(range && acc.d.length >= range[0] && ((g.length >= 2 && g.charAt(0) === '0') || (g.length <= 2 && acc.g[acc.g.length - 1].length >= 5))) fresh = true;
          // もう番号として足りている所に、かっこ書きや 1〜2桁の数字が続いたら書きそえ
          var note = (acc.plus && acc.d.length >= 8 && seps[i].indexOf('(') >= 0) ||
                     (!acc.plus && acc.d.charAt(0) !== '0' && acc.d.length >= 10 && g.length <= 2);
          if(next.length <= cap && !fresh && !note){ acc.d = next; acc.g.push(g); return; }
          // 国際の形は、全体のけた数が合うときだけ。途中で切れてよいのは、うしろが別の番号(0 始まりで 10けた以上)か かっこ書きのときだけ(ハイフンでつながる物は同じ番号)
          if(range && seps[i].indexOf('(') < 0){
            var rest = groups.slice(i).join('');
            if(seps[i].indexOf('-') >= 0 || !(g.charAt(0) === '0' && rest.length >= 10 && (rest.length <= 11 || /^0([5789]0|120|\d{9,10})$/.test(g)))) ok = false;
          }
          nums.push(acc);
        }
        acc = { d: g, g: [g], plus: plus && i === 0 && !drop, intl: intl && i === 0 && !drop, kr: 0 };
        // 韓国の携帯の形 010-1234-5678(010-123-4567)は 10〜11けたでまとめる((010) と市外局番の形に書いた物はいままでどおり)。出し方は下の「010」の行
        if(!acc.plus && g === '010' && /^\d{3,4}$/.test(groups[i + 1] || '') && /^\d{4}$/.test(groups[i + 2] || '')
           && seps[i + 1].indexOf(')') < 0 && !(groups[i + 3] && seps[i + 3].indexOf('-') >= 0)) acc.kr = 7 + groups[i + 1].length;
      });
      if(acc) nums.push(acc);
      nums.forEach(function(n){
        if(n.plus && /^810\d/.test(n.d)){ n.d = '81' + n.d.slice(3); if(n.g.length === 1) n.g = [n.d]; }
        var len = n.d.length;
          if(n.intl){
            var r = INTL[intlCc(n.d)];
            if(!r || len < r[0] || len > r[1]){ ok = false; return; }
            if(n.d.indexOf('39') !== 0 && n.d.charAt(intlCc(n.d).length) === '0'){ ok = false; return; }
          }
        if(n.plus ? (len < 8 || len > ccCap(n.d) || (n.d.indexOf('81') === 0 && len !== ccCap(n.d))) : (len < 10 || len > 11 || /^00/.test(n.d))) return;
        // 010 は日本では国際電話の番号(010-6512-3456 はシンガポールあてになる)。韓国語の画面のときだけ、どこからでも同じ人につながる +82 の形で出す。ほかの言葉では いままでどおり(4けた-4けたは出さない)
        if(!n.plus && /^010\d{7,8}$/.test(n.d)){
          if(isKoreanUi()){ got.push({ tel: '+82' + n.d.slice(1), label: '+82-' + (n.g.length > 1 ? '10-' + n.g.slice(1).join('-') : n.d.slice(1)) }); return; }
          if(n.kr && len === 11) return;
        }
        var tel = (n.plus ? '+' : '') + n.d;
        got.push({ tel: tel, label: (n.plus ? '+' : '') + n.g.join('-') });
      });
    }
    if(!ok && line.indexOf('\u0001') >= 0) return false;
    got.forEach(function(x){ if(!out.some(function(o){ return o.tel === x.tel; })) out.push(x); });
    return true;
  }
  s.split(/[\r\n\u2028\u2029]+/).forEach(function(raw){
    var plain = cutNotes(raw);
    if(!scan(markIntl(plain))) scan(plain);
  });
  return out.slice(0, 3);
}

/* みせる画面の見出し: 日本語以外で使っているときは、その言語の見出しの下に日本語の見出しも添える
   (日本の救急隊・まわりの人が読めるように・2026-10-30)。読み上げも日本語で読むよう lang="ja" */
function addShowHeadJa(){
  const h = $('show-head');
  if(!h || pref.lang === 'ja') return;
  const ja = walk(window.MOSHIMO_I18N.ja, 'show.head');
  if(!ja || ja === T('show.head')) return;
  const s = document.createElement('span');
  s.className = 'show-head-ja';
  s.setAttribute('lang', 'ja');
  s.setAttribute('dir', 'ltr');
  s.textContent = ja;
  h.appendChild(s);
}
/* このカードを書いた日(card.updated = さいごに保存した時刻)。ja は「2026年10月30日」・ほかは 2026-10-30 */
function writtenLabel(ts){
  if(typeof ts !== 'number' || !isFinite(ts) || ts <= 0) return '';
  const d = new Date(ts);
  if(isNaN(d.getTime())) return '';
  const p = n => (n < 10 ? '0' : '') + n;
  /* 日本語以外の日付は LRI…PDI で囲む(ar で「30-10-2026」と逆に並ばないように・ほかの言語では見た目は変わらない) */
  const ds = (pref.lang === 'ja') ? (d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日')
                                  : (String.fromCharCode(0x2066) + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + String.fromCharCode(0x2069));
  return String(T('show.written')).replace('{d}', ds);
}

/* みせる画面・印刷の並び。せっていの「ならびじゅん」が「だいじな ものを うえに」のときだけ入れ替える */
function orderedKeys(){
  if(pref.order !== 'important') return FIELD_KEYS;
  return IMPORTANT_FIRST.concat(FIELD_KEYS.filter(k => IMPORTANT_FIRST.indexOf(k) < 0));
}

/* ---- みせる画面の「119 に電話」(いつも出す・2026-11-11) ----
   カードに何も書いていない人・声を出せない人のための入口。119 は3桁なので、緊急連絡先の番号抽出(extractPhones)には載らない(仕様どおり)。
   誤タップで発信しないよう、押すと「119番に電話します。よろしいですか?」を出し、「119に かける」を押したときだけ発信する。
   「かける」は出した直後の 800ms は押せない(押した指のあとから来る click で発信しない・tap.js の 👻 と同じ考え) */
let s119Timer = 0;
function close119(){
  clearTimeout(s119Timer); s119Timer = 0;
  const ask = $('s119-ask'), go = $('s119-go');
  if(ask) ask.classList.add('hidden');
  if(go){ go.removeAttribute('href'); go.classList.add('wait'); go.setAttribute('aria-disabled', 'true'); }
}
function open119(){
  close119();
  $('s119-ask').classList.remove('hidden');
  s119Timer = setTimeout(() => {
    s119Timer = 0;
    const go = $('s119-go');
    go.setAttribute('href', 'tel:119');
    go.classList.remove('wait');
    go.setAttribute('aria-disabled', 'false');
  }, 800);
}

/* ---- 紙に印刷(A6 1枚・Web版だけ・2026-11-11) ----
   画面には出さない #print-sheet に中身を作って window.print()。@media print で、これだけを A6 に出す(style.css)。
   書いた量で文字の大きさを4段に変えて1枚に収める。Play版は印刷の画面が無いので、せっていのボタンごと出さない */
function canPrint(){ return !isNativeApp() && typeof window.print === 'function'; }
function buildPrintSheet(){
  const card = loadJSON(LS_CARD);
  const root = $('print-sheet');
  root.textContent = '';
  let total = 0;
  const head = document.createElement('div');
  head.className = 'ps-head';
  head.textContent = T('app.name');
  root.appendChild(head);
  const sub = document.createElement('div');
  sub.className = 'ps-sub';
  sub.textContent = T('show.head');
  root.appendChild(sub);
  orderedKeys().forEach(k => {
    const cp = (k === 'contact') ? contactParts(card) : null;
    const v = cp ? cp.text : card.fields[k];
    if(!v) return;
    total += String(v).length + 8;
    const b = document.createElement('div');
    b.className = 'ps-block';
    const l = document.createElement('div');
    l.className = 'ps-label';
    l.textContent = T('edit.' + k);
    const t = document.createElement('div');
    t.className = 'ps-value';
    t.textContent = v;
    b.appendChild(l); b.appendChild(t);
    root.appendChild(b);
  });
  const w = writtenLabel(card.updated);
  if(w){
    const d = document.createElement('div');
    d.className = 'ps-written';
    d.textContent = w;
    root.appendChild(d);
  }
  root.className = 'ps-s' + (total <= 300 ? 0 : total <= 600 ? 1 : total <= 900 ? 2 : 3);
}
function printCard(){
  if(!cardFilled()){ toast(T('show.empty')); return; }
  buildPrintSheet();
  try{ window.print(); }catch(_){}
}

function buildShow(){
  const card = loadJSON(LS_CARD);
  const list = $('show-list');
  list.textContent = '';
  const hasAny = card && card.fields && (FIELD_KEYS.some(k => card.fields[k]) || cardRows(card).length > 0);
  if(!hasAny){
    const d = document.createElement('div');
    d.className = 'show-empty';
    d.textContent = T('show.empty');
    list.appendChild(d);
    return;
  }
  orderedKeys().forEach(k => {
    const cp = (k === 'contact') ? contactParts(card) : null;
    const v = cp ? cp.text : card.fields[k];
    if(!v) return;
    const block = document.createElement('div');
    block.className = 'show-block';
    const label = document.createElement('div');
    label.className = 'show-label';
    label.textContent = T('edit.' + k);
    const value = document.createElement('div');
    value.className = 'show-value';
    value.textContent = v;
    block.appendChild(label);
    block.appendChild(value);
    // 緊急連絡先に電話番号があれば、そのまま発信できるボタンを添える
    if(k === 'contact'){
      cp.tels.forEach(p => {       // 欄の番号(呼び名つき)+メモの番号(どの番号か分かるよう番号を添える)
        const a = document.createElement('a');
        a.className = 'call-btn has-num';
        a.href = 'tel:' + p.tel;
        const lab = document.createElement('span');
        lab.className = 'call-lab';
        lab.textContent = T('show.call');
        a.appendChild(lab);
        if(p.name){
          const who = document.createElement('span');
          who.className = 'call-name';
          who.setAttribute('dir', 'auto');
          who.textContent = p.name;
          a.appendChild(who);
        }
        const num = document.createElement('span');
        num.className = 'call-num'; num.setAttribute('dir', 'ltr');   // アラビア語でも「+」が後ろへ回らないように
        num.textContent = p.label;
        a.appendChild(num);
        block.appendChild(a);
      });
    }
    list.appendChild(block);
  });
  /* いちばん下に小さく「このカードを書いた日」(古い情報かどうかを、見る人が判断できるように・2026-10-30) */
  const w = writtenLabel(card.updated);
  if(w){
    const d = document.createElement('div');
    d.className = 'show-written';
    d.textContent = w;
    list.appendChild(d);
  }
}

function openShow(){
  buildShow();
  const s = $('scr-show');
  s.classList.remove('hidden');
  s.classList.remove('landscape');
  s.classList.toggle('fx-invert', pref.fx === 'invert' || pref.fx === 'invertBlink');
  s.classList.toggle('fx-blink',  pref.fx === 'blink'  || pref.fx === 'invertBlink');
  showing = true;
  close119();                           // 前に開いた「119に電話」の確かめは閉じた状態から
  if(pref.alert !== 'none'){
    Sound.pauseBgm();                   // 緊急音優先: よびだし音の間は穏やかなBGMを止める(重ならない)
    Sound.startAlert(pref.alert, pref.vol);   // せっていで音を選んでいれば自動で鳴らす
    soundPlaying = true;
  } else {
    soundPlaying = false;               // よびだし音=ならさない → 穏やかなBGMは継続でよい
  }
  updateSoundBtn();
  acquireWake();                        // スリープ防止
}
function closeShow(){
  showing = false;
  soundPlaying = false;
  $('scr-show').classList.add('hidden');
  close119();
  Sound.stopAlert();
  releaseWake();
  Sound.resumeBgm();
}
/* みせる画面の音トグル: 事前設定が「ならさない」でも、その場で鳴らし始められる */
function toggleShowSound(){
  if(soundPlaying){
    Sound.stopAlert();
    soundPlaying = false;
    Sound.resumeBgm();                  // 緊急音を止めたら穏やかなBGMを戻す
  } else {
    const kind = (pref.alert !== 'none') ? pref.alert : DEFAULT_ALERT;
    Sound.pauseBgm();                   // 緊急音優先: 鳴らす前にBGMを止める(重ならない)
    Sound.startAlert(kind, pref.vol);
    soundPlaying = true;
  }
  updateSoundBtn();
}
function updateSoundBtn(){
  const btn = $('show-sound');
  if(btn) btn.textContent = soundPlaying ? T('show.stop') : T('show.play');
}

/* ---- Play版(Capacitor)だけで使う部品(2026-09-30・キットの templates/app.js と同じ考え方) ----
   🔴 プラグインはネイティブが入れる Capacitor.Plugins.X を使う(registerPlugin は @capacitor/core の関数で WebView には無い)。
   Web版(ブラウザ)では isNativeApp() が false なので、どれも動かない */
function isNativeApp(){
  try{ const c = window.Capacitor; return !!(c && typeof c.isNativePlatform === 'function' && c.isNativePlatform()); }catch(_){ return false; }
}
function nativePlugin(name, fn){
  try{
    const c = window.Capacitor;
    if(typeof c.isPluginAvailable === 'function' && !c.isPluginAvailable(name)) return null;
    const p = c.Plugins && c.Plugins[name];
    return (p && typeof p[fn] === 'function') ? p : null;
  }catch(_){ return null; }
}

/* Play版のファイル保存: Capacitor 8 の WebView には DownloadListener が無く、<a download> では何も保存されない
   (なのに「かきだしました」と出ていた)。端末の一時フォルダ(CACHE)に書いてから Android の共有の画面を出し、保存先は利用者が選ぶ。
   done('ok')=送り先を選べた / done('quiet')=共有の画面を閉じた(何も出さない) / done('fail')=書けない・共有できない・プラグインが無い */
function shareQuiet(err){
  const m = String((err && (err.message || err.errorMessage)) || err || '');
  return !!err && (err.name === 'AbortError' || /cancel|in progress/i.test(m));
}
function nativeSaveFile(name, data, label, done){
  const fsp = nativePlugin('Filesystem', 'writeFile'), shp = nativePlugin('Share', 'share');
  if(!fsp || !shp){ done('fail'); return; }
  let w;
  try{ w = fsp.writeFile({ path:name, data:data, directory:'CACHE', encoding:'utf8' }); }catch(_){ done('fail'); return; }
  if(!w || typeof w.then !== 'function'){ done('fail'); return; }
  w.then(r => {
    if(!r || !r.uri){ done('fail'); return; }
    let s;
    try{ s = shp.share({ title:name, files:[r.uri], dialogTitle:label }); }catch(err){ done(shareQuiet(err) ? 'quiet' : 'fail'); return; }
    if(s && typeof s.then === 'function') s.then(() => done('ok'), err => done(shareQuiet(err) ? 'quiet' : 'fail'));
    else done('ok');
  }, () => done('fail'));
}

/* ---- Android の戻るボタン(Play版だけ・2026-09-30) ----
   @capacitor/app が無いと、戻るでアプリごと後ろに下がっていた(Android 11 以前は閉じる)。
   押したときの順: ①みせる(全画面)が出ていれば「とじる」と同じ(音も止まる)
                  ②かきこみ・せってい → カード(下のタブ「カード」と同じ)
                  ③カード → アプリを後ろに下げる(minimizeApp。中身はそのまま)
   かきこみは入れたらすぐ保存される(自動保存)ので、離れる前の確かめは出さない。けす・送る窓はこのアプリに無い。
   Web版(ブラウザ)は何も変えない(戻るはブラウザのまま) */
function minimizeApp(){
  const ap = nativePlugin('App', 'minimizeApp');
  try{ if(ap){ const p = ap.minimizeApp(); if(p && p.catch) p.catch(() => {}); } }catch(_){}
}
function currentScreen(){
  for(const s in SCREENS){ if($(s) && !$(s).classList.contains('hidden')) return s; }
  return 'scr-home';
}
function onBack(){
  if(showing){ closeShow(); return; }
  if(impOv){ closeImportAsk(); return; }
  if(guideOv){ guideOv._back(); return; }   // はじめての つかいかた(下の節): 2ページ目から=まえ / 1ページ目=初回は後ろに下げる・せっていから開いたときは閉じる
  if(currentScreen() !== 'scr-home'){ showScreen('scr-home'); return; }
  minimizeApp();
}
function watchBack(){
  if(!isNativeApp()) return;
  const ap = nativePlugin('App', 'addListener');
  if(!ap) return;
  try{ ap.addListener('backButton', () => onBack()); }catch(_){}
}

/* ---- はじめての つかいかた(初回の案内・2026-09-30) ----
   ヒロさん「ひとつずつ・そよぎ みたいなタイプのアプリは、必ず最初に使い方の丁寧な説明を出してほしい。10代の情報室のように」。
   キットの templates/app.js openGuide と同じ動きを、このアプリの作りに合わせて入れた:
   ・初回起動で必ず出す(最後まで読むまで、開くたびに出る)。全画面(下のタブ・ヘッダーより上)。文言は i18n の guide.*
   ・1ページずつ「つぎ」「まえ」。閉じるのは最後のページの「はじめる」だけ(× は置かない)
   ・戻るボタン(Play版・onBack): 2ページ目から=まえのページ / 1ページ目=初回なら後ろに下げる(閉じない)、せっていから開いたときは閉じる
   ・読み終えたら moshimo.guide.v1 = true。せっていの「つかいかた」の「もういちど 見る」で開き直せる(隠れた入口は無い)
   ・1ページ目に ことば(ヘッダーの 🌐 と同じ12言語)。案内がヘッダーを覆うため。選ぶと案内も その言葉に変わる
   ・🆘 カードに書いてあれば、案内のどのページにも「🆘 これを みせる」を出す(みせるは案内の上に出る。とじると案内の同じページに戻る)。
     前からの利用者には更新のあと1回だけ案内が出るので、もしもの ときに 案内がカードを見せる じゃまを しないように
   ・BGM は今までどおり(最初のタップで始まる。起動しただけでは鳴らない) */
const LS_GUIDE = 'moshimo.guide.v1';
const RTL_CHARS = new RegExp('[' + String.fromCharCode(0x590) + '-' + String.fromCharCode(0x8FF) + ']');
let guideOv = null;
function guideDone(){ return loadJSON(LS_GUIDE) === true; }
function cardFilled(){
  const c = loadJSON(LS_CARD);
  return !!(c && c.fields && (FIELD_KEYS.some(k => c.fields[k]) || cardRows(c).length > 0));
}
function gEl(tag, cls, txt){
  const e = document.createElement(tag);
  if(cls) e.className = cls;
  if(txt != null) e.textContent = txt;
  return e;
}
function openGuide(first){
  if(guideOv) return;                          // すでに開いていれば開かない(二重に出さない)
  let bodies = T('guide.bodies');
  if(!Array.isArray(bodies) || !bodies.length) return;
  let i = 0;
  const ov = gEl('div', 'guide-ov');
  ov.setAttribute('role', 'dialog');
  ov.setAttribute('aria-modal', 'true');
  const box = gEl('div', 'guide-box');
  const top = gEl('div', 'guide-top');
  const ttl = gEl('p', 'guide-title');
  const step = gEl('p', 'guide-step');
  top.appendChild(ttl); top.appendChild(step);
  box.appendChild(top);
  let sos = null;
  if(cardFilled()){
    sos = gEl('button', 'guide-sos');
    sos.type = 'button';
    Tap.bind(sos, openShow);
    box.appendChild(sos);
  }
  let langRow = null, langLbl = null, langSel = null;
  const src = $('set-lang');
  if(src && src.options && src.options.length){
    langRow = gEl('div', 'guide-lang');
    langLbl = gEl('span', 'guide-lang-lbl');
    langSel = document.createElement('select');
    langSel.setAttribute('aria-label', 'Language 言語');
    for(let o = 0; o < src.options.length; o++){
      const op = document.createElement('option');
      op.value = src.options[o].value; op.textContent = src.options[o].textContent;
      langSel.appendChild(op);
    }
    langSel.addEventListener('change', () => {
      pref.lang = langSel.value; savePref();
      $('set-lang').value = pref.lang;
      applyI18n();                               // 案内も draw() で訳し直す
    });
    langRow.appendChild(langLbl); langRow.appendChild(langSel);
    box.appendChild(langRow);
  }
  const h = gEl('h2', 'guide-h');
  const p = gEl('p', 'guide-p');
  const dots = gEl('div', 'guide-dots');
  dots.setAttribute('aria-hidden', 'true');
  box.appendChild(h); box.appendChild(p); box.appendChild(dots);
  const row = gEl('div', 'guide-row');
  const prevB = gEl('button', 'guide-btn guide-prev');
  const nextB = gEl('button', 'guide-btn guide-next');
  prevB.type = 'button'; nextB.type = 'button';
  row.appendChild(prevB); row.appendChild(nextB);
  ov.appendChild(box); ov.appendChild(row);
  function draw(){
    const heads = T('guide.heads');
    bodies = T('guide.bodies');                  // ことばを変えたときも、いまのページのまま訳し直す
    const n = bodies.length;
    if(i > n - 1) i = n - 1;
    ov.setAttribute('aria-label', T('guide.title'));
    ttl.textContent = T('guide.title');
    step.textContent = String(T('guide.step')).replace('{n}', i + 1).replace('{m}', n);
    step.setAttribute('dir', RTL_CHARS.test(step.textContent) ? 'rtl' : 'ltr');   // 「1 / 6」は ar でも左から(「6 / 1」にしない)
    if(sos) sos.textContent = T('home.show');
    if(langRow){
      langRow.style.display = (i === 0) ? '' : 'none';
      langLbl.textContent = T('set.lang');
      langSel.value = pref.lang;
    }
    h.textContent = (Array.isArray(heads) && heads[i]) ? heads[i] : '';
    p.textContent = bodies[i];
    dots.textContent = '';
    for(let k = 0; k < n; k++) dots.appendChild(gEl('span', 'guide-dot' + (k === i ? ' on' : '')));
    prevB.textContent = T('guide.prev');
    prevB.style.visibility = (i === 0) ? 'hidden' : 'visible';   // 「つぎ」の位置を変えない
    nextB.textContent = (i === n - 1) ? T('guide.start') : T('guide.next');
    ov.scrollTop = 0;
  }
  function close(){
    if(ov.parentNode) ov.parentNode.removeChild(ov);
    guideOv = null;
    saveJSON(LS_GUIDE, true);
  }
  ov._draw = draw;
  ov._back = () => {
    if(i > 0){ i--; draw(); return; }
    if(first) minimizeApp(); else close();       // 初回は「はじめる」でしか閉じない(10代の情報室と同じ)
  };
  Tap.bind(prevB, () => { if(i > 0){ i--; draw(); } });
  Tap.bind(nextB, () => { if(i < bodies.length - 1){ i++; draw(); } else close(); });
  draw();
  guideOv = ov;
  document.body.appendChild(ov);
  try{ nextB.focus(); }catch(_){}
}

/* ---- 機種変更(バックアップ)・おうち介護記録の方式流用 ---- */
function exportBackup(){
  const data = { app:'moshimo_card', ver:1, card: loadJSON(LS_CARD), prefs: pref };
  const d = new Date();
  const fname = 'moshimo-backup-' + d.getFullYear() +
    String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0') + '.json';
  /* Play版(2026-09-30): 一時フォルダに書いて共有の画面へ。選べたら「かきだしました」・閉じたら何も出さない・書けなければ「ほぞんできませんでした」 */
  if(isNativeApp()){
    nativeSaveFile(fname, JSON.stringify(data), T('set.bkExport'), r => {
      if(r === 'ok'){ noteExported(); toast(T('set.exported')); }
      else if(r === 'fail') toast(T('edit.saveFail'));
    });
    return;
  }
  const blob = new Blob([JSON.stringify(data)], { type:'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = fname;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  noteExported();
  toast(T('set.exported'));
}
function importBackup(e){
  const f = e.target.files && e.target.files[0];
  if(!f) return;
  const r = new FileReader();
  r.onload = () => {
    try{
      const d = JSON.parse(r.result);
      if(d.app !== 'moshimo_card') throw new Error('different app');
      /* 保存できなかったら(容量いっぱい等)「よみこみました」を出さない(2026-10-30) */
      if(d.card && d.card.fields && !saveJSON(LS_CARD, d.card)) throw new Error('save failed');
      const hidePeek = !pref.peek;   // ホームの下見を「かくす」にしている人は、控え(前の版の控えには この設定が無い)を読んだあとも かくしたまま
      pref = sanitizePref(d.prefs);
      if(hidePeek) pref.peek = false;
      savePref();
      applyAll();
      toast(T('set.imported'));
    }catch(err){ toast(T('set.importFail')); }
  };
  r.readAsText(f);
  e.target.value = '';
}

/* ---- トースト ---- */
let toastTimer = 0;
function toast(msg){
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ---- 初期化 ---- */
function init(){
  Tap.bind($('tab-card'), () => showScreen('scr-home'));
  Tap.bind($('tab-edit'), () => showScreen('scr-edit'));
  Tap.bind($('tab-set'),  () => showScreen('scr-set'));

  Tap.bind($('btn-show'), openShow);
  Tap.bind($('show-close'), closeShow);
  Tap.bind($('show-rot'), () => $('scr-show').classList.toggle('landscape'));
  Tap.bind($('show-sound'), toggleShowSound);
  Tap.bind($('btn-save'), saveCard);

  /* 自動保存: 各こうもくは入力した瞬間に保存される(「ほぞんする」の押し忘れで消えない) */
  FIELD_KEYS.forEach(k => {
    $('fld-' + k).addEventListener('input', autoSaveCard);
  });
  $('fld-contact').addEventListener('input', () => {
    renderMemoPreview();
    if(!rowsOwned){ editRows = rowsFromMemo($('fld-contact').value); renderContactRows(); }
  });
  Tap.bind($('btn-add-person'), () => { if(!editRows) editRows = []; editRows.push({ name:'', tel:'' }); rowsOwned = true; renderContactRows(); });
  Tap.bind($('btn-peek'), () => { pref.peek = !pref.peek; savePref(); applyI18n(); });

  Tap.bind($('btn-fs'), () => {
    pref.fs = (pref.fs + 1) % 3;
    document.body.className = 'fs' + pref.fs;
    savePref(); applyI18n();
  });
  Tap.bind($('btn-theme'), () => {
    pref.theme = next(THEMES, pref.theme);
    applyTheme(); savePref(); applyI18n();
  });
  Tap.bind($('btn-bgm'), () => {
    pref.bgm = next(BGMS, pref.bgm);
    applySoundPrefs(); savePref(); applyI18n();
  });
  Tap.bind($('btn-sound'), () => {
    pref.sound = !pref.sound;
    Sound.setEnabled(pref.sound);
    savePref(); applyI18n();
  });
  Tap.bind($('btn-fx'), () => {
    pref.fx = next(FXS, pref.fx);
    savePref(); applyI18n();
  });
  Tap.bind($('btn-alert'), () => {
    pref.alert = next(ALERTS, pref.alert);
    savePref(); applyI18n();
  });
  Tap.bind($('btn-order'), () => {
    pref.order = next(ORDERS, pref.order);   // ふつう ⇄ だいじな ものを うえに
    savePref(); applyI18n();
  });
  Tap.bind($('s119-btn'), open119);
  Tap.bind($('s119-cancel'), close119);
  Tap.bind($('bk-remind-close'), dismissBkRemind);
  if(canPrint()){
    $('print-row').classList.remove('hidden');
    Tap.bind($('btn-print'), printCard);
  }
  Tap.bind($('btn-vol'), () => {
    pref.vol = (pref.vol + 1) % VOL_LEVELS;   // ちいさい→ふつう→おおきい→爆音(災害用)
    savePref(); applyI18n();
  });

  $('set-lang').addEventListener('change', () => {
    pref.lang = $('set-lang').value;
    savePref(); applyI18n();
  });

  Tap.bind($('bk-export'), exportBackup);
  Tap.bind($('bk-import'), askImport);
  $('bk-file').addEventListener('change', importBackup);
  if($('btn-guide')) Tap.bind($('btn-guide'), () => openGuide(false));   // はじめての つかいかた を もう一度

  /* タブ切替等でwakeLockが切れたら、みせる表示中に戻ったとき取り直す */
  if(document.addEventListener){
    document.addEventListener('visibilitychange', () => {
      if(showing && !wakeLock && document.visibilityState === 'visible') acquireWake();
    });
  }

  noteCardWritten();                    // 前から中身のあるカードは、この更新のあとから日数を数える
  applyAll();
  showScreen('scr-home');
  if(!guideDone()) openGuide(true);     // はじめての つかいかた(読み終えるまで毎回・2026-09-30)

  watchBack();                          // Android の戻るボタン(Play版だけ)
  applyBarSpace();
  watchBarSpace();
  /* 保険: ResizeObserver 非対応や、フォント読み込み後・画面回転後のズレを拾う */
  if(typeof window !== 'undefined' && window.addEventListener){
    window.addEventListener('load', applyBarSpace);
    window.addEventListener('resize', applyBarSpace);
    window.addEventListener('orientationchange', applyBarSpace);
  }

  if(typeof navigator !== 'undefined' && 'serviceWorker' in navigator &&
     /^https?:/.test(location.protocol)){
    try{ navigator.serviceWorker.register('sw.js'); }catch(_){}
  }
}

init();

})();
