/* events6.js·events7.js 가 모아 둔 번역(SG.data.tr6)을 사전에 등록 */
(function () { var I = SG.i18n, T = SG.data && SG.data.tr6; if (!I || !T) return; ['en', 'ja'].forEach(function (l) { if (T[l]) I.add(l, T[l]); }); })();

/* English — 앞머리 그림 문자(⚔ ⚓ 📜 …)나 쉼표 기호(· — •)가 붙은 글: 기호를 떼고 나머지만 번역한다. 나머지가 온전히 영어로 바뀔 때만 쓴다.
   다른 규칙이 모두 지난 뒤에 걸리도록 사전 파일 중 가장 마지막에 둔다. */
(function () {
  var I = SG.i18n; if (!I || !I.rules || !I.rules.en) return;
  var KO = /[가-힣]/;
  function ok(a, b) { return typeof b === 'string' && b !== a && !KO.test(b); }
  I.rules.en.push([/^((?:[\u2600-\u27BF\u203B\uFE0F\u200D]|[\uD83C-\uDBFF][\uDC00-\uDFFF])+)\s*([\s\S]+)$/, function (m) { var x = I.t(m[2]); return ok(m[2], x) ? m[1] + ' ' + x : null; }]);
  I.rules.en.push([/^([·—•]) ([\s\S]+)$/, function (m) { var x = I.t(m[2]); return ok(m[2], x) ? m[1] + ' ' + x : null; }]);
})();

/* English — 마지막 보조 규칙(2026-12-24): 앞의 규칙이 모두 지난 뒤에만 걸리며, 온전히 영어가 될 때만 값을 낸다(아니면 null 로 물러남).
   ① 「고구려·왜」처럼 나라 이름을 가운뎃점으로 이은 표기  ② 「… 연합군」  ③ 문장 끝에 마침표가 붙어 사전의 절(節)과 맞지 않던 글 */
(function () {
  var I = SG.i18n; if (!I || !I.rules || !I.rules.en) return;
  var KO = /[가-힣]/;
  function tr(s) { var x = I.t(s); return typeof x === 'string' && !KO.test(x) ? x : null; }
  I.rules.en.push([/^([가-힣]+(?:·[가-힣]+)+)$/, function (m) {
    var p = m[1].split('·'), o = [];
    for (var i = 0; i < p.length; i++) { var x = tr(p[i]); if (x == null) return null; o.push(x.replace(/ \(Japan\)$/, '')); }
    return o.join('·');
  }]);
  I.rules.en.push([/^(\d+)년 ([^·\d][^·]*)$/, function (m) { var x = tr(m[2]); return x != null ? 'Year ' + m[1] + ' · ' + x : null; }]);   // 「644년 당 사신」처럼 연도 뒤에 바로 이름이 붙은 표제
  I.rules.en.push([/^(.+) 연합군$/, function (m) { var x = tr(m[1]); return x != null ? x + ' allied army' : null; }]);
  I.rules.en.push([/^([^.]+)\.$/, function (m) { var x = tr(m[1]); return x != null && x !== m[1] ? x.replace(/\.$/, '') + '.' : null; }]);
})();
