/* 서기 ↔ 일본 연호 (2026-12-26). 브라우저와 시험(node tools/era-test.mjs)이 같이 쓴다. 메이지는 양력을 쓴 1873년(메이지 6년)부터 */
(function (g) {
  var E = [{ k: 'R', ja: '令和', ko: '레이와', kana: 'れいわ', y: 2019, m: 5, d: 1 }, { k: 'H', ja: '平成', ko: '헤이세이', kana: 'へいせい', y: 1989, m: 1, d: 8 }, { k: 'S', ja: '昭和', ko: '쇼와', kana: 'しょうわ', y: 1926, m: 12, d: 25 }, { k: 'T', ja: '大正', ko: '다이쇼', kana: 'たいしょう', y: 1912, m: 7, d: 30 }, { k: 'M', ja: '明治', ko: '메이지', kana: 'めいじ', y: 1868, m: 1, d: 1 }];
  var MIN = 1873, MAX = 2099;
  function n(y, m, d) { return y * 10000 + m * 100 + d; }
  function fmt(e, y) { var k = y - e.y + 1; return { e: e, n: k, ja: e.ja + (k === 1 ? '元' : k) + '年', ko: e.ko + ' ' + (k === 1 ? '원년(1년)' : k + '년'), ab: e.k + k }; }
  function ofDate(y, m, d) { for (var i = 0; i < E.length; i++) if (n(y, m, d) >= n(E[i].y, E[i].m, E[i].d)) return fmt(E[i], y); return null; }
  /* 한 해에 연호가 바뀌면 둘 다. from: 그 연호가 시작하는 날 */
  function ofYear(y) { if (y < MIN || y > MAX) return []; var a = ofDate(y, 1, 1), b = ofDate(y, 12, 31); return a.e === b.e ? [b] : [a, b]; }
  function toYear(k, num) { var i = E.findIndex(function (e) { return e.k === k; }), e = E[i]; if (!e || !(num >= 1)) return null; var y = e.y + num - 1, last = i ? E[i - 1].y : MAX; return y > last || y < MIN ? null : y; }
  g.JEra = { E: E, ofDate: ofDate, ofYear: ofYear, toYear: toYear, MIN: MIN, MAX: MAX };
})(typeof window !== 'undefined' ? window : globalThis);
