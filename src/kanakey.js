/* 일본어 입력기 (/japanese-keyboard/) — 로마자 → 가나. 브라우저와 시험(node tools/kanakey-test.mjs)이 같이 쓴다 */
(function (g) {
  var T = {}, R = { '': 'あいうえお', k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも', r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', x: 'ぁぃぅぇぉ', l: 'ぁぃぅぇぉ' };
  Object.keys(R).forEach(function (c) { 'aiueo'.split('').forEach(function (v, i) { T[c + v] = R[c][i]; }); });
  var add = function (o) { Object.keys(o).forEach(function (k) { T[k] = o[k]; }); };
  add({ ya: 'や', yu: 'ゆ', yo: 'よ', wa: 'わ', wo: 'を', wi: 'うぃ', we: 'うぇ', shi: 'し', chi: 'ち', tsu: 'つ', fu: 'ふ', ji: 'じ', fa: 'ふぁ', fi: 'ふぃ', fe: 'ふぇ', fo: 'ふぉ', je: 'じぇ', she: 'しぇ', che: 'ちぇ', va: 'ゔぁ', vi: 'ゔぃ', vu: 'ゔ', ve: 'ゔぇ', vo: 'ゔぉ', thi: 'てぃ', dhi: 'でぃ', twu: 'とぅ', dwu: 'どぅ', tsa: 'つぁ', ca: 'か', cu: 'く', co: 'こ', qu: 'く', xtsu: 'っ', ltsu: 'っ', xtu: 'っ', ltu: 'っ', xya: 'ゃ', xyu: 'ゅ', xyo: 'ょ', lya: 'ゃ', lyu: 'ゅ', lyo: 'ょ', "n'": 'ん', '-': 'ー', ',': '、', '.': '。', '?': '？', '!': '！' });
  var Y = { ky: 'き', sy: 'し', sh: 'し', ty: 'ち', ch: 'ち', cy: 'ち', ny: 'に', hy: 'ひ', my: 'み', ry: 'り', gy: 'ぎ', zy: 'じ', j: 'じ', jy: 'じ', dy: 'ぢ', by: 'び', py: 'ぴ' };
  Object.keys(Y).forEach(function (c) { add((function (o) { o[c + 'a'] = Y[c] + 'ゃ'; o[c + 'u'] = Y[c] + 'ゅ'; o[c + 'o'] = Y[c] + 'ょ'; return o; })({})); });
  /** 로마자를 히라가나로. end 가 참이면 끝에 남은 n 도 ん 으로 */
  function conv(s, end) {
    var o = '', i = 0, k, n, x; s = s.replace(/[A-Z]/g, function (c) { return c.toLowerCase(); });
    while (i < s.length) {
      for (n = 4; n > 0; n--) if (T[k = s.substr(i, n)] && k.length === n) break;
      if (n) { o += T[k]; i += n; continue; }
      x = s[i];
      if (x === 'n') {
        if (/^nnn?[aiueoy]/.test(s.slice(i))) { o += 'ん'; i += s[i + 2] === 'n' ? 2 : 1; continue; }
        if (/^nn[^aiueoyn]/.test(s.slice(i)) || (end && s.slice(i) === 'nn')) { o += 'ん'; i += 2; continue; }
        if (/^n[^aiueoyn']/.test(s.slice(i)) || (end && i === s.length - 1)) { o += 'ん'; i++; continue; }
      } else if (/[a-z]/.test(x) && x === s[i + 1] && !/[aiueo]/.test(x)) { o += 'っ'; i++; continue; }
      else if (x === 't' && s.substr(i + 1, 2) === 'ch') { o += 'っ'; i++; continue; }
      o += x; i++;
    }
    return o;
  }
  var kata = function (s) { return s.replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }); };
  var hira = function (s) { return s.replace(/[\u30a1-\u30f6]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 96); }); };
  /* 휴대폰 자판처럼 마지막 글자 바꾸기: か→が, は→ば→ぱ, つ→っ→づ, や→ゃ */
  var CY = ['かが', 'きぎ', 'くぐ', 'けげ', 'こご', 'さざ', 'しじ', 'すず', 'せぜ', 'そぞ', 'ただ', 'ちぢ', 'つっづ', 'てで', 'とど', 'はばぱ', 'ひびぴ', 'ふぶぷ', 'へべぺ', 'ほぼぽ', 'やゃ', 'ゆゅ', 'よょ', 'あぁ', 'いぃ', 'うぅゔ', 'えぇ', 'おぉ'];
  function turn(c) { var h = hira(c), was = h !== c, i, r = h; for (i = 0; i < CY.length; i++) { var p = CY[i].indexOf(h); if (p >= 0) r = CY[i][(p + 1) % CY[i].length]; } return was ? kata(r) : r; }
  g.KanaKey = { conv: conv, kata: kata, hira: hira, turn: turn };
})(typeof window !== 'undefined' ? window : globalThis);
