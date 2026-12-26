/* 사자성어 퀴즈 — 진행판과 문제지 */
(function () {
  var box = document.getElementById('iq'); if (!box) return;
  var ALL = JSON.parse(document.getElementById('iq-data').textContent), st = { mode: 'front', lv: 'easy', sec: '0' };
  var $ = function (s) { return box.querySelector(s); }, start = $('.iq-start'), play = $('.iq-play'), end = $('.iq-end'), bar = $('.iq-t'), qs = [], at = 0, ok = 0, wrong = [], timer = 0;
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  var cho = function (w) { return Array.from(w).map(function (c) { return CHO[Math.floor((c.charCodeAt(0) - 44032) / 588)]; }).join(' '); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var show = function (el) { clearTimeout(timer); [start, play, end].forEach(function (x) { x.hidden = x !== el; }); };
  function ask() {
    var q = qs[at], el = $('.iq-q'), m = $('.iq-m'); clearTimeout(timer);
    $('.iq-n').textContent = (at + 1) + '번째 · 맞힌 것 ' + ok;
    el.className = 'iq-q' + (st.mode === 'mean' ? ' long' : '');
    el.textContent = st.mode === 'front' ? q[0].slice(0, 2) + ' ○○' : st.mode === 'cho' ? cho(q[0]) : q[2];
    m.textContent = ''; $('.iq-show').hidden = false; $('.iq-j').hidden = true;
    bar.innerHTML = ''; bar.hidden = st.sec === '0';
    if (st.sec !== '0') { bar.innerHTML = '<i style="animation-duration:' + st.sec + 's"></i>'; timer = setTimeout(answer, st.sec * 1000); }
  }
  function answer() {
    var q = qs[at]; clearTimeout(timer); bar.innerHTML = '';
    $('.iq-q').className = 'iq-q'; $('.iq-q').textContent = q[0]; $('.iq-m').textContent = q[1] + ' · ' + q[2];
    $('.iq-show').hidden = true; $('.iq-j').hidden = false;
  }
  function finish() {
    show(end); if (!at) { show(start); return; }
    end.innerHTML = '<p class="kq-score"><b>' + ok + '</b> / ' + at + '</p>' + (wrong.length ? '<p>못 맞힌 말이에요.</p><ul class="kq-w">' + wrong.map(function (x) { return '<li><b>' + x[0] + '</b>' + x[2] + '</li>'; }).join('') + '</ul>' : '<p>모두 맞혔어요.</p>') + '<p class="kq-btns"><button type="button" class="btn" data-re>다시 하기</button></p>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-o')) { st[b.getAttribute('data-o')] = b.getAttribute('data-v'); Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); return; }
    if (b.classList.contains('iq-go')) { qs = mix(ALL.filter(function (x) { return st.lv === 'all' || x[3]; })); at = ok = 0; wrong = []; show(play); ask(); return; }
    if (b.classList.contains('iq-show')) { answer(); return; }
    if (b.hasAttribute('data-r')) { if (b.getAttribute('data-r') === '1') ok++; else wrong.push(qs[at]); at++; if (at < qs.length) ask(); else finish(); return; }
    if (b.classList.contains('kq-quit')) { finish(); return; }
    if (b.hasAttribute('data-re')) show(start);
  });
  document.getElementById('iq-new').addEventListener('click', function () {
    var l = mix(ALL.filter(function (x) { return st.lv === 'all' || x[3]; })).slice(0, 20);
    document.getElementById('iq-l').innerHTML = l.map(function (x) { return '<li><b>' + x[0].slice(0, 2) + '<i></i><i></i></b><span>' + x[2] + '</span></li>'; }).join('');
    document.getElementById('iq-a').innerHTML = l.map(function (x) { return '<li>' + x[0] + ' <span>' + x[1] + '</span></li>'; }).join('');
  });
  document.getElementById('iq-print').addEventListener('click', function () { var d = document.querySelector('.iq-d'), was = d.open; d.open = true; window.print(); d.open = was; });
})();
