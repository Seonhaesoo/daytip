/* 첫 화면 찾기 — 도구와 글 제목에서 찾는다. 목록(/find.json)은 칸을 누를 때 한 번만 받는다 */
(function () {
  var q = document.getElementById('hq'), out = document.getElementById('hq-o'), form = q && q.form; if (!q) return;
  var base = form.getAttribute('data-base'), list = null, asked = false;
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s·,.\-—]/g, '').normalize('NFC'); };
  var esc = function (s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function load() {
    if (asked) return; asked = true;
    fetch(base + '/find.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { list = j.map(function (x) { return { t: x[0], p: x[1], k: x[2], n: norm(x[0]), m: norm(x[0] + (x[3] || '')) }; }); draw(); }).catch(function () { asked = false; });
  }
  function hits() {
    var ws = q.value.trim().split(/\s+/).map(norm).filter(Boolean); if (!ws.length || !list) return [];
    return list.map(function (x) { var s = 0; if (!ws.every(function (w) { if (x.m.indexOf(w) < 0) return false; s += x.n.indexOf(w) >= 0 ? 2 : 1; return true; })) return null; return [s + (x.k === '도구' ? 3 : 0), x]; }).filter(Boolean).sort(function (a, b) { return b[0] - a[0]; }).slice(0, 8).map(function (a) { return a[1]; });
  }
  function draw() {
    var v = q.value.trim(); if (!v || !list) { out.innerHTML = ''; return; }
    var h = hits();
    out.innerHTML = h.length ? '<ul>' + h.map(function (x) { return '<li><a hre' + 'f="' + esc(base + x.p) + '"><small>' + esc(x.k) + '</small>' + esc(x.t) + '</a></li>'; }).join('') + '</ul>' : '<p>찾는 글이 없어요. 낱말 하나로 짧게 찾아보세요.</p>';
  }
  q.addEventListener('focus', load); q.addEventListener('input', function () { load(); draw(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); var h = hits(); if (h.length) location.href = base + h[0].p; });
})();
