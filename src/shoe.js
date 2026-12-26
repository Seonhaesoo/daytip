/* 신발 치수 바꾸기 */
(function () {
  var box = document.getElementById('shoe'); if (!box) return; box.hidden = false;
  var n = document.getElementById('sh-n'), o = box.querySelector('.tl-o');
  function run() {
    var v = +n.value; if (!(v >= 100 && v <= 350)) { o.innerHTML = '<p class="note">100부터 350 사이로 넣어 주세요.</p>'; return; }
    var c = Math.round((v / 5 - 10) * 2) / 2;
    o.innerHTML = '<div><small>우리나라</small><b>' + v + '</b></div><div><small>일본</small><b>' + (v / 10).toFixed(1) + 'cm</b></div><div><small>중국</small><b>' + c + '</b></div>';
  }
  n.addEventListener('input', run);
  box.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; n.value = Math.min(350, Math.max(100, (+n.value || 250) + +b.getAttribute('data-d'))); run(); });
  run();
})();
