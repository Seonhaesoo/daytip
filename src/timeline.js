/* 연도 → 세 나라 시대 */
(function () {
  var box = document.getElementById('tl'); if (!box) return; box.hidden = false;
  var D = JSON.parse(document.getElementById('tl-data').textContent), y = document.getElementById('tl-y'), e = document.getElementById('tl-e'), o = box.querySelector('.tl-o');
  function run() {
    var v = parseInt(y.value, 10); if (!v || v < 1) { o.innerHTML = ''; return; } v *= +e.value;
    o.innerHTML = D.map(function (n) {
      var hit = n[1].filter(function (x) { return x[1] <= v && v <= x[2]; });
      /* 바뀌는 해에는 앞 시대와 뒤 시대가 함께 나온다 */
      return '<div><small>' + n[0] + '</small>' + (hit.length ? hit.map(function (x) { return '<b>' + x[0] + '</b>'; }).join('') : '<b class="no">' + (v === 1335 || v === 1334 ? '겐무 신정' : v < 0 ? '나라가 서기 전이거나 기록이 드물어요' : '이름 붙은 시대 사이예요') + '</b>') + '</div>';
    }).join('');
  }
  y.addEventListener('input', run); e.addEventListener('change', run);
  box.addEventListener('click', function (ev) { var b = ev.target.closest('[data-y]'); if (!b) return; e.value = '1'; y.value = b.getAttribute('data-y'); run(); });
  run();
})();
