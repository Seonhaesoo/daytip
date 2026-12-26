/* 가나 읽기 (/kana-reader/, 2026-12-26) — 가나 → 한글·로마자. 브라우저와 시험(node tools/kanaread-test.mjs)이 같이 쓴다. 로마자 → 가나는 kanakey.js, 숫자는 numbers.js 를 빌린다.
 * 외래어: 외래어 표기법 표 4(일본어의 가나와 한글 대조표)와 제3장 제6절 — 말머리 ㄱ·ㄷ·ㅈ, 촉음은 늘 ㅅ, 긴소리는 적지 않음
 * 들리는 대로: っ·ん 이 뒤 소리에 따라 달라지는 것은 국립국어원 「일본어의 외래어 표기」(2005) 설명을 따름, 긴소리는 - */
(function (g) {
  var K = g.KanaKey, T = {}, SM = 'ぁぃぅぇぉゃゅょゎ';
  [['', 'あいうえお'], ['k', 'かきくけこ'], ['g', 'がぎぐげご'], ['s', 'さしすせそ'], ['z', 'ざじずぜぞ'], ['t', 'たちつてと'], ['d', 'だぢづでど'], ['n', 'なにぬねの'], ['h', 'はひふへほ'], ['b', 'ばびぶべぼ'], ['p', 'ぱぴぷぺぽ'], ['m', 'まみむめも'], ['r', 'らりるれろ'], ['', 'ぁぃぅぇぉ']].forEach(function (r) { r[1].split('').forEach(function (c, i) { T[c] = [r[0], 'aiueo'[i]]; }); });
  var fix = { 'し': 'sh i', 'じ': 'j i', 'ち': 'ch i', 'つ': 'ts u', 'ぢ': 'j i', 'づ': 'z u', 'ふ': 'f u', 'や': 'y a', 'ゆ': 'y u', 'よ': 'y o', 'ゃ': 'y a', 'ゅ': 'y u', 'ょ': 'y o', 'わ': 'w a', 'ゎ': 'w a', 'ゔ': 'v u' };
  Object.keys(fix).forEach(function (c) { T[c] = fix[c].split(' '); }); T['ゐ'] = ['', 'i']; T['ゑ'] = ['', 'e']; T['を'] = ['', 'o'];
  /* 작은 글자를 붙인 소리 — [자음, 모음]. 없는 짝은 따로따로 읽는다 */
  function pair(a, s) {
    var b = T[a], y = { 'ゃ': 'a', 'ゅ': 'u', 'ょ': 'o' }[s], v = { 'ぁ': 'a', 'ぃ': 'i', 'ぅ': 'u', 'ぇ': 'e', 'ぉ': 'o', 'ゎ': 'a' }[s]; if (!b) return null;
    if (y) { if (b[1] === 'i' && b[0]) return [/^(sh|j|ch)$/.test(b[0]) ? b[0] : b[0] + 'y', y]; return { 'て': ['ty', y], 'で': ['dy', y], 'ふ': ['fy', y], 'ゔ': ['vy', y] }[a] || null; }
    if (a === 'う' && v !== 'u') return ['w', v]; if (a === 'ふ' || a === 'つ' || a === 'ゔ') return v === 'u' ? null : [b[0], v];
    if (/[しじち]/.test(a) && v === 'e') return [b[0], v]; if (a === 'い' && v === 'e') return ['y', 'e'];
    if (/[てで]/.test(a) && v === 'i') return [b[0], v]; if (/[とど]/.test(a) && v === 'u') return [b[0], v];
    if (/[くぐ]/.test(a) && v !== 'u') return [b[0] + 'w', v]; if (b[1] === 'i' && b[0] && v === 'e') return [b[0] + 'y', 'e'];
    return null;
  }
  var isK = function (c) { return /[\u3041-\u3096ー]/.test(c); }, isJ = function (c) { return /[\u3400-\u9fff々〆]/.test(c); };

  /* 반각 가나·떨어진 탁점·되풀이표를 보통 가나로 */
  function norm(s) {
    s = String(s || '').replace(/[\uff61-\uff9f]+/g, function (x) { return x.normalize('NFKC'); }).replace(/\u309b/g, '\u3099').replace(/\u309c/g, '\u309a').normalize('NFC').replace(/[\u3099\u309a]/g, '');
    s = s.replace(/([\u3041-\u3096\u30a1-\u30fa])[ゝヽ]/g, '$1$1').replace(/([\u3041-\u3096\u30a1-\u30fa])[ゞヾ]/g, function (m, c) { return c + (c + '\u3099').normalize('NFC'); });
    s = s.replace(/([\u3041-\u3096\u30a1-\u30faー])[-〜～~―—‐−–]+/g, '$1ー');
    return s.replace(/ヷ/g, 'ヴァ').replace(/ヸ/g, 'ヴィ').replace(/ヹ/g, 'ヴェ').replace(/ヺ/g, 'ヴォ').replace(/([0-9０-９\u3400-\u9fff])[ヶケヵ](?=[\u3400-\u9fff])/g, '$1か').replace(/ヶ/g, 'ケ').replace(/ヵ/g, 'カ');
  }
  /* 한자 → [글자, 읽기] 조각. ① 뒤 괄호에 적힌 읽기 ② 숫자 + 円·時… ③ 데이팁 낱말 */
  var UNIT = { '円': 'money', '時': 'hour', '分': 'minute', '月': 'month', '日': 'day', '歳': 'age', '人': 'people', '個': 'item', 'つ': 'item' };
  function pieces(s, dic) {
    var o = [], i = 0, m, words = dic || {}, max = Object.keys(words).reduce(function (a, w) { return Math.max(a, w.length); }, 0);
    var hit = function (at, from) {   /* at 부터 한자가 끝날 때까지 낱말로 다 채워지면 그 조각들 */
      for (var n = max; n > 0; n--) {
        var w = s.substr(at, n), r = words[w], nx = s[at + n] || '', rest; if (w.length < n || !r) continue;
        if (n === 1 && (from || isJ(nx) || !/^($|[\s、。，．,.!?！？「」『』（）()・]|[はをにでとのもへや](?![ぁ-ん]?[るりっ])|が(?![るりっ])|から|まで|です|だ|か|ね|よ|[ァ-ヺ])/.test(s.slice(at + n)))) continue;
        if (!isJ(nx) || !isJ(w[n - 1])) return [[w, r]]; if (n > 1 && (rest = hit(at + n, true))) return [[w, r]].concat(rest);
      }
      return null;
    };
    while (i < s.length) {
      var t = s.slice(i), prev = s[i - 1] || '';
      if ((m = t.match(/^([\u3400-\u9fff々〆][\u3400-\u9fff々〆\u3041-\u3096]*)[（(]([\u3041-\u3096\u30a1-\u30faー]+)[)）]/)) && !/[\u3041-\u3096]/.test(m[1])) { o.push([m[1], m[2]]); i += m[0].length; continue; }
      if (g.DayNum && /[0-9０-９]/.test(t[0]) && !/[0-9０-９.,:]/.test(prev) && (m = t.match(/^([0-9０-９,，]{1,15})(円|時|分|月|日|歳|人|個|つ|年)/))) {
        var n = +m[1].replace(/[,，]/g, '').replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0xfee0); }), k = UNIT[m[2]], R = g.DayNum.KINDS.filter(function (x) { return x[0] === k; })[0], nx = t[m[0].length] || '', r = '';
        if (m[2] === '年') r = n > 0 && n < 1e4 ? g.DayNum.ja('num', n).r.replace(/よん$/, 'よ') + 'ねん' : '';
        else if (n >= R[2] && n <= R[3] && !(m[2] === 'つ' && n > 9) && !(m[2] === '日' && n === 1 && prev !== '月')) r = g.DayNum.ja(k, n).r;
        if (isJ(nx) && !(nx === '間' && /[時分日年]/.test(m[2])) && !/[月年時]/.test(m[2])) r = '';
        if (r) { i += m[0].length; if (nx === '間' && /[時分日年]/.test(m[2])) { r += 'かん'; i++; o.push([m[0] + '間', r.replace(/ /g, '')]); } else o.push([m[0], r.replace(/ /g, '')]); continue; }
      }
      if (/[おご\u3400-\u9fff]/.test(t[0]) && !isJ(prev) && (m = hit(i, false))) { m.forEach(function (x) { o.push(x); i += x[0].length; }); continue; }
      if (isJ(t[0])) { m = t.match(/^[\u3400-\u9fff々〆]+/)[0]; o.push([m, null]); i += m.length; continue; }
      o.push([t[0]]); i++;
    }
    return o;
  }

  /* は·へ 가 조사인 자리 — 확실할 때만 */
  var STRONG = /(わたし|あたし|わたくし|ぼく|おれ|あなた|きみ|かれ|かのじょ|これ|それ|あれ|ここ|そこ|こちら|そちら|きょう|あした|きのう|なまえ|せんせい|がくせい|ごはん|にほんご|みんな|みなさん|さん|ちゃん)$/, WEAK = /(で|に|と|の|から|まで|より)$/;
  var OTHER = /^(い[るりっれ]|な(?![んいにかま])|たら|じ[めま]|ず|し[るりっ]|こ[ぶびん]|[らりれげがだぎちつんゃ]|か[るりっい]|や[いく]|っき|く)/;
  function isWa(H, ty, i) {
    var b = H.slice(0, i), a = H.slice(i + 1), run = (b.match(/[\u3041-\u3096ー]+$/) || [''])[0], p = ty[i - 1], n = ty[i + 1];
    if (/\S\s+$/.test(b) && (!a || /^\s/.test(a))) return true;
    var ask = /^(どこ|どれ|どち|どう|いくら|いつ|だれ|なん|なに)/.test(a); if (/\S\s+$/.test(b) && ask) return true;
    if (!i || p === ' ') return false; if (/(こんにち|こんばん)$/.test(b)) return true;
    if (!n || n === ' ') return !/^(は+|いろ|あは+|わは+|うはは?|お|そり)$/.test(run) || p === 'j';
    if (n === 'j' || n === 'k' || ask) return !/^(お|は|や)$/.test(run);
    if (STRONG.test(b)) return !/^(じめ|な[しすせ])/.test(a);
    return (p === 'j' || p === 'k' || WEAK.test(b)) && !OTHER.test(a);
  }
  function isE(H, ty, i) {
    var b = H.slice(0, i), a = H.slice(i + 1), run = (b.match(/[\u3041-\u3096ー]+$/) || [''])[0], n = ty[i + 1]; if (/\S\s+$/.test(b) && (!a || /^\s/.test(a))) return true; if (!i || ty[i - 1] === ' ') return false;
    if (!n || n === ' ') return !/^(へ+|えへ*|うへ*|ほ|あ|いや)$/.test(run) || ty[i - 1] === 'j'; if (n === 'j') return !/^(お|ご)$/.test(run);
    return /^(い(きま|きた|く|った|って|らっしゃ|こう)|き(ま[すし]|て|た)|かえ|ようこそ|どうぞ|の|は|むか|もど|でか)/.test(a);
  }
  /* 모음이 이어질 때 긴소리인지, 말이 나뉘는 자리인지 */
  function isLong(v, c, H, i, kata) {
    var b = H.slice(0, i), a = H.slice(i + 1), run = (b.match(/[\u3041-\u3096]+$/) || [''])[0], end = !/^[\u3041-\u3096]/.test(a);
    if (v === 'a' && c === 'あ') return kata || /(か|ば)$/.test(b) && /^(さ|ちゃ)/.test(a) || /^(ま|さ|あ|じゃ|は|わ|や|きゃ|うわ|な)$/.test(run) || end && /(な|ま|さ)$/.test(b);
    if (v === 'e' && c === 'え') return kata || /ね$/.test(b) && /^(さ|ちゃ)/.test(a) || /^(え|ね|へ)$/.test(run) || end;
    if (v === 'e' && c === 'い') { if (kata || /^(くら|くつ|っ)/.test(a) || /^い/.test(a) && !/け$/.test(b) || /ね$/.test(b) && /^ろ/.test(a) || /け$/.test(b) && /^と$/.test(a)) return false; return !(/[てで]$/.test(b) && /^(る|ま|て|な|れ|ら|う|よ|た(?![いくん])|く|き[またち]|か[なれ]|け(?!い)|こう[とかよ]?$)/.test(a)); }
    if (v === 'i' && c === 'い') return kata || !/^(き[また]|く|こう|っ[てた]|ま[すし]|る|ら|つ)/.test(a);
    if (v === 'u' && c === 'う') return !(/みず$/.test(b) && /^み/.test(a) || /^(まれ|れし|つくし|しろ|たう|たっ)/.test(a) || /^[すくぬ]$/.test((b.match(/[^をはがに\s]*$/) || [''])[0]) && end);
    if (v === 'o' && c === 'う') {
      if (kata) return !(/そ$/.test(b) && /^る/.test(a)); if (/^(まれ|れし|つくし|たう|たっ[たて])/.test(a) || /おも$/.test(b)) return false;
      if (/の$/.test(b) && !/きの$/.test(b) && (/^(え(?![んき])|しろ|みま?[にでがへのはを]|ち(?!ゅ)|で|た([をはがも]|$))/.test(a) || a === 'み')) return false;
      return !(/(^|[をにがはも])(まよ|さそ|ひろ|あらそ|かよ|にお|ただよ)$/.test(run) && !/^(び|きょく|し|かい|えん)/.test(a) || /を(お|と)$/.test(b));
    }
    if (v === 'o' && c === 'お') return kata || /お$/.test(b) || /(ほ|ほの|もよ|いきど|とどこ)$/.test(b) || /こ$/.test(b) && /^[りるっろ]/.test(a) || /ど$/.test(b) && /^り/.test(a) || /と$/.test(b) && (/^(い(?!し)|り(?!る)|る|っ|す|し(?![えゃ])|か(?!あ)|く(?!さ|る|り))/.test(a) || end || /^さ(?![けら])/.test(a));
    return false;
  }

  /** 글 → 조각들. { k: 가나, c, v, len, hint… } */
  function parse(text, dic) {
    var ps = pieces(norm(text), dic), ch = [], left = [], used = [];
    ps.forEach(function (p) {
      if (p[1] === null) { left.push(p[0]); ch.push({ x: p[0], j: true }); return; }
      if (p[1]) used.push(p); Array.from(p[1] || p[0]).forEach(function (c, i) { var h = K.hira(c); ch.push({ x: c, h: h, kata: h !== c, d: !!p[1], brk: !!p[1] && !i }); }); if (p[1]) ch[ch.length - 1].last = true;
    });
    var H = ch.map(function (c) { return c.j ? '漢' : c.h.length === 1 ? c.h : '□'; }).join(''), ty = ch.map(function (c, i) { return c.j || c.last || c.brk ? 'j' : c.kata || c.h === 'ー' && i && ch[i - 1].kata ? 'k' : isK(c.h) ? 'h' : /[0-9A-Za-z０-９Ａ-Ｚａ-ｚ]/.test(c.x) ? 'k' : ' '; });
    var u = [], wa = false, ha = false, he = false, ei = false, odd = false, i, brk = true;
    var last = function () { return u[u.length - 1]; };
    for (i = 0; i < ch.length; i++) {
      var c = ch[i], p = last(), h = c.h; if (c.brk) brk = true;
      if (c.j || !isK(h) && !T[h]) { u.push({ t: c.j ? 'j' : 'x', k: c.x }); brk = true; continue; }
      var head = !p || p.part || p.t === 'x' && !/[0-9０-９]/.test(p.k) || c.kata && ch[i - 1] && !ch[i - 1].kata && ty[i - 1] === 'h' && !c.d;
      if (h === 'ー') { if (p && (p.t === 'k' || p.t === 'L') && !(p.t === 'k' && p.len)) u.push({ t: 'L', k: c.x, bar: true }); else u.push({ t: p && p.t === 'L' ? 'L' : 'x', k: c.x, bar: true, more: true }); brk = true; continue; }
      if (h === 'ん') { u.push({ t: 'N', k: c.x, head: head }); brk = true; continue; }
      if (h === 'っ') { u.push({ t: 'Q', k: c.x, head: head }); brk = true; continue; }
      if (h === 'は' && !c.kata && !c.d && isWa(H, ty, i)) { u.push({ t: 'k', k: c.x, c: 'w', v: 'a', key: 'ha', part: !/(こんにち|こんばん)$/.test(H.slice(0, i)) }); wa = true; brk = true; continue; }
      if (h === 'へ' && !c.kata && !c.d && isE(H, ty, i)) { u.push({ t: 'k', k: c.x, c: '', v: 'e', key: 'he', part: true }); he = true; brk = true; continue; }
      if (h === 'は' && !c.kata && !c.d && ty[i - 1] === 'h' && !/^(おは|ごはん|やはり|もはや|はは)/.test(H.slice(i - 1))) ha = true;
      var n = ch[i + 1], q = n && !n.brk && SM.indexOf(n.h) >= 0 && pair(h, n.h), s = q || T[h];
      if (!brk && !q && p && p.t === 'k' && !p.len && /[あいうえお]/.test(h) && isLong(p.v, h, H, i, c.kata)) { u.push({ t: 'L', k: c.x, v: T[h][1] }); p.len = true; brk = true; if (p.v === 'e' && h === 'い') ei = true; continue; }
      if (q && /^(t|d|f|v|w|ty|dy|fy|vy|ts|kw|gw)$/.test(q[0]) || h === 'ゔ') odd = true;
      u.push({ t: 'k', k: q ? c.x + n.x : c.x, c: s[0], v: s[1], head: head, part: h === 'を' && !c.kata });
      brk = h === 'を'; if (q) i++;
    }
    return { u: u, left: left, used: used, wa: wa, he: he, ha: ha, ei: ei, odd: odd };
  }

  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', JONG = { 'ㄱ': 1, 'ㄴ': 4, 'ㅁ': 16, 'ㅂ': 17, 'ㅅ': 19, 'ㅇ': 21 };
  var ON = { '': 'ㅇ', k: 'ㅋ', g: 'ㄱ', s: 'ㅅ', sh: 'ㅅ', z: 'ㅈ', j: 'ㅈ', t: 'ㅌ', ch: 'ㅊ', ts: 'ㅊ', d: 'ㄷ', n: 'ㄴ', h: 'ㅎ', f: 'ㅎ', b: 'ㅂ', p: 'ㅍ', m: 'ㅁ', y: 'ㅇ', r: 'ㄹ', w: 'ㅇ', v: 'ㅂ' };
  function syl(x, law) {
    var c = x.c, gl = '', on, v; if (/^(kw|gw)$/.test(c) || c === 'w' || c === 'f') gl = 'w'; else if (/y$/.test(c) || c === 'sh' && x.v !== 'i') gl = 'y'; if (c.length === 2 && /[wy]$/.test(c)) c = c[0];
    on = ON[c]; if (law && x.head) on = x.c === 't' && x.v !== 'a' && x.v !== 'e' && x.v !== 'o' ? on : { k: 'ㄱ', t: 'ㄷ', ch: 'ㅈ' }[c] || on;
    if (law && c === 'ts' && x.v === 'u') on = 'ㅆ';
    v = x.c === 'f' && x.v === 'u' ? 'ㅜ' : gl === 'w' ? { a: 'ㅘ', i: 'ㅟ', u: 'ㅜ', e: 'ㅞ', o: 'ㅝ' }[x.v] : gl === 'y' ? { a: 'ㅑ', i: 'ㅣ', u: 'ㅠ', e: 'ㅖ', o: 'ㅛ' }[x.v] : { a: 'ㅏ', i: 'ㅣ', u: /^(s|z|ts)$/.test(c) ? 'ㅡ' : 'ㅜ', e: 'ㅔ', o: 'ㅗ' }[x.v];
    return String.fromCharCode(0xac00 + CHO.indexOf(on) * 588 + JUNG.indexOf(v) * 28);
  }
  /* 문장부호는 우리 글에 맞게 */
  var PUN = { '、': ', ', '。': '. ', '！': '!', '？': '?', '　': ' ', '・': ' ', '，': ', ', '．': '. ', '「': '‘', '」': '’', '『': '“', '』': '”', '（': '(', '）': ')' };
  var tidy = function (s) { return s.replace(/ +([,.!?’”)])/g, '$1').replace(/([,.]) +(?=[’”)])/g, '$1').replace(/ {2,}/g, ' ').replace(/ +(\n|$)/g, '$1'); };
  /** law: 외래어 표기법, 아니면 들리는 대로 */
  function hangul(P, law) {
    var o = [], u = P.u;
    u.forEach(function (x, i) {
      var l = o.length - 1, n = u[i + 1], nc = n && n.t === 'k' ? n.c : null, z, ok = l >= 0 && /^[가-힣]$/.test(o[l]) && !((o[l].charCodeAt(0) - 0xac00) % 28);
      if (x.t === 'x') { o.push(x.bar ? (law ? '' : '-') : PUN[x.k] || x.k); return; } if (x.t === 'j') { o.push(x.k); return; }
      if (x.t === 'L') { if (law) { if (x.v === 'i' && u[i - 1].v === 'e') o.push('이'); } else o.push(x.v === 'i' && u[i - 1].v === 'i' ? '이' : '-'); return; }
      if (x.t === 'N' || x.t === 'Q') {
        z = x.t === 'N' ? (law ? 'ㄴ' : nc !== null && /^[mbp]/.test(nc) ? 'ㅁ' : nc !== null && /^([sztdnrj]|ch)/.test(nc) ? 'ㄴ' : 'ㅇ') : law || nc === null ? 'ㅅ' : /^[kg]/.test(nc) ? 'ㄱ' : /^[pb]/.test(nc) ? 'ㅂ' : 'ㅅ';
        if (ok) o[l] = String.fromCharCode(o[l].charCodeAt(0) + JONG[z]); else if (l >= 0 && o[l] === '-') o.push(z); else if (l < 0 || !/[가-힣ㄱ-ㅎ]$/.test(o[l]) || x.t === 'N') o.push(x.t === 'N' ? '응' : '읏'); return;
      }
      o.push(syl(x, law)); if (x.part && n && n.t !== 'x' && !n.part) o.push(' ');
    });
    return tidy(o.join('')).trim();
  }
  var MAC = { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' };
  var LP = { '、': ', ', '。': '. ', '！': '!', '？': '?', '　': ' ', '・': ' ', '，': ', ', '．': '. ', '「': '"', '」': '"', '『': '"', '』': '"', '（': '(', '）': ')' };
  /** 헵번식 로마자 */
  function romaji(P) {
    var o = '', u = P.u;
    u.forEach(function (x, i) {
      var n = u[i + 1], p = u[i - 1];
      if (x.t === 'x') o += x.bar ? '' : LP[x.k] || x.k; else if (x.t === 'j') o += x.k;
      else if (x.t === 'L') { if (x.bar) o = /[aiueo]$/.test(o) ? o.slice(0, -1) + MAC[o.slice(-1)] : o; else if (x.v === 'i') o += 'i'; else o = o.slice(0, -1) + MAC[p.v]; }
      else if (x.t === 'N') o += n && n.t === 'k' && !n.part && (!n.c || n.c === 'y') ? "n'" : 'n';
      else if (x.t === 'Q') o += n && n.t === 'k' && n.c ? (n.c === 'ch' ? 't' : n.c[0]) : '';
      else if (x.part) o = o.replace(/([^\s"(])$/, '$1 ') + x.c + x.v + (n && n.t !== 'x' ? ' ' : ''); else o += x.c + x.v;
    });
    return tidy(o).replace(/" ?([^"]*?) ?"/g, '"$1"').trim();
  }
  /** 자판으로 칠 때(/japanese-keyboard/ 에 그대로 치면 같은 가나) */
  var KEY = { 'ぢ': 'di', 'づ': 'du', 'を': 'wo', 'てぃ': 'thi', 'でぃ': 'dhi', 'とぅ': 'twu', 'どぅ': 'dwu' };
  function typed(P) {
    var u = P.u, small = function (c) { return c === 'ゎ' ? 'wa' : 'x' + T[c].join(''); };
    var one = function (x) { var h = K.hira(x.k), r; if (x.key) return x.key; if (KEY[h]) return KEY[h]; r = x.c + x.v; if (h.length === 1) return SM.indexOf(h) >= 0 ? small(h) : r; return K.conv(r, true) === h ? r : one({ k: h[0], c: T[h[0]][0], v: T[h[0]][1] }) + small(h[1]); };
    return tidy(u.map(function (x, i) {
      var n = u[i + 1]; if (x.t === 'x') return x.bar ? '-' : LP[x.k] || x.k; if (x.t === 'j') return x.k; if (x.t === 'L') return x.bar ? '-' : x.v;
      if (x.t === 'N') return n && (n.t === 'k' && /^([aiueoy]|n)/.test(one(n)) && !/^n/.test(one(n)) || n.t === 'L') ? "n'" : 'n'; if (x.t === 'Q') { var r = n && n.t === 'k' ? one(n)[0] : ''; return r && !/[aiueonx]/.test(r) ? r : 'xtsu'; } return one(x);
    }).join('')).trim();
  }
  /** 로마자 → 히라가나. 장음 부호(ō)와 wa·o·e 로 띄어 쓴 조사도 알아듣는다 */
  function fromRomaji(s) {
    s = String(s).toLowerCase().replace(/[’`´]/g, "'").replace(/(^|[^a-zāīūēō'])[ōô]/g, '$1oo').replace(/[ōô]/g, 'ou').replace(/[ūû]/g, 'uu').replace(/[āâ]/g, 'aa').replace(/[ēê]/g, 'ee').replace(/[īî]/g, 'ii').replace(/m(?=[bpm])/g, 'n');
    s = s.replace(/\bkonn?ichi ?wa\b/g, 'konnichiha').replace(/\bkonn?ban ?wa\b/g, 'konbanha').replace(/(\S\s+)wa(?=\s)/g, '$1ha').replace(/(\S\s+)o(?=\s)/g, '$1wo').replace(/(\S\s+)e(?=\s)/g, '$1he').replace(/l(?=l?[aiueo])/g, 'r');
    return K.conv(s, true);
  }
  /** 한 번에 — { kata, hira, ear, law, ro, key, … }. 읽을 가나가 없으면 null */
  function read(text, dic) {
    var s = String(text || '').trim(), rom = false, P;
    if (!/[\u3040-\u30ff\uff66-\uff9f\u3400-\u9fff々]/.test(s)) { if (!/[A-Za-z]/.test(s) || /[가-힣ㄱ-ㅣ]/.test(s)) return null; s = fromRomaji(s.replace(/([aiueon'])[^\saiueon']{1,2}$/i, function (m, a) { return /[a-z]$/i.test(m) ? a : m; })); rom = true; if (!/[\u3041-\u3096]/.test(s) || /^[A-Z]{2,6}$/.test(String(text).trim()) && /[a-z]/i.test(s + fromRomaji(String(text).trim()))) return null; }   /* 'ATM' 같은 줄임말은 읽지 않는다 — '아'로 나오던 것 (2026-12-26) */
    P = parse(s, dic); var k = P.u.map(function (x) { return x.k; }).join('');
    P.rom = rom; P.say = rom ? s : norm(s); P.hira = K.hira(k); P.kata = K.kata(k); P.ear = hangul(P, false); P.law = hangul(P, true); P.ro = romaji(P); P.key = typed(P); P.bad = rom && /[a-z]/i.test(s); P.any = P.u.some(function (x) { return x.t === 'k' || x.t === 'N' || x.t === 'Q'; });
    return P;
  }
  g.KanaRead = { read: read, norm: norm, fromRomaji: fromRomaji };
})(typeof window !== 'undefined' ? window : globalThis);
