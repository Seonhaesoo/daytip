/* 숫자 읽기 — 일본어·중국어 (2026-12-26). 브라우저와 시험(node tools/numbers-test.mjs)이 같이 쓴다.
 * 각 결과: { t: 글자, r: 읽기(가나·병음), h: 한글(일본어만), n: 한 줄 설명 } */
(function (g) {
  var N = (g.DayNum = {});
  /* ---- 일본어 ---- */
  var D = [['', ''], ['いち', '이치'], ['に', '니'], ['さん', '산'], ['よん', '욘'], ['ご', '고'], ['ろく', '로쿠'], ['なな', '나나'], ['はち', '하치'], ['きゅう', '큐']];
  var HU = { 3: ['さんびゃく', '산뱌쿠'], 6: ['ろっぴゃく', '롯퍄쿠'], 8: ['はっぴゃく', '핫퍄쿠'] }, TH = { 3: ['さんぜん', '산젠'], 8: ['はっせん', '핫센'] };
  function four(n, big) {   /* 0~9999 → [[가나, 한글]…]. big: 만·억 앞이면 1000 은 いっせん */
    var a = [], th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10, o = n % 10;
    if (th) a.push(TH[th] || (th === 1 ? (big ? ['いっせん', '잇센'] : ['せん', '센']) : [D[th][0] + 'せん', D[th][1] + '센']));
    if (h) a.push(HU[h] || (h === 1 ? ['ひゃく', '햐쿠'] : [D[h][0] + 'ひゃく', D[h][1] + '햐쿠']));
    if (t) a.push(t === 1 ? ['じゅう', '주'] : [D[t][0] + 'じゅう', D[t][1] + '주']);
    if (o) a.push(D[o]);
    return a;
  }
  function ja(n) {
    if (n === 0) return [['ゼロ', '제로']];
    var a = [], u = [[1e12, 'ちょう', '초'], [1e8, 'おく', '오쿠'], [1e4, 'まん', '만']];
    u.forEach(function (x) {
      var k = Math.floor(n / x[0]) % 1e4; if (!k) return;
      var f = four(k, true), z = f[f.length - 1], w = [x[1], x[2]];
      if (x[0] === 1e12) {   /* 兆 앞에서 1·8·10 은 촉음 */
        if (k % 10 === 1) z = ['いっ', '잇']; else if (k % 10 === 8) z = ['はっ', '핫']; else if (k % 100 === 10) z = ['じゅっ', '줏']; else if (k % 10 === 0 && Math.floor(k / 10) % 10 > 1) z = [z[0].replace(/じゅう$/, 'じゅっ'), z[1].replace(/주$/, '줏')];
      }
      a = a.concat(f.slice(0, -1), [[z[0] + w[0], z[1] + w[1]]]);
    });
    return a.concat(four(n % 1e4, false));
  }
  /* 세는 말 앞 끝자리 바꾸기 — m: 끝자리(또는 10) → [가나, 한글] 를 통째로 */
  function tail(n, m, s) {
    if (m[n]) return [m[n]];
    var a = ja(n), z = a.pop(), o = n % 10, k = o || (n % 100 ? 10 : n % 1000 ? 100 : n % 1e4 ? 1000 : 1e4), c = m['*' + k];
    if (c) { if (k === 10) { var t = Math.floor(n / 10) % 10; z = t > 1 ? [D[t][0] + c[0], D[t][1] + c[1]] : c; } else if (k < 10) z = c; else z = [z[0].replace(/く$/, 'っ') + s[0], z[1].replace(/쿠$/, 'ㅅ') + s[1]]; }
    else z = [z[0] + s[0], z[1] + s[1]];
    return a.concat([z]);
  }
  var JA = {
    num: function (n) { return { t: String(n), a: ja(n) }; },
    money: function (n) { return { t: n + '円', a: tail(n, { '*4': ['よえん', '요엔'] }, ['えん', '엔']), n: n % 10 === 4 ? '4円은 よんえん이 아니라 よえん' : '' }; },
    hour: function (n) { return { t: n + '時', a: n === 0 ? [['れいじ', '레이지']] : tail(n, { '*4': ['よじ', '요지'], '*7': ['しちじ', '시치지'], '*9': ['くじ', '구지'] }, ['じ', '지']), n: /[479]$/.test(n) ? '4시 よじ · 7시 しちじ · 9시 くじ만 따로 외우세요' : '' }; },
    minute: function (n) { return { t: n + '分', a: n === 0 ? [['れいふん', '레이훈']] : tail(n, { '*1': ['いっぷん', '잇푼'], '*3': ['さんぷん', '산푼'], '*4': ['よんぷん', '욘푼'], '*6': ['ろっぷん', '롯푼'], '*8': ['はっぷん', '핫푼'], '*10': ['じゅっぷん', '줏푼'] }, ['ふん', '훈']), n: n === 0 ? '0분은 れいふん이라고 하지만, 정각에는 보통 말하지 않아요' : '끝이 1·3·4·6·8·0이면 ぷん, 2·5·7·9면 ふん' }; },
    month: function (n) { return { t: n + '月', a: tail(n, { 4: ['しがつ', '시가쓰'], 7: ['しちがつ', '시치가쓰'], 9: ['くがつ', '구가쓰'] }, ['がつ', '가쓰']), n: n === 4 || n === 7 || n === 9 ? '4월 しがつ · 7월 しちがつ · 9월 くがつ' : '' }; },
    day: function (n) { var m = { 1: ['ついたち', '쓰이타치'], 2: ['ふつか', '후쓰카'], 3: ['みっか', '밋카'], 4: ['よっか', '욧카'], 5: ['いつか', '이쓰카'], 6: ['むいか', '무이카'], 7: ['なのか', '나노카'], 8: ['ようか', '요카'], 9: ['ここのか', '고코노카'], 10: ['とおか', '도카'], 14: ['じゅうよっか', '주욧카'], 17: ['じゅうしちにち', '주시치니치'], 19: ['じゅうくにち', '주쿠니치'], 20: ['はつか', '하쓰카'], 24: ['にじゅうよっか', '니주욧카'], 27: ['にじゅうしちにち', '니주시치니치'], 29: ['にじゅうくにち', '니주쿠니치'] }; return { t: n + '日', a: tail(n, m, ['にち', '니치']), n: n <= 10 || n === 14 || n === 20 || n === 24 ? '1~10일, 14일, 20일, 24일은 읽는 법이 따로 있어요' : '' }; },
    age: function (n) { return { t: n + '歳', a: n === 0 ? [['ゼロさい', '제로사이']] : tail(n, { 20: ['はたち', '하타치'], '*1': ['いっさい', '잇사이'], '*8': ['はっさい', '핫사이'], '*10': ['じゅっさい', '줏사이'] }, ['さい', '사이']), n: n === 20 ? '스무 살만 はたち' : '' }; },
    people: function (n) { return { t: n + '人', a: tail(n, { 1: ['ひとり', '히토리'], 2: ['ふたり', '후타리'], '*4': ['よにん', '요닌'] }, ['にん', '닌']), n: n < 3 ? '한 명 ひとり, 두 명 ふたり. 세 명부터 にん' : '' }; },
    item: function (n) { var m = [0, ['ひとつ', '히토쓰'], ['ふたつ', '후타쓰'], ['みっつ', '밋쓰'], ['よっつ', '욧쓰'], ['いつつ', '이쓰쓰'], ['むっつ', '뭇쓰'], ['ななつ', '나나쓰'], ['やっつ', '얏쓰'], ['ここのつ', '고코노쓰'], ['とお', '도']]; return n >= 1 && n <= 10 ? { t: n < 10 ? n + 'つ' : '10(とお)', a: [m[n]], n: '음식 주문할 때 가장 많이 써요. 열한 개부터는 ～個(こ)' } : { t: n + '個', a: tail(n, { '*1': ['いっこ', '잇코'], '*6': ['ろっこ', '롯코'], '*8': ['はっこ', '핫코'], '*10': ['じゅっこ', '줏코'] }, ['こ', '코']), n: '' }; }
  };
  /* 100개·100세처럼 백으로 끝나면 ひゃっこ, 百歳 는 ひゃくさい 라 個 만 바꾼다 */
  JA.item = (function (f) { return function (n) { var r = f(n); if (n > 10 && n % 100 === 0 && n % 1000) { var z = r.a[r.a.length - 1]; r.a[r.a.length - 1] = [z[0].replace(/くこ$/, 'っこ'), z[1].replace(/쿠코$/, '') + (/쿠코$/.test(z[1]) ? '' : '')]; if (/っこ$/.test(r.a[r.a.length - 1][0])) r.a[r.a.length - 1][1] = r.a[r.a.length - 1][1].replace(/햐$/, '햣').replace(/뱌$/, '뱟').replace(/퍄$/, '퍗') + '코'; } return r; }; })(JA.item);

  /* ---- 중국어 ---- */
  var Z = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'], P = ['líng', 'yī', 'èr', 'sān', 'sì', 'wǔ', 'liù', 'qī', 'bā', 'jiǔ'];
  var U = [['', ''], ['十', 'shí'], ['百', 'bǎi'], ['千', 'qiān']], B = [['', ''], ['万', 'wàn'], ['亿', 'yì'], ['万亿', 'wànyì']];
  function one(d, unit) {   /* 숫자 하나 + 단위: 一·二 의 소리와 글자 바꿈 */
    if (d === 1) return ['一', unit === '百' || unit === '千' ? 'yì' : unit === '万' || unit === '亿' ? 'yí' : 'yī'];
    if (d === 2 && (unit === '千' || unit === '万' || unit === '亿')) return ['两', 'liǎng'];
    return [Z[d], P[d]];
  }
  function zhSec(n, unit, lead) {   /* 1~9999. unit: 뒤에 붙는 만·억 */
    var a = [], s = String(n), zero = false, i, d, k;
    for (i = 0; i < s.length; i++) {
      d = +s[i]; k = s.length - 1 - i;
      if (!d) { zero = true; continue; }
      if (zero) { a.push([Z[0], P[0]]); zero = false; }
      if (k === 1 && d === 1 && i === 0 && lead) { a.push(U[1]); continue; }   /* 10~19 는 一 없이 十 */
      var o = one(d, k ? U[k][0] : (s.length === 1 ? unit : '')); a.push(o); if (k) a.push(U[k]);
    }
    return a;
  }
  function zh(n) {
    if (n === 0) return [[Z[0], P[0]]];
    var a = [], i, sec, lead = true, gap = false;
    for (i = 3; i >= 0; i--) {
      sec = Math.floor(n / Math.pow(1e4, i)) % 1e4;
      if (!sec) { if (!lead) gap = true; continue; }
      if (!lead && (sec < 1000 || gap)) a.push([Z[0], P[0]]);
      a = a.concat(zhSec(sec, B[i][0].slice(0, 1), lead)); if (i) a.push(B[i]);
      lead = false; gap = false;
    }
    return a;
  }
  /* 세는 말 앞에서 2 는 两, 1 은 성조가 바뀐다. tone: 뒤 글자의 성조 */
  function zc(n, w, p, tone) { var a = n === 2 ? [['两', 'liǎng']] : zh(n); if (n === 1) a = [['一', tone === 4 ? 'yí' : 'yì']]; return a.concat([[w, p]]); }
  var ZH = {
    num: function (n) { return { t: String(n), a: zh(n), n: n >= 200 && n < 300 ? '200은 两百(liǎng bǎi)이라고도 해요' : '' }; },
    money: function (n) { return { t: n + '元', a: zc(n, '块', 'kuài', 4), n: '말할 때는 块, 글로 쓸 때는 元(yuán)' }; },
    hour: function (n) { return { t: n + '点', a: n === 1 ? [['一', 'yī'], ['点', 'diǎn']] : zc(n, '点', 'diǎn', 3), n: n === 2 ? '두 시는 二点이 아니라 两点' : '' }; },
    minute: function (n) { return { t: n + '分', a: (n < 10 && n > 0 ? [['零', 'líng']] : []).concat(zh(n), [['分', 'fēn']]), n: n === 30 ? '30분은 半(bàn)이라고도 해요' : n > 0 && n < 10 ? '한 자리 분은 앞에 零을 붙여요' : '' }; },
    month: function (n) { return { t: n + '月', a: zh(n).concat([['月', 'yuè']]), n: '' }; },
    day: function (n) { return { t: n + '号', a: zh(n).concat([['号', 'hào']]), n: '말할 때는 号, 글로 쓸 때는 日(rì)' }; },
    age: function (n) { return { t: n + '岁', a: zc(n, '岁', 'suì', 4), n: n === 2 ? '두 살은 两岁' : '' }; },
    people: function (n) { return { t: n + '个人', a: zc(n, '个人', 'gè rén', 4), n: n === 2 ? '두 명은 两个人' : '' }; },
    item: function (n) { return { t: n + '个', a: zc(n, '个', 'gè', 4), n: n === 2 ? '두 개는 两个' : '' }; }
  };
  /* 단위마다 넣을 수 있는 범위 */
  N.KINDS = [['num', '숫자', 0, 9999999999999], ['money', '돈', 1, 9999999999999], ['item', '개수', 1, 9999], ['people', '사람', 1, 9999], ['hour', '시', 0, 24], ['minute', '분', 0, 59], ['month', '월', 1, 12], ['day', '일', 1, 31], ['age', '나이', 0, 120]];
  N.ja = function (k, n) { var r = JA[k](n); return { t: r.t, r: r.a.map(function (x) { return x[0]; }).join(' '), h: r.a.map(function (x) { return x[1]; }).join(' '), n: r.n || '' }; };
  N.zh = function (k, n) { var r = ZH[k](n); return { t: r.a.map(function (x) { return x[0]; }).join(''), r: r.a.map(function (x) { return x[1]; }).filter(Boolean).join(' '), n: r.n || '' }; };
  if (typeof module !== 'undefined') module.exports = N;
})(typeof window !== 'undefined' ? window : globalThis);
