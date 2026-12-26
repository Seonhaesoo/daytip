/* 히라가나 퀴즈 */
(function () {
  var box = document.getElementById('kq'); if (!box) return;
  var ALL = JSON.parse(document.getElementById('kq-data').textContent), st = { kind: 'hira', set: 'base', dir: 'read', n: '10' };
  var first = box.querySelector('[data-o=set]'), hz = !box.querySelector('[data-o=kind]'); st.set = first.getAttribute('data-v'); st.dir = box.querySelector('[data-o=dir]').getAttribute('data-v');
  var $ = function (s) { return box.querySelector(s); }, start = $('.kq-start'), play = $('.kq-play'), end = $('.kq-end'), qs = [], at = 0, wrong = [], pool = [], locked = false;
  var kata = function (s) { return s.replace(/[\u3041-\u3096]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) + 96); }); };
  var mix = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var show = function (el) { [start, play, end].forEach(function (x) { x.hidden = x !== el; }); };
  var label = function (x) { return x[1] ? x[2] + ' (' + x[1] + ')' : x[2]; };
  function build() {
    pool = [];
    ALL.forEach(function (x) {
      if (st.set !== 'all' && x[3] !== st.set) return;
      if (st.kind !== 'kata') pool.push([x[0], x[1], x[2], 'h', x[4]]);
      if (st.kind !== 'hira') pool.push([kata(x[0]), x[1], x[2], 'k']);
    });
  }
  function begin(list) { qs = list; at = 0; wrong = []; show(play); ask(); }
  function ask() {
    var q = qs[at], seen = {}, opts = [q]; seen[label(q)] = 1; if (q[4]) seen['#' + q[4]] = 1; locked = false;
    /* 보기는 같은 종류 글자에서, 소리가 겹치지 않게(じ·ぢ) */
    mix(pool.filter(function (x) { return x[3] === q[3]; })).some(function (x) { if (!seen[label(x)] && !(x[4] && seen['#' + x[4]])) { seen[label(x)] = 1; opts.push(x); } return opts.length === 4; });
    $('.kq-n').textContent = (at + 1) + ' / ' + qs.length;
    var read = st.dir === 'read', el = $('.kq-q'); el.textContent = read ? q[0] : label(q); el.className = 'kq-q' + (read ? '' : ' ko'); el.lang = read && !hz ? 'ja' : 'ko';
    $('.kq-say').textContent = '';
    $('.kq-a').innerHTML = mix(opts).map(function (x) { return '<button type="button" data-k="' + x[0] + '"' + (read ? '' : ' class="big"' + (hz ? '' : ' lang="ja"')) + '>' + (read ? label(x) : x[0]) + '</button>'; }).join('');
  }
  function finish() {
    var ok = qs.length - wrong.length; show(end);
    end.innerHTML = '<p class="kq-score"><b>' + ok + '</b> / ' + qs.length + '</p><p>' + (wrong.length ? '틀린 글자예요. 한 번 더 보고 다시 풀어 보세요.' : '모두 맞혔어요. 범위를 넓혀 볼까요?') + '</p>' + (wrong.length ? '<ul class="kq-w">' + wrong.map(function (x) { return '<li><b' + (hz ? '' : ' lang="ja"') + '>' + x[0] + '</b>' + label(x) + '</li>'; }).join('') + '</ul>' : '') + '<p class="kq-btns">' + (wrong.length ? '<button type="button" class="btn" data-again="w">틀린 것만 다시</button>' : '') + '<button type="button" class="btn ghost" data-again="s">새로 풀기</button></p>';
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-o')) { st[b.getAttribute('data-o')] = b.getAttribute('data-v'); Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); return; }
    if (b.classList.contains('kq-go')) { build(); begin(mix(pool).slice(0, +st.n)); return; }
    if (b.classList.contains('kq-quit')) { show(start); return; }
    if (b.hasAttribute('data-again')) { if (b.getAttribute('data-again') === 'w') begin(mix(wrong)); else show(start); return; }
    if (!b.hasAttribute('data-k') || locked) return;
    locked = true;
    var q = qs[at], right = b.getAttribute('data-k') === q[0];
    Array.prototype.forEach.call($('.kq-a').children, function (x) { if (x.getAttribute('data-k') === q[0]) x.className += ' ok'; else if (x === b) x.className += ' no'; });
    if (!right) wrong.push(q);
    $('.kq-say').textContent = right ? '맞았어요' : (hz ? q[0] + (q[0].length > 1 ? ': ' : ' ') + label(q) : q[0] + '는 ' + label(q) + '예요');
    var mine = qs, now = at;
    setTimeout(function () { if (qs !== mine || at !== now || play.hidden) return; at++; if (at < qs.length) ask(); else finish(); }, right ? 550 : 1700);
  });
})();
