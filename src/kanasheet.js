/* 쓰기 연습장 — 빌드(첫 화면)와 브라우저(고르기)가 같은 함수를 쓴다 */
(function (g) {
  var SIZE = { big: [10, 3, 14], small: [15, 5, 20] };   /* 한 줄 칸 수, 따라 쓸 흐린 글자 수, 한 장 줄 수(A4) */
  var kata = function (s) { return s.replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }); };
  function html(list, kind, size) {
    var S = SIZE[size], o = '', i, name = kind === 'kata' ? '가타카나' : kind === 'hira' ? '히라가나' : kind, pages = Math.ceil(list.length / S[2]);
    for (i = 0; i < pages; i++) {
      o += '<section class="ks-page ' + size + '"><p class="ks-h"><b>' + name + ' 쓰기</b><span>' + (i + 1) + ' / ' + pages + '</span></p>' + list.slice(i * S[2], (i + 1) * S[2]).map(function (x) {
        var c = kind === 'kata' ? kata(x[0]) : x[0], r = '', j;
        for (j = 0; j < S[0]; j++) r += '<i' + (j === 0 ? ' class="m"' : j <= S[1] ? ' class="t"' : '') + '>' + (j <= S[1] ? (/[\u3400-\u9fff]/.test(c) ? '<b>' : '<b lang="ja">') + c + '</b>' : '') + (j === 0 ? '<small>' + x[2] + '</small>' : '') + '</i>';
        return '<div class="ks-r">' + r + '</div>';
      }).join('') + '</section>';
    }
    return o;
  }
  g.KanaSheet = { html: html, SIZE: SIZE };
  if (typeof document === 'undefined') return;
  var box = document.getElementById('ks'); if (!box) return;
  var list = JSON.parse(document.getElementById('ks-data').textContent), out = document.getElementById('ks-out'), st = { kind: 'hira', size: 'big' }, hz = box.getAttribute('data-name');
  if (hz) st.set = list[0][3];
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.id === 'ks-print') { window.print(); return; }
    st[b.getAttribute('data-o')] = b.getAttribute('data-v');
    Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    if (hz) { var on = box.querySelector('[data-o=set][aria-pressed=true]').textContent; out.innerHTML = html(list.filter(function (x) { return x[3] === st.set; }), on + ' ' + hz, st.size); }
    else out.innerHTML = html(list, st.kind, st.size);
  });
})(typeof window !== 'undefined' ? window : globalThis);
