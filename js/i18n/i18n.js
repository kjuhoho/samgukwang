/* 다국어(한국어·일본어·영어). 원문(한국어)을 키로 하는 사전을 쓰며, 사전에 없는 문장은 한국어 그대로 보인다.
   ① 데이터(명령·사건·장소·인물·시나리오)는 시작할 때 한 번에 번역해 바꿔 둔다.
   ② 화면에 나타나는 글(DOM)·알림창은 실시간으로 번역한다. 숫자는 {n} 으로 바꿔 같은 문장틀로 찾는다.
   ③ 언어를 바꾸면 자동 저장 후 다시 불러와 이어서 한다. */
(function () {
  var KEY = 'samgukwang.lang', KO = /[가-힣]/;
  var LANGS = [['ko', '한국어'], ['ja', '日本語'], ['en', 'English']];
  var I = SG.i18n = SG.i18n || { dict: {} };
  I.langs = LANGS; I.dict.en = I.dict.en || {}; I.dict.ja = I.dict.ja || {};
  I.detect = function () {
    var v = null; try { v = localStorage.getItem(KEY); } catch (e) { }
    if (v === 'ko' || v === 'ja' || v === 'en') return v;
    var n = (navigator.language || 'ko').toLowerCase(); return n.indexOf('ko') === 0 ? 'ko' : n.indexOf('ja') === 0 ? 'ja' : 'en';
  };
  I.lang = I.detect();
  I.add = function (lang, obj) {
    var d = I.dict[lang] = I.dict[lang] || {}; for (var k in obj) d[k] = obj[k];
    if (lang === 'ja') {   // 문장 단위로 쪼개져 들어오는 글에도 맞도록, 앞뒤 공백이 낀 키는 공백을 뗀 짝도 등록(이미 있으면 그대로 둠)
      for (var k2 in obj) { var tk = k2.trim(), tv = obj[k2]; if (tk && tk !== k2 && typeof tv === 'string' && d[tk] == null) d[tk] = tv.trim(); }
      FRI = null; FRC = {};
    }
  };

  /* ── 번역 조회: 정확히 일치 → 숫자 틀 일치 ── */
  var NUM = /\d[\d,]*(?:\.\d+)?/g;
  function fill(tr, nums) {
    var i = 0, r = tr.replace(/\{(n|\d+)\}/g, function (m, k) { var v = k === 'n' ? nums[i++] : nums[+k - 1]; return v == null ? '' : v; });
    return I.lang === 'ja' ? r.replace(/(\d+\.\d+)千/g, function (m, a) { return String(Math.round(parseFloat(a) * 1000)); }) : r;   // 일본어: 7.1千 → 7100
  }
  I.t = function (s) {
    if (I.lang === 'ko' || typeof s !== 'string' || !KO.test(s)) return s;
    var d = I.dict[I.lang]; if (!d) return s;
    var r = d[s]; if (r != null) return r;
    var nums = [], t = s.replace(NUM, function (m) { nums.push(m); return '{n}'; });
    if (nums.length) { r = d[t]; if (r != null) return fill(r, nums); }
    // HTML 조각: 태그는 그대로 두고 글 부분만 번역
    if (s.indexOf('<') >= 0 && /<\/?[a-z][^>]*>/i.test(s)) {
      var hp = s.split(/(<[^>]*>)/), hc = false;
      var ho = hp.map(function (x) { if (!x || x.charAt(0) === '<' || !KO.test(x)) return x; var y = I.t(x); if (y !== x) hc = true; return y; });
      return hc ? ho.join('') : s;
    }
    var core = s.trim(); if (core !== s && core) { var c2 = I.t(core); if (c2 !== core) return s.replace(core, c2); }
    var ja = I.lang === 'ja', best = null;   // 일본어: 한글이 가장 적게 남은 결과를 고른다(영어는 예전 그대로)
    function take(x) { if (best == null || left(x) < left(best)) best = x; }
    var rs = I.rules[I.lang] || [];
    for (var i = 0; i < rs.length; i++) { var m = s.match(rs[i][0]); if (m) { var o = rs[i][1](m); if (o != null) { if (!ja || !KO.test(o)) return o; take(o); } } }   // 일본어: 규칙 결과에 한글이 남으면 다른 방법도 써 본다
    // 여러 문장이 붙은 글은 문장별로 번역
    if (s.length > 20 && /[.!?]\s/.test(s)) {
      var sn = s.split(/(?<=[.!?])\s+/);
      if (sn.length > 1) {
        var sc = false, so = sn.map(function (x) { var y = I.t(x); if (y !== x) sc = true; return y; });
        if (sc) { var j1 = so.join(ja ? '' : ' '); if (!ja || !KO.test(j1)) return j1; take(j1); }
      }
    }
    // 「A · B · C」「A — B」 처럼 이어 붙인 문장은 조각별로 번역
    var seps = [' · ', ' — ', ' / '];
    for (var j = 0; j < seps.length; j++) {
      if (s.indexOf(seps[j]) > 0) {
        var parts = s.split(seps[j]), ch = false, out = parts.map(function (x) { var y = I.t(x); if (y !== x) ch = true; return y; });
        if (ch) { var j2 = out.join(seps[j]); if (!ja || !KO.test(j2)) return j2; take(j2); }
      }
    }
    // 일본어: 앞에 기호·이모지(「⚓ 」「— 」)만 붙은 글은 기호를 떼고 나머지를 번역한다(숫자 자리 {n} 문장 사전을 쓰기 위해)
    if (ja) {
      var pm = s.match(/^([^0-9A-Za-z가-힣぀-ヿ一-鿿]+)([가-힣][\s\S]*)$/);
      if (pm) { var pr = I.t(pm[2]); if (pr !== pm[2]) { if (!KO.test(pr)) return pm[1] + pr; take(pm[1] + pr); } }
    }
    // 일본어: 한국어와 어순이 같으므로, 사전에 있는 조각을 이어 붙여 글 전체를 만든다
    if (ja) { var jn = joined(s); if (jn != null) return jn; }
    return best != null ? best : s;
  };
  function left(x) { var m = x.match(/[가-힣]/g); return m ? m.length : 0; }

  /* ── 영어 보정: 이름만 한글로 남은 섞인 글("고구려 is well manned.", "… / 수 군 3,200 …")의 한글 낱말을 사전으로 바로잡는다.
     엔진은 나라 이름을 한국어로 가져와 영어 문장에 끼우는 곳이 많다. 영어 낱말이 들어 있는 글에만 쓰므로 통째로 한국어인 글은 건드리지 않는다.
     한 글자 이름(당·수·왜·양)은 이름으로 확실할 때만(「수 군」이거나 낱말 하나일 때) 바꾼다. ── */
  var ENP = { '의': '’s', '은': '', '는': '', '이': '', '가': '', '을': '', '를': '', '과': '', '와': '', '로': '', '으로': '', '도': '', '만': '', '에': '', '에서': '', '에게': '' }, EN1 = '당수왜양';
  function enWord(w) { var x = I.t(w); return typeof x === 'string' && x !== w && !KO.test(x) ? x : null; }
  function repairEn(s) {
    if (!/[A-Za-z]{3}/.test(s)) return null;
    var ch = false;
    var s2 = s.replace(/([가-힣]+) 군(?![가-힣])/g, function (m, w) {   // 「수 군」「당 군」 → Sui army
      if (w.length === 1 && EN1.indexOf(w) < 0) return m;
      var t = enWord(w); if (t == null) return m; ch = true; return t + ' army';
    });
    var out = s2.replace(/[가-힣]+(?:\((?:멸망|부흥)\))?/g, function (m, off) {
      var w = m, sfx = '', q = m.indexOf('('); if (q > 0) { sfx = m.slice(q) === '(멸망)' ? ' (fallen)' : ' (restored)'; w = m.slice(0, q); }
      var tr = null, rest = '';
      if (w.length === 1) { if (EN1.indexOf(w) >= 0 && !/\d/.test(off > 0 ? s2.charAt(off - 1) : '') && (sfx || /^\s*(?:[A-Za-z]|[\u2212-]\d)/.test(s2.slice(off + m.length)) || (/^\s*$/.test(s2.slice(off + m.length)) && /[\u2192\u00B7\/]\s*$/.test(s2.slice(0, off))))) tr = enWord(w); }   // 「할 수 없습니다」의 「수」처럼 문법 낱말을 이름으로 오해하지 않도록, 뒤에 영어 낱말이 이어질 때만
      else {
        tr = enWord(w);
        for (var p = w.length - 1; p >= 1 && tr == null; p--) {       // 이름 + 조사(「고구려의」「신라는」)
          var post = w.slice(p); if (!Object.prototype.hasOwnProperty.call(ENP, post)) continue;
          if (p === 1 && EN1.indexOf(w.charAt(0)) < 0) continue;
          var t2 = enWord(w.slice(0, p)); if (t2 != null) { tr = t2; rest = ENP[post]; }
        }
      }
      if (tr == null) return m; ch = true; return tr + rest + sfx;
    });
    return ch ? out : null;
  }
  var tBase = I.t;
  I.t = function (s) {
    var r = tBase(s);
    if (I.lang === 'en' && typeof r === 'string' && KO.test(r)) { var x = repairEn(r); if (x != null) return x; }
    return r;
  };

  /* ── 조각 잇기(일본어): 엔진은 「이름 + 조사 + 문장 조각」을 이어 붙여 글을 만든다. 한국어 조각을 긴 것부터 찾아 일본어 조각으로 바꾸고,
     이미 일본어인 부분·숫자·기호는 그대로 둔다. 한글이 하나라도 못 바뀌면 쓰지 않는다(엉터리 번역을 막기 위해). ── */
  I.frags = { ja: {} };
  I.addFrag = function (lang, obj) { var f = I.frags[lang] = I.frags[lang] || {}; for (var k in obj) f[k] = obj[k]; FRI = null; FRC = {}; };
  var FRI = null, FR = null, FRC = {};
  function frIndex() {
    if (FRI) return FRI;
    FRI = {}; FR = {}; FRC = {};
    function put(k, v, one) {
      if (typeof v !== 'string' || !KO.test(k) || KO.test(v) || k.indexOf('{') >= 0 || v.indexOf('{') >= 0 || (!one && k.length < 2)) return;
      if (!Object.prototype.hasOwnProperty.call(FR, k)) { var c = k.charAt(0); (FRI[c] = FRI[c] || []).push(k); }
      FR[k] = v;
    }
    var d = I.dict.ja || {}, f = (I.frags && I.frags.ja) || {};
    Object.keys(d).forEach(function (k) { put(k, d[k], false); });
    Object.keys(f).forEach(function (k) { put(k, f[k], true); });     // 조각표(frags)는 한 글자(조사 등)도 허용
    for (var c in FRI) FRI[c].sort(function (a, b) { return b.length - a.length; });
    return FRI;
  }
  var JCH = '぀-ヿ一-鿿ｦ-ﾟ！-～、。「」『』（）';
  var SQ = new RegExp('([' + JCH + '])[ \\t]+(?=[' + JCH + '])', 'g');
  // 한 글자 나라 이름(당·왜·수·양)은 낱말의 일부가 아닐 때만 이름으로 읽는다:
  //  앞(공백 건너뛴 글자)이 한글·일본어 글자·숫자·영문이 아니어야 하고, 뒤는 한글이 아니거나 조사(+그 뒤가 한글이 아님)여야 한다.
  var NAME1 = '당왜수양', PART = /^(?:이\(가\)|은\(는\)|을\(를\)|과\(와\)|으로|과의|와의|[의은는이가을를과와도로만])/, NOPRE = /[가-힣぀-ヿ一-鿿0-9A-Za-z%]/;
  var ISO = { '봄': '春' }, CNT = { '곳': 'か所', '명': '人', '개': '個', '척': '隻', '회': '回', '번': '回', '일': '日', '년': '年', '월': '月', '천': '千', '만': '万', '세': '歳', '배': '倍', '점': '点', '대': '代' };
  function nameAt(s, i) {
    var c = s.charAt(i), d = I.dict.ja || {}, v = NAME1.indexOf(c) >= 0 ? d[c] : ISO[c];
    if (typeof v !== 'string' || KO.test(v)) return null;
    var p = i - 1; while (p >= 0 && /\s/.test(s.charAt(p))) p--;
    if (p >= 0 && NOPRE.test(s.charAt(p)) && !(s.charAt(p) === '년' && /\d/.test(s.charAt(p - 1)))) return null;   // 「644년 당 사신」처럼 연도 뒤의 이름은 허용
    var j = i + 1, nx = s.charAt(j);
    if (nx && KO.test(nx)) { var m = PART.exec(s.substr(j, 4)); if (!m) return null; nx = s.charAt(j + m[0].length); if (nx && KO.test(nx)) return null; }
    return v;
  }
  function joined(s) {
    if (Object.prototype.hasOwnProperty.call(FRC, s)) return FRC[s];
    var idx = frIndex(), out = '', i = 0, n = s.length, ok = true;
    while (i < n) {
      var cand = idx[s.charAt(i)], hit = null;
      if (cand) for (var k = 0; k < cand.length; k++) { if (s.substr(i, cand[k].length) === cand[k]) { hit = cand[k]; break; } }
      if (hit && hit.length === 1 && i > 0 && CNT[hit] && /\d/.test(s.charAt(i - 1))) hit = null;   // 숫자 바로 뒤의 한 글자 조각은 단위로 읽는다(아래)
      if (hit) { out += FR[hit]; i += hit.length; continue; }
      var nv = nameAt(s, i); if (nv) { out += nv; i++; continue; }
      if (i > 0 && CNT[s.charAt(i)] && /\d/.test(s.charAt(i - 1))) { out += CNT[s.charAt(i)]; i++; continue; }   // 「10곳」「3명」처럼 숫자 바로 뒤의 단위
      if (KO.test(s.charAt(i))) { ok = false; break; }
      out += s.charAt(i); i++;
    }
    var r = null;
    if (ok) {
      r = out.replace(SQ, function (m, a, off, str) { return (/[年月]/.test(a) && /\d/.test(str.charAt(off - 1))) ? m : a; }).replace(/(\d+\.\d+)千/g, function (m, a) { return String(Math.round(parseFloat(a) * 1000)); });   // 3.6千 → 3600
      r = r.replace(/([぀-ヿ一-鿿])\.(?=\s|$)/g, '$1。').replace(/([぀-ヿ一-鿿]),(?=\s|$)/g, '$1、');   // 일본어 글자 뒤의 . , 는 。 、
      if (r === s) r = null;
    }
    FRC[s] = r; return r;
  }
  I.rules = { en: [], ja: [] };
  // 규칙: 정규식 + 템플릿($1..$9 는 그 자리의 글을 다시 번역해서 끼움)
  I.rule = function (lang, re, tpl) { I.rules[lang].push([re, function (m) { return tpl.replace(/\$(\d)/g, function (x, k) { return m[+k] == null ? '' : I.t(m[+k]); }); }]); };

  /* ── ① 데이터 번역 (표시용 키만) ── */
  var SHOW = { name: 1, desc: 1, title: 1, text: 1, label: 1, hint: 1, result: 1, lines: 1, era: 1, sub: 1, note: 1, src: 1, bio: 1, modern: 1, organization: 1, real: 1, mine: 1, traits: 1, hegemon: 1, steady: 1, prosper: 1, intro: 1, body: 1, role: 1, basis: 1 };
  function conv(v) { return typeof v === 'string' ? I.t(v) : Array.isArray(v) ? v.map(conv) : v; }
  function walk(o, seen) {
    if (!o || typeof o !== 'object' || seen.indexOf(o) >= 0) return; seen.push(o);
    if (Array.isArray(o)) { for (var i = 0; i < o.length; i++) { if (o[i] && typeof o[i] === 'object') walk(o[i], seen); } return; }
    for (var k in o) { var v = o[k]; if (SHOW[k] && (typeof v === 'string' || Array.isArray(v))) o[k] = conv(v); else if (v && typeof v === 'object') walk(v, seen); }
  }
  // 줄여 쓰는 이름(사비성→사비, 한성(위례성)→한성)도 같이 번역되게 파생
  I.derive = function () {
    var d = I.dict[I.lang]; if (!d) return;
    Object.keys(d).forEach(function (k) {
      if (!/^[가-힣]/.test(k) || k.length > 14 || /[ ·—]/.test(k)) return;
      var v = d[k], base = k.replace(/\(.*\)$/, ''), tv = v.replace(/\s*[\(（].*[\)）]$/, '').replace(/ (Fortress|Pass|Seong)$/, '').replace(/성$/, '');
      var cand = [base]; if (/성$/.test(base) && base.length > 2) cand.push(base.slice(0, -1));
      cand.forEach(function (c) { if (c && d[c] == null && c.length >= 2) d[c] = tv; });
    });
  };
  // 시나리오 글: 추출 순서(번역 파일의 배열 순서)대로 한국어 원문과 짝지어 사전에 넣는다
  I.sc = { en: {}, ja: {} };
  I.scAdd = function (lang, id, arr) { I.sc[lang][id] = (I.sc[lang][id] || []).concat(arr); };
  I.scStrings = function (id, seen) {
    var out = [], set = {}; seen = seen || [];
    function add(s) { if (typeof s === 'string' && KO.test(s) && !set.hasOwnProperty(s)) { set[s] = 1; out.push(s); } }
    function w(o) {
      if (!o || typeof o !== 'object' || seen.indexOf(o) >= 0) return; seen.push(o);
      if (Array.isArray(o)) { o.forEach(function (x) { if (typeof x === 'string') add(x); else w(x); }); return; }
      for (var k in o) { var v = o[k]; if (SHOW[k] && typeof v === 'string') add(v); else if (SHOW[k] && Array.isArray(v)) v.forEach(function (x) { if (typeof x === 'string') add(x); else w(x); }); else if (v && typeof v === 'object') w(v); }
    }
    w(SG.scenarios[id]); return out;
  };
  I.applySc = function () {
    var tr = I.sc[I.lang] || {}, d = I.dict[I.lang]; if (!d) return;
    // 모든 시나리오는 같은 seen 을 공유하므로 추출은 한 번에 순서대로
    var seen = [];
    Object.keys(SG.scenarios).forEach(function (id) {
      var ko = I.scStrings(id, seen), arr = tr[id]; if (!arr) return;
      if (ko.length !== arr.length) { if (window.console) console.warn('i18n sc mismatch', id, ko.length, arr.length); return; }
      ko.forEach(function (s, i) { if (arr[i]) d[s] = arr[i]; });
    });
  };
  I.localizeData = function () {
    if (I.lang === 'ko') return; I.derive(); I.applySc();
    walk(SG.data, []); walk(SG.scenarios, []);
    if (SG.sideName) for (var k in SG.sideName) SG.sideName[k] = I.t(SG.sideName[k]);
  };

  /* ── 나라 이름 치환({rival} 등)과 사건·페이지 문구 ── */
  var P = SG.Sandbox && SG.Sandbox.prototype;
  if (P) {
    var _L = P.L;
    P.L = function (t) {
      if (I.lang === 'ko') return _L.call(this, t);
      if (t == null) return t;
      var n = this.names, tr = I.t(String(t));
      var nm = function (k) { return String(n[k] || '').replace('(멸망)', '').trim(); };
      var map = { rival: I.t(nm('silla')), ally: I.t(nm('goguryeo')), great: I.t(nm('tang')), far: I.t(nm('wa')), cap: I.t(this.cfg.cap || '도성'), me: I.t(this.cfg.country || '우리') };
      return tr.replace(/\{(rival|ally|great|far|cap|me)\}(으로|은|는|이|가|을|를|과|와|로)?/g, function (m, k) { return map[k]; });
    };
  }
  var G = SG.Game && SG.Game.prototype;
  if (G) {
    var _page = G.page, _choices = G.choices;
    G.page = function (p) {
      if (I.lang !== 'ko' && p) { p = Object.assign({}, p); p.era = I.t(p.era); p.title = I.t(p.title); p.note = I.t(p.note); p.src = I.t(p.src); if (p.body) p.body = p.body.map(I.t); }
      return _page.call(this, p);
    };
    G.choices = function (list) {
      if (I.lang !== 'ko' && list) list = list.map(function (x) { if (!x || !x.c) return x; var c = Object.assign({}, x.c); c.label = I.t(c.label); c.hint = I.t(c.hint); return Object.assign({}, x, { c: c }); });
      return _choices.call(this, list);
    };
  }

  /* ── 일본어 한자: 옛 한자(구자체)·한국식 글자를 일본에서 쓰는 글자(신자체)로 바꿔 보여 준다.
     자료(지명·인물의 한자)는 그대로 두고 화면에 쓰는 글만 바꾼다. 두 글자씩 [옛 글자][일본 글자]. ── */
  var PAIRS = '國国濟済德徳黃黄黑黒關関戰戦會会學学體体寶宝藏蔵萬万實実單単辭辞圖図驛駅鐵鉄樂楽澤沢邊辺齋斎廣広禮礼寫写榮栄禪禅豐豊勸勧觀観歡歓權権聲声擧挙舉挙舊旧證証譯訳據拠觸触獨独斷断兩両滿満廳庁燈灯當当盡尽發発傳伝轉転鑛鉱假仮價価佛仏拂払氣気樣様瀨瀬隱隠驅駆區区歐欧應応圍囲爲為衞衛默黙卽即旣既槪概溪渓經経徑径輕軽鷄鶏雞鶏縣県儉倹劍剣檢検險険顯顕驗験嚴厳效効恆恒號号濕湿絲糸參参慘惨蠶蚕贊賛殘残齒歯兒児舍舎壽寿收収從従澁渋獸獣縱縦肅粛處処敍叙奬奨將将燒焼稱称乘乗剩剰壤壌孃嬢條条淨浄疊畳穰穣讓譲釀醸寢寝愼慎晉晋眞真粹粋醉酔隨随髓髄數数樞枢靜静齊斉攝摂竊窃專専淺浅潛潜纖繊踐践錢銭雙双壯壮搜捜插挿爭争總総聰聡莊荘裝装騷騒增増臟臓屬属續続墮堕對対帶帯滯滞臺台瀧滝擇択擔担膽胆團団彈弾癡痴遲遅晝昼蟲虫鑄鋳徵徴聽聴敕勅鎭鎮遞逓點点黨党盜盗鬪闘鬭闘讀読屆届繩縄貳弐惱悩腦脳廢廃拜拝賣売麥麦髮髪拔抜蠻蛮祕秘濱浜甁瓶竝並變変辨弁瓣弁辯弁舖舗步歩沒没藥薬豫予餘余與与譽誉搖揺謠謡來来賴頼亂乱覽覧獵猟綠緑壘塁勵励隸隷靈霊齡齢戀恋爐炉勞労樓楼祿禄灣湾亞亜惡悪壓圧醫医壹壱飮飲營営圓円緣縁艷艶鹽塩奧奥櫻桜橫横溫温穩穏畫画壞壊懷懐繪絵擴拡殼殻覺覚嶽岳卷巻寬寛罐缶陷陥巖巌顏顔歸帰龜亀僞偽戲戯犧犠虛虚峽峡挾挟狹狭曉暁勳勲薰薫惠恵揭掲攜携繼継螢蛍藝芸擊撃缺欠圈圏獻献碎砕劑剤雜雑棧桟內内吳呉產産郞郎靑青霸覇彌弥萊莱淸清敎教尙尚錄録鍊錬戶戸淚涙歲歳歷歴曆暦硏研稻稲穗穂緖緒羣群脫脱說説悅悦稅税銳鋭閱閲鄕郷鄉郷釋釈栢柏曺曹秊年狀状每毎晚晩絕絶繫繋遙遥冰氷娛娯屛屏戾戻姸妍裵裴舘館鄰隣閒間顚顛飜翻繡繍兔兎册冊渴渇眾衆瑯琅瑤瑶巢巣';
  var SHIN = {}, SHIN_RE, COMPAT = /[豈-﫿]/;
  (function () { var from = ''; for (var i = 0; i < PAIRS.length; i += 2) { SHIN[PAIRS.charAt(i)] = PAIRS.charAt(i + 1); from += PAIRS.charAt(i); } SHIN_RE = new RegExp('[' + from + ']', 'g'); })();
  I.shin = function (s) {
    if (I.lang !== 'ja' || typeof s !== 'string') return s;
    if (COMPAT.test(s) && s.normalize) s = s.normalize('NFC');   // 한글 입력기가 만드는 호환용 한자 → 보통 한자
    return s.replace(SHIN_RE, function (c) { return SHIN[c]; });
  };
  var show = function (s) { return I.shin(KO.test(s) ? I.t(s) : s); };

  /* ── ② 화면 번역 ── */
  function trText(n) { var s = n.nodeValue; if (!s) return; var r = show(s); if (r !== s) n.nodeValue = r; }
  var ATTR = ['title', 'placeholder', 'aria-label', 'alt'];
  function trEl(el) {
    if (el.nodeType !== 1) return; var tag = el.tagName; if (tag === 'SCRIPT' || tag === 'STYLE') return;
    ATTR.forEach(function (a) { var v = el.getAttribute && el.getAttribute(a); if (v) { var r = show(v); if (r !== v) el.setAttribute(a, r); } });
  }
  function sweep(root) {
    if (!root) return;
    if (root.nodeType === 3) return trText(root);
    if (root.nodeType !== 1) return;
    trEl(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ALL, null), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) trText(n); else trEl(n); }
  }
  I.sweep = sweep;
  function start() {
    if (I.lang === 'ko') return;
    sweep(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'characterData') trText(m.target);
        else if (m.type === 'attributes') trEl(m.target);
        else m.addedNodes.forEach(sweep);
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTR });
    ['alert', 'confirm', 'prompt'].forEach(function (f) { var o = window[f]; window[f] = function (m) { arguments[0] = I.shin(I.t(String(m))); return o.apply(window, arguments); }; });
    document.documentElement.lang = I.lang; document.title = I.shin(I.t(document.title));
  }

  /* ── ③ 언어 선택 ── */
  I.set = function (lang) {
    try { localStorage.setItem(KEY, lang); if (SG.game && SG.game.sb && document.querySelector('#title').style.display === 'none') localStorage.setItem('samgukwang.resume', '1'); } catch (e) { }
    location.reload();
  };
  function selector() {
    var s = document.createElement('select'); s.className = 'langsel'; s.title = 'Language / 言語 / 언어';
    LANGS.forEach(function (l) { var o = document.createElement('option'); o.value = l[0]; o.textContent = l[1]; if (l[0] === I.lang) o.selected = true; s.appendChild(o); });
    s.onchange = function () { I.set(s.value); }; return s;
  }
  // 타이틀 화면용: 한국어 | 日本語 | English 를 한눈에 보이는 세 칸 버튼으로(누르면 바로 바뀜)
  function langSeg() {
    var d = document.createElement('div'); d.className = 'langseg'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = l[1]; b.lang = l[0]; b.setAttribute('translate', 'no');
      var on = l[0] === I.lang; if (on) b.className = 'on'; b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.onclick = function () { if (l[0] !== I.lang) I.set(l[0]); };
      d.appendChild(b);
    });
    return d;
  }
  window.addEventListener('DOMContentLoaded', function () {
    I.localizeData();
    var hud = document.getElementById('hud');
    if (hud) hud.appendChild(selector());
    var t = document.querySelector('#title > div');
    if (t) { var w = t.querySelector('.lang-top'); if (!w) { w = document.createElement('div'); w.className = 'lang-top'; t.insertBefore(w, t.firstChild); } w.appendChild(langSeg()); }
    start();
    try { if (localStorage.getItem('samgukwang.resume')) { localStorage.removeItem('samgukwang.resume'); setTimeout(function () { if (SG.save && SG.save.read()) SG.save.load(); }, 300); } } catch (e) { }
  });
})();
