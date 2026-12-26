/* 한글 이름 → 가타카나 (2026-12-26). 브라우저와 시험(node tools/jname-test.mjs)이 같이 쓴다.
 * 널리 쓰는 적기: 성 첫소리는 맑게(정 → チョン), 이름 첫소리는 흐리게(지민 → ジミン), 받침 뒤 모음은 이어서(연아 → ヨナ) */
(function (g) {
  var V = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', C = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', T = ['', 'ㄱ', 'ㄱ', 'ㄱ', 'ㄴ', 'ㄴ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㄱ', 'ㅁ', 'ㄹ', 'ㄹ', 'ㄹ', 'ㅂ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅂ', 'ㄷ', 'ㄷ', 'ㅇ', 'ㄷ', 'ㄷ', 'ㄱ', 'ㄷ', 'ㅂ', 'ㅎ'];
  /* 가나 줄: a i u e o / 요음에 쓰는 i단 / 와음에 쓰는 u단 */
  var ROW = {
    k: ['カ', 'キ', 'ク', 'ケ', 'コ'], g: ['ガ', 'ギ', 'グ', 'ゲ', 'ゴ'], n: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'], t: ['タ', 'ティ', 'トゥ', 'テ', 'ト'], d: ['ダ', 'ディ', 'ドゥ', 'デ', 'ド'],
    r: ['ラ', 'リ', 'ル', 'レ', 'ロ'], m: ['マ', 'ミ', 'ム', 'メ', 'モ'], b: ['バ', 'ビ', 'ブ', 'ベ', 'ボ'], p: ['パ', 'ピ', 'プ', 'ペ', 'ポ'], s: ['サ', 'シ', 'ス', 'セ', 'ソ'],
    '': ['ア', 'イ', 'ウ', 'エ', 'オ'], j: ['ジャ', 'ジ', 'ジュ', 'ジェ', 'ジョ'], c: ['チャ', 'チ', 'チュ', 'チェ', 'チョ'], h: ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ']
  };
  var Y = { a: 'ャ', u: 'ュ', o: 'ョ', e: 'ェ' }, GI = { a: 0, i: 1, u: 2, e: 3, o: 4 };
  var VOW = { 'ㅏ': 'a', 'ㅐ': 'e', 'ㅑ': 'ya', 'ㅒ': 'ye', 'ㅓ': 'o', 'ㅔ': 'e', 'ㅕ': 'yo', 'ㅖ': 'ye', 'ㅗ': 'o', 'ㅘ': 'wa', 'ㅙ': 'we', 'ㅚ': 'we', 'ㅛ': 'yo', 'ㅜ': 'u', 'ㅝ': 'wo', 'ㅞ': 'we', 'ㅟ': 'wi', 'ㅠ': 'yu', 'ㅡ': 'u', 'ㅢ': 'wi', 'ㅣ': 'i' };
  function kana(c, v) {
    var r = ROW[c], x = VOW[v], p = x.length > 1 ? x[0] : '', b = x[x.length - 1];
    if (v === 'ㅚ' && (c === 'c' || c === 'j')) return r[3];                /* 최 → チェ */
    if (v === 'ㅢ' && c) return r[1];                                 /* 희 → ヒ */
    if (!p) return r[GI[b]];
    if (p === 'y') {
      if (c === '') return { a: 'ヤ', u: 'ユ', o: 'ヨ', e: 'イェ' }[b];
      if (b === 'e') return r[3];                                      /* 혜 → ヘ, 계 → ケ */
      if (c === 'j' || c === 'c') return r[GI[b]];                     /* 져 → ジョ */
      if (c === 't' || c === 'd') return (c === 't' ? 'テ' : 'デ') + Y[b];
      return r[1] + Y[b];
    }
    var w = { a: 'ァ', i: 'ィ', e: 'ェ', o: 'ォ' }[b];
    if (c === '') return b === 'a' ? 'ワ' : 'ウ' + w;
    return r[2] + (c === 'j' || c === 'c' ? { a: 'ア', i: 'イ', e: 'エ', o: 'オ' }[b] : w);
  }
  var CODA = { 'ㄱ': 'ク', 'ㄴ': 'ン', 'ㄷ': 'ッ', 'ㄹ': 'ル', 'ㅁ': 'ム', 'ㅂ': 'プ', 'ㅇ': 'ン', 'ㅎ': '' };
  var CLEAR = { 'ㄱ': 'k', 'ㄷ': 't', 'ㅂ': 'p', 'ㅈ': 'c' }, DULL = { 'ㄱ': 'g', 'ㄷ': 'd', 'ㅂ': 'b', 'ㅈ': 'j' };
  var FIX = { 'ㄲ': 'k', 'ㄸ': 't', 'ㅃ': 'p', 'ㅉ': 'c', 'ㅋ': 'k', 'ㅌ': 't', 'ㅍ': 'p', 'ㅊ': 'c', 'ㄴ': 'n', 'ㄹ': 'r', 'ㅁ': 'm', 'ㅅ': 's', 'ㅆ': 's', 'ㅇ': '', 'ㅎ': 'h' };
  var LINK = { 'ㄱ': 'g', 'ㄴ': 'n', 'ㄷ': 's', 'ㄹ': 'r', 'ㅁ': 'm', 'ㅂ': 'b' };

  function word(s, given) {
    var a = s.split('').map(function (ch) { var n = ch.charCodeAt(0) - 0xac00; return { c: C[Math.floor(n / 588)], v: V[Math.floor(n / 28) % 21], t: T[n % 28] }; }), out = '';
    a.forEach(function (x, i) {
      var p = a[i - 1], pt = p ? p.t : '', c, sok = false;
      if (p && x.c === 'ㅇ' && LINK[pt] && p.link) c = LINK[pt];                       /* 이어 읽기 */
      else if (CLEAR[x.c]) { var ob = pt === 'ㄱ' || pt === 'ㄷ' || pt === 'ㅂ'; c = !p ? (given ? DULL : CLEAR)[x.c] : ob ? CLEAR[x.c] : DULL[x.c]; sok = pt === 'ㄱ' && x.c === 'ㄱ'; }
      else c = FIX[x.c];
      if (pt === 'ㄴ' && x.c === 'ㄹ') out = out.slice(0, -1) + 'ル';                    /* 신라 → シルラ */
      if (pt === 'ㄹ' && x.c === 'ㄴ') c = 'r';
      if ((pt === 'ㅁ' || pt === 'ㅇ') && x.c === 'ㄹ') c = 'n';
      if ((pt === 'ㄱ' || pt === 'ㄷ' || pt === 'ㅂ') && (x.c === 'ㄴ' || x.c === 'ㅁ' || x.c === 'ㄹ')) { out = out.slice(0, -1) + (pt === 'ㅂ' ? 'ム' : 'ン'); if (x.c === 'ㄹ') c = 'n'; }
      if (sok) out = out.slice(0, -1) + 'ッ';                                            /* 독고 → トッコ */
      var nx = a[i + 1]; x.link = nx && nx.c === 'ㅇ' && !!LINK[x.t];
      out += kana(c, x.v) + (x.link ? '' : !nx && x.t === 'ㄷ' ? 'ッ' : CODA[x.t] || '');
    });
    return out;
  }
  var TWO = ['남궁', '황보', '제갈', '사공', '선우', '서문', '독고', '동방'];
  /** '김민수' → { sei, mei, kana } — 띄어 쓰면 그 자리에서 성과 이름을 나눔. 바꿀 수 없으면 null */
  function split(s, only) {
    s = String(s || '').trim().replace(/\s+/g, ' ');
    var m = s.split(' '); if (m.length > 1) return [m[0], m.slice(1).join('')];                 /* 김 민 수 → 김, 민수 */
    if (only || s.length < 2) return ['', s];
    var two = TWO.indexOf(s.slice(0, 2)) >= 0 && s.length > 2 ? 2 : 1;
    return [s.slice(0, two), s.slice(two)];
  }
  /** only: 성 없이 이름만 */
  function name(s, only) {
    var p = split(s, only); if (!p || !/^[가-힣]{0,2}$/.test(p[0]) || !/^[가-힣]{1,4}$/.test(p[1])) return null;
    var a = p[0] ? word(p[0], false) : '', b = word(p[1], true);
    return { sei: p[0], mei: p[1], a: a, b: b, kana: a ? a + '・' + b : b };
  }
  /* 가타카나를 일본 사람이 읽는 소리로 (한글) */
  var RD = { 'ア': '아', 'イ': '이', 'ウ': '우', 'エ': '에', 'オ': '오', 'カ': '카', 'キ': '키', 'ク': '쿠', 'ケ': '케', 'コ': '코', 'ガ': '가', 'ギ': '기', 'グ': '구', 'ゲ': '게', 'ゴ': '고', 'サ': '사', 'シ': '시', 'ス': '스', 'セ': '세', 'ソ': '소', 'タ': '타', 'チ': '치', 'テ': '테', 'ト': '토', 'ダ': '다', 'デ': '데', 'ド': '도', 'ナ': '나', 'ニ': '니', 'ヌ': '누', 'ネ': '네', 'ノ': '노', 'ハ': '하', 'ヒ': '히', 'フ': '후', 'ヘ': '헤', 'ホ': '호', 'バ': '바', 'ビ': '비', 'ブ': '부', 'ベ': '베', 'ボ': '보', 'パ': '파', 'ピ': '피', 'プ': '푸', 'ペ': '페', 'ポ': '포', 'マ': '마', 'ミ': '미', 'ム': '무', 'メ': '메', 'モ': '모', 'ヤ': '야', 'ユ': '유', 'ヨ': '요', 'ラ': '라', 'リ': '리', 'ル': '루', 'レ': '레', 'ロ': '로', 'ワ': '와', 'ジ': '지', 'ザ': '자', 'ズ': '즈', 'ゼ': '제', 'ゾ': '조', 'ツ': '츠', 'ヂ': '지', 'ヅ': '즈', 'ヲ': '오', 'ヴ': '부', '・': ' ' };
  var SM = { 'ャ': 2, 'ュ': 17, 'ョ': 12, 'ェ': 5, 'ァ': 9, 'ィ': 16, 'ォ': 14, 'ゥ': 13 };
  function put(ch, v, t) { var n = ch.charCodeAt(0) - 0xac00; return String.fromCharCode(0xac00 + Math.floor(n / 588) * 588 + (v == null ? Math.floor(n / 28) % 21 : v) * 28 + (t || 0)); }
  function read(k) {
    var o = [];
    k.split('').forEach(function (c, i) {
      var l = o.length - 1;
      if ((c === 'ン' || c === 'ッ') && !(l >= 0 && /^[가-힣]$/.test(o[l]))) { o.push(c === 'ン' ? '응' : ''); return; }
      if (c === 'ン') { o[l] = put(o[l], null, 4); return; }
      if (c === 'ッ') { o[l] = put(o[l], null, 19); return; }
      if (SM[c] != null && l >= 0 && /^[가-힣]$/.test(o[l])) {
        var pv = k[i - 1], z = SM[c];
        if (c === 'ェ' && /[ジチ]/.test(pv)) z = 5; else if (c === 'ェ' && pv === 'イ') z = 7; else if (c === 'ェ') z = 15;
        if (/[ジチ]/.test(pv) && c === 'ャ') z = 0; if (/[ジチ]/.test(pv) && c === 'ュ') z = 13; if (/[ジチ]/.test(pv) && c === 'ョ') z = 8;
        if (c === 'ィ' && /[テデ]/.test(pv)) z = 20;
        o[l] = put(o[l], z); return;
      }
      o.push(RD[c] || c);
    });
    return o.join('');
  }
  g.JName = { name: name, read: read, split: split };
  if (typeof module !== 'undefined') module.exports = g.JName;
})(typeof window !== 'undefined' ? window : globalThis);
