'use strict';
/* もしもカード・そよぎ 本体(SPEC_V1・v0.2)
   ・端末内だけに保存(localStorage)・完全オフライン・匿名・広告なし
   ・「もしもの時は、これを見せてください。」= かきこみ→みせる の2動作が核
   ・click禁止: 操作は全て Tap.bind(tap.js)。select/file input だけはネイティブイベント
   ・カードは1枚(2026-07-23ヒロさん監修)。項目10・バックアップ・みせる演出はSPEC_V1参照 */
(function(){

const VER = '1.17';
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
  const n = card ? FIELD_KEYS.filter(k => card.fields[k]).length : 0;
  $('home-preview').textContent = n
    ? T('home.filled').replace('{n}', String(n))
    : T('home.empty');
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
}
function collectCard(){
  const fields = {};
  FIELD_KEYS.forEach(k => { fields[k] = ($('fld-' + k).value || '').trim(); });
  return fields;
}
function persistCard(){
  const ok = saveJSON(LS_CARD, { v:1, fields: collectCard(), updated: Date.now() });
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
function extractPhones(text){
  var s = String(text == null ? '' : text);
  try{ s = s.normalize('NFKC'); }catch(_){}
  s = s.replace(/[\u30fc\u2010-\u2015\u2212]/g, '-').replace(/(\+\d{1,3}[\s\-]*)\(0\)/g, '$1');
  var out = [];
  s.split(/[\r\n\u2028\u2029]+/).forEach(function(raw){
    var line = cutNotes(raw), re = /\+?\(?\d[\d\-().\s]*/g, m;
    while((m = re.exec(line))){
      var ctx = line.slice(Math.max(0, m.index - 12), m.index);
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
          var cap = acc.plus ? ccCap(next) : ((next.length >= 3 && next.charAt(0) === '0' && !/^0[5789]0/.test(next)) ? 10 : 11);
          // 0以外で始まる並びのあとに 0 で始まる塊が来たら別の番号(日付や郵便番号のあとの電話番号を巻き込まない)
          var fresh = !acc.plus && acc.d.charAt(0) !== '0' && g.length >= 2 && g.charAt(0) === '0';
          // もう番号として足りている所に、かっこ書きや 1〜2桁の数字が続いたら書きそえ
          var note = (acc.plus && acc.d.length >= 8 && seps[i].indexOf('(') >= 0) ||
                     (!acc.plus && acc.d.charAt(0) !== '0' && acc.d.length >= 10 && g.length <= 2);
          if(next.length <= cap && !fresh && !note){ acc.d = next; acc.g.push(g); return; }
          nums.push(acc);
        }
        acc = { d: g, g: [g], plus: plus && i === 0 && !drop };
      });
      if(acc) nums.push(acc);
      nums.forEach(function(n){
        if(n.plus && /^810\d/.test(n.d)){ n.d = '81' + n.d.slice(3); if(n.g.length === 1) n.g = [n.d]; }
        var len = n.d.length;
        if(n.plus ? (len < 8 || len > ccCap(n.d) || (n.d.indexOf('81') === 0 && len !== ccCap(n.d))) : (len < 10 || len > 11 || /^00/.test(n.d))) return;
        var tel = (n.plus ? '+' : '') + n.d;
        if(!out.some(function(o){ return o.tel === tel; })) out.push({ tel: tel, label: (n.plus ? '+' : '') + n.g.join('-') });
      });
    }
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
    const v = card.fields[k];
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
  const hasAny = card && card.fields && FIELD_KEYS.some(k => card.fields[k]);
  if(!hasAny){
    const d = document.createElement('div');
    d.className = 'show-empty';
    d.textContent = T('show.empty');
    list.appendChild(d);
    return;
  }
  orderedKeys().forEach(k => {
    const v = card.fields[k];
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
      extractPhones(v).forEach(p => {       // 見つかった番号ごとに最大3つ(どの番号か分かるよう番号を添える)
        const a = document.createElement('a');
        a.className = 'call-btn has-num';
        a.href = 'tel:' + p.tel;
        const lab = document.createElement('span');
        lab.className = 'call-lab';
        lab.textContent = T('show.call');
        a.appendChild(lab);
        const num = document.createElement('span');
        num.className = 'call-num';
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
  return !!(c && c.fields && FIELD_KEYS.some(k => c.fields[k]));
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
      pref = sanitizePref(d.prefs);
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
  Tap.bind($('bk-import'), () => $('bk-file').click());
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
