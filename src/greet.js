/* 새해 인사말 — 고르기, 복사, 카드 그림. 보내는 사람 이름은 화면에만 두고 어디에도 저장·전송하지 않는다 */
(function () {
  var root = document.querySelector('.greet'); if (!root) return;
  var pick = root.querySelector('.pick'), out = pick.querySelector('.out'), whenBox = pick.querySelector('.when'), maker = root.querySelector('.maker'), cv = maker.querySelector('canvas'), who = maker.querySelector('input');
  var WHEN = JSON.parse(document.getElementById('greet-when').textContent), YEAR = 2027;
  Array.prototype.forEach.call(root.querySelectorAll('.js-only'), function (e) { e.hidden = false; });
  /* 한국 시각으로 지금 쓸 말을 먼저 보여 준다 */
  var now = new Date(Date.now() + 9 * 36e5), before = now.getUTCFullYear() < YEAR, spring = !before && (now.getUTCMonth() === 1 || (now.getUTCMonth() === 0 && now.getUTCDate() > 20));
  var st = { lang: 'ja', when: before ? 'before' : 'after', who: 'close' };
  function press(box, v) { Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-k') === v); }); }
  function whens() {
    whenBox.innerHTML = '<div class="seg" role="group" aria-label="보내는 때">' + WHEN[st.lang].map(function (w) { return '<button type="button" data-k="' + w[0] + '">' + w[1] + '</button>'; }).join('') + '</div>';
    if (!WHEN[st.lang].some(function (w) { return w[0] === st.when; })) st.when = 'after';
    press(whenBox, st.when);
  }
  function show() {
    var li = root.querySelector('#' + st.lang + ' li[data-when="' + st.when + '"][data-who="' + st.who + '"]');
    out.innerHTML = li ? li.innerHTML : '';
  }
  var segs = pick.querySelectorAll('.seg'), langSeg = segs[0], whoSeg = pick.querySelector('.who');
  langSeg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.lang = b.getAttribute('data-k'); if (st.lang === 'zh' && spring) st.when = 'spring'; press(langSeg, st.lang); whens(); show(); });
  whoSeg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.who = b.getAttribute('data-k'); press(whoSeg, st.who); show(); });
  whenBox.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.when = b.getAttribute('data-k'); press(whenBox, st.when); show(); });
  whens(); show();

  function copy(t, b) {
    var done = function (ok) { var o = b.getAttribute('data-label') || b.textContent; b.setAttribute('data-label', o); b.textContent = ok ? '복사했어요' : '길게 눌러 복사하세요'; setTimeout(function () { b.textContent = o; }, 1600); };
    var old = function () { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* 무시 */ } a.remove(); done(ok); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { done(true); }, old); else old();
  }

  /* 카드 — 해와 산 */
  var THEMES = [['#b8402e', '#e8604a', '#f9d9a8', '#fff6e6'], ['#1f3a5f', '#2f5fa8', '#f4c95d', '#f5f8ff'], ['#2f5d4a', '#4b8a6d', '#f6d9a0', '#f4fbf4']], theme = 0, cur = null;
  function wrap(c, t, w) { var lines = [], l = ''; Array.from(t).forEach(function (ch) { if (c.measureText(l + ch).width > w && l && !/[。、！，]/.test(ch)) { lines.push(l); l = ch; } else l += ch; }); if (l) lines.push(l); return lines; }
  function draw() {
    if (!cur) return;
    var c = cv.getContext('2d'), T = THEMES[theme], F = cur.lang === 'ja' ? '"Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif' : '"Songti SC","SimSun","Noto Serif SC","Noto Serif CJK SC",serif';
    c.fillStyle = T[0]; c.fillRect(0, 0, 1080, 1080);
    c.fillStyle = T[2]; c.beginPath(); c.arc(540, 700, 250, 0, 7); c.fill();
    [[T[1], 800, [0, 860, 300, 690, 560, 850, 800, 720, 1080, 880]], ['rgba(0,0,0,.22)', 0, [0, 960, 260, 850, 520, 950, 820, 840, 1080, 970]]].forEach(function (m) { c.fillStyle = m[0]; c.beginPath(); c.moveTo(0, 1080); for (var i = 0; i < m[2].length; i += 2) c.lineTo(m[2][i], m[2][i + 1]); c.lineTo(1080, 1080); c.fill(); });
    c.textAlign = 'center'; c.fillStyle = T[3];
    c.font = '600 40px ' + F; c.fillText(String(YEAR), 540, 120);
    var size = cur.text.length < 10 ? 104 : cur.text.length < 26 ? 72 : 52, lines;
    do { c.font = '700 ' + size + 'px ' + F; lines = [].concat.apply([], cur.text.split(/(?<=[，。！])/).map(function (t) { return wrap(c, t, 900); })); size -= 4; } while (lines.length * size * 1.45 > 330 && size > 30);
    var lh = (size + 4) * 1.45, y = 310 - (lines.length - 1) * lh / 2;
    lines.forEach(function (l, i) { c.fillText(l, 540, y + i * lh); });
    var n = who.value.trim(); if (n) { c.font = '600 40px "Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif'; c.fillText(n, 540, 1015); }
    c.globalAlpha = .75; c.font = '24px sans-serif'; c.fillText('daytip.kr', 540, 1056); c.globalAlpha = 1;
  }
  who.addEventListener('input', draw);
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-copy')) copy(b.getAttribute('data-copy'), b);
    else if (b.hasAttribute('data-card')) {
      cur = { lang: b.getAttribute('data-card'), text: b.parentNode.querySelector('[data-copy]').getAttribute('data-copy') };
      maker.hidden = false; draw(); maker.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (b.hasAttribute('data-color')) { theme = (theme + 1) % THEMES.length; draw(); }
    else if (b.hasAttribute('data-save')) cv.toBlob(function (blob) {
      var f; try { f = new File([blob], 'new-year-card.png', { type: 'image/png' }); } catch (x) { /* 옛 브라우저 */ }
      if (f && navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { navigator.share({ files: [f] }).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'new-year-card.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000);
    }, 'image/png');
  });
})();
