(function () {
  var root = document.querySelector('.nums'), N = window.DayNum; if (!root || !N) return;
  Array.prototype.forEach.call(root.querySelectorAll('.js-only'), function (e) { e.hidden = false; });
  var conv = root.querySelector('.conv'), inp = root.querySelector('#nv'), err = conv.querySelector('.err'), kind = 'money';
  var START = { num: 1234, money: 1980, item: 3, people: 2, hour: 4, minute: 30, month: 9, day: 20, age: 20 };
  function put(box, r, say) {
    box.querySelector('.t').textContent = r.t; box.querySelector('.rd').textContent = r.r; box.querySelector('.n').textContent = r.n;
    var h = box.querySelector('.h'); if (h) h.textContent = r.h;
    box.querySelector('.play').setAttribute('data-say', say);
  }
  function draw() {
    var K = N.KINDS.filter(function (x) { return x[0] === kind; })[0], raw = inp.value.replace(/[,\s원엔개명시분월일살세]/g, ''), n = Number(raw);
    var bad = !raw ? '숫자를 넣어 주세요.' : !/^\d+$/.test(raw) ? '숫자만 넣어 주세요.' : n < K[2] || n > K[3] ? K[2].toLocaleString('ko-KR') + '부터 ' + K[3].toLocaleString('ko-KR') + '까지 넣을 수 있어요.' : '';
    err.textContent = bad; err.hidden = !bad; conv.querySelector('.res').hidden = !!bad;
    if (bad) return;
    var j = N.ja(kind, n), z = N.zh(kind, n);
    put(conv.querySelector('.r1'), j, j.r.replace(/ /g, '')); put(conv.querySelector('.r2'), z, z.t);
  }
  inp.addEventListener('input', draw); inp.addEventListener('focus', function () { inp.select(); });
  conv.querySelector('.kinds').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; kind = b.getAttribute('data-k');
    Array.prototype.forEach.call(conv.querySelectorAll('.kinds button'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    inp.value = START[kind]; draw();
  });
  draw();

  /* 듣고 맞히기 — 기계 음성이 없는 기기에서는 칸을 숨긴다 */
  var game = root.querySelector('.game'), ga = game.querySelector('#ga'), gm = game.querySelector('.gm'), lang = 'ja', cur = null, miss = 0, win = 0;
  if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') { game.hidden = true; return; }
  function voice() { return speechSynthesis.getVoices().filter(function (v) { return v.lang.replace('_', '-').toLowerCase().indexOf(lang) === 0; })[0]; }
  function next() { var p = lang === 'ja' ? [100, 150, 300, 480, 600, 800, 980, 1200, 1980, 3000, 3800, 8000, 10000, 12800] : [2, 5, 8, 12, 15, 22, 28, 35, 50, 68, 99, 105, 128, 200, 260, 1200]; var n; do { n = p[Math.floor(Math.random() * p.length)]; } while (n === cur); cur = n; miss = 0; }
  function speak() {
    if (cur === null) next();
    var u = new SpeechSynthesisUtterance(lang === 'ja' ? N.ja('money', cur).r.replace(/ /g, '') : N.zh('money', cur).t), v = voice();
    u.lang = lang === 'ja' ? 'ja-JP' : 'zh-CN'; u.rate = .85; if (v) u.voice = v;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
    if (speechSynthesis.getVoices().length && !v) gm.textContent = '이 기기에는 ' + (lang === 'ja' ? '일본어' : '중국어') + ' 음성이 없어서 소리가 안 날 수 있어요.';
    ga.focus();
  }
  function check() {
    var raw = ga.value.replace(/[,\s원엔]/g, ''); if (cur === null) { gm.textContent = '먼저 소리를 들어 보세요.'; return; } if (!raw) { gm.textContent = '들은 숫자를 넣어 주세요.'; return; }
    var r = lang === 'ja' ? N.ja('money', cur) : N.zh('money', cur), read = r.t + ' ' + r.r;
    if (Number(raw) === cur) { win++; gm.textContent = '맞았어요! ' + read + ' · ' + win + '개째. 다음 소리를 들어 보세요.'; ga.value = ''; next(); }
    else if (++miss < 2) gm.textContent = '아쉬워요. 한 번 더 들어 보세요.';
    else { gm.textContent = '정답은 ' + cur.toLocaleString('ko-KR') + ', ' + read; ga.value = ''; next(); }
  }
  game.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-g')) { lang = b.getAttribute('data-g'); cur = null; Array.prototype.forEach.call(game.querySelectorAll('[data-g]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); gm.textContent = '소리 듣기를 눌러 주세요.'; }
    else if (b.hasAttribute('data-play')) speak(); else if (b.hasAttribute('data-check')) check();
  });
  ga.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
})();
