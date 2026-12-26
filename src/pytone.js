/* 병음 성조 붙이기 — ni3hao3 → nǐhǎo (2026-12-26). 브라우저와 시험(node tools/pytone-test.mjs)이 같이 쓴다 */
(function (g) {
  var M = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', 'ü': 'ǖǘǚǜ' };
  function one(s, n) {
    n = +n; s = s.replace(/u:|v/g, 'ü').replace(/U:|V/g, 'Ü'); if (n === 5 || n === 0) return s;
    var l = s.toLowerCase(), i = l.indexOf('a'); if (i < 0) i = l.indexOf('e'); if (i < 0 && l.indexOf('ou') >= 0) i = l.indexOf('o');
    if (i < 0) for (var k = l.length - 1; k >= 0; k--) if (M[l[k]]) { i = k; break; }
    if (i < 0) return s;
    var c = M[l[i]][n - 1]; return s.slice(0, i) + (s[i] !== l[i] ? c.toUpperCase() : c) + s.slice(i + 1);
  }
  g.PyTone = { conv: function (t) { return t.replace(/([A-Za-züÜ:]+)([0-5])/g, function (_, s, n) { return one(s, n); }); } };
  if (typeof document === 'undefined') return;
  var box = document.querySelector('.pyt'); if (!box) return; box.hidden = false;
  var inp = box.querySelector('input'), out = box.querySelector('output'), b = box.querySelector('[data-copy]');
  function draw() { out.textContent = g.PyTone.conv(inp.value); b.disabled = !inp.value; }
  inp.addEventListener('input', draw);
  b.addEventListener('click', function () { var done = function (s) { b.textContent = s; setTimeout(function () { b.textContent = '복사'; }, 1600); }; if (navigator.clipboard) navigator.clipboard.writeText(out.textContent).then(function () { done('복사했어요'); }, function () { done('길게 눌러 복사하세요'); }); else done('길게 눌러 복사하세요'); });
  draw();
})(typeof window !== 'undefined' ? window : globalThis);
