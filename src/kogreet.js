/* 연말·새해 인사말 — 보내는 때 고르기 (복사는 phrases.js) */
(function () {
  var f = document.querySelector('.kg-f'); if (!f) return;
  f.addEventListener('click', function (e) {
    var b = e.target.closest('button'), v; if (!b) return; v = b.getAttribute('data-f');
    Array.prototype.forEach.call(f.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    Array.prototype.forEach.call(document.querySelectorAll('.kg-l li[data-w]'), function (li) { li.hidden = !!v && li.getAttribute('data-w') !== v; });
  });
})();
