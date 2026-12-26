/* 기본 회화 — 찾기와 복사 */
(function () {
  var root = document.querySelector('.phrs'); if (!root) return;
  var q = document.getElementById('ph-q'), none = document.getElementById('ph-none'), secs = root.querySelectorAll('section');
  if (q) q.addEventListener('input', function () {
    var v = q.value.replace(/\s/g, '').toLowerCase(), any = false;
    Array.prototype.forEach.call(secs, function (s) {
      var n = 0; Array.prototype.forEach.call(s.querySelectorAll('li'), function (li) { li.hidden = !!v && li.getAttribute('data-q').indexOf(v) < 0; if (!li.hidden) n++; });
      s.hidden = !n; if (n) any = true;
    });
    none.hidden = any;
  });
  root.addEventListener('click', function (e) {
    var hb = e.target.closest('[data-hide]'), cell = e.target.closest('.wd .ko,.wd .rd');
    if (hb) { var on = hb.getAttribute('aria-pressed') !== 'true'; hb.setAttribute('aria-pressed', on); root.classList.toggle('hide-' + hb.getAttribute('data-hide'), on); Array.prototype.forEach.call(root.querySelectorAll('.show'), function (x) { x.classList.remove('show'); }); return; }
    if (cell) { cell.classList.toggle('show'); return; }
    var b = e.target.closest('[data-copy]'); if (!b) return;
    var t = b.getAttribute('data-copy'), say = function (s) { b.textContent = s; setTimeout(function () { b.textContent = '복사'; }, 1500); };
    var old = function () { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (x) { ok = false; } a.remove(); say(ok ? '복사했어요' : '복사 못 함'); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { say('복사했어요'); }, old); else old();
  });
})();
