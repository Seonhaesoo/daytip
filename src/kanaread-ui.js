(function () {
  var root = document.querySelector('.kr'), R = window.KanaRead; if (!root || !R) return;
  var t = root.querySelector('#kr'), err = root.querySelector('.err'), out = root.querySelector('.out'), tips = root.querySelector('.tips'), dic = JSON.parse(document.getElementById('kr-dic').textContent), cur = null, st = history.state && history.state.kr === 'law' ? 'law' : 'ear';
  var at = function (k) { return root.querySelector('[data-r="' + k + '"]'); };
  /* 안 바꾼 한자는 표시해서 보여 준다 */
  function put(el, s) { el.textContent = ''; s.split(/([\u3400-\u9fff々〆]+)/).forEach(function (x, i) { if (i % 2) { var m = document.createElement('mark'); m.lang = 'ja'; m.textContent = x; el.appendChild(m); } else if (x) el.appendChild(document.createTextNode(x)); }); }
  function tip(s) { var p = document.createElement('p'); p.textContent = s; tips.appendChild(p); }
  function draw() {
    var v = t.value, r = R.read(v, dic), ok = r && !r.bad, k;
    t.classList.toggle('long', v.length > 40);
    err.textContent = ok ? '' : !v.trim() ? '일본어를 넣어 주세요.' : /[가-힣ㄱ-ㅣ]/.test(v) ? '한글은 바꿀 수 없어요. 일본어나 로마자를 넣어 주세요.' : r ? '로마자로 쓴 일본어만 바꿀 수 있어요.' : '바꿀 일본어 글자가 없어요.';
    err.hidden = !!ok; out.hidden = !ok; cur = ok ? r : null; if (!ok) return;
    k = r[st]; put(at('ko'), k); at('ko').className = 'jk' + (k.length > 60 ? ' long' : k.length > 14 ? ' mid' : '');
    ['ro', 'hira', 'kata', 'key'].forEach(function (x) { put(at(x), r[x]); }); at('key').parentNode.hidden = r.rom || r.key === r.ro;
    root.querySelector('.play').setAttribute('data-say', r.say);
    root.querySelectorAll('.seg button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-s') === st)); });
    tips.textContent = '';
    if (r.left.length) tip('표시한 한자는 바꾸지 않았어요. 漢字(かんじ)처럼 뒤에 읽는 법을 적으면 읽어 드려요.');
    if (r.used.length) tip('이렇게 읽었어요: ' + r.used.map(function (x) { return x[0] + ' → ' + x[1]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).slice(0, 6).join(', '));
    if (r.wa || r.he) tip('조사로 쓴 ' + (r.wa ? 'は는 ‘와’' : '') + (r.wa && r.he ? ', ' : '') + (r.he ? 'へ는 ‘에’' : '') + '로 읽었어요.');
    if (r.ha) tip('は가 ‘~은/는’ 뜻이면 ‘와’로 읽으세요.');
    if (st === 'law' && r.odd) tip('ティ·ファ·ヴ 같은 소리는 대조표에 없어 소리대로 적었어요.');
  }
  t.addEventListener('input', draw); t.addEventListener('focus', function () { if (t.value === t.defaultValue) t.select(); });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'), s, done; if (!b) return;
    if (b.hasAttribute('data-s')) { st = b.getAttribute('data-s'); try { history.replaceState(Object.assign({}, history.state, { kr: st }), ''); } catch (x) { /* 그대로 */ } draw(); }
    else if (b.hasAttribute('data-w')) { t.value = b.getAttribute('data-w'); draw(); t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else if (b.hasAttribute('data-copy') && cur) {
      s = b.getAttribute('data-copy'); s = cur[s === 'ko' ? st : s]; done = function (x) { b.textContent = x; setTimeout(function () { b.textContent = '복사'; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(s).then(function () { done('복사했어요'); }, function () { done('길게 눌러 복사'); }); else done('길게 눌러 복사');
    }
  });
  window.addEventListener('pageshow', draw); draw();
})();
