(function () {
  var root = document.querySelector('.en'), E = window.EName; if (!root || !E) return;
  var $ = function (s) { return root.querySelector(s); }, inp = $('#en'), err = $('.err'), out = $('.jr'), box = $('.pk'), forms = $('.forms'), pick = [], sep = '', last = null;
  /* 외교부가 ‘부정적인 뜻’ 보기로 든 철자 */
  var BAD = { GANG: '폭력단', SIN: '죄', SUCK: '빨다', ILL: '병든', BUM: '부랑자', GUN: '총', KILL: '죽이다', NO: '아니', BIN: '쓰레기통', DUCK: '오리·녀석', BARK: '짖다' };
  function btn(txt, sub, on, go) { var b = document.createElement('button'), i = document.createElement('i'); b.type = 'button'; i.textContent = txt; b.appendChild(i); if (sub) { var s = document.createElement('small'); s.textContent = sub; b.appendChild(s); } b.setAttribute('aria-pressed', String(on)); b.addEventListener('click', go); return b; }
  function row(k, label) { var d = document.createElement('div'), t = document.createElement('b'), w = document.createElement('span'); d.className = 'pr'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', label); t.textContent = k; d.appendChild(t); d.appendChild(w); box.appendChild(d); return w; }
  function redraw(i, j) { draw(); var n = box.querySelectorAll('.pr')[i]; if (n) n.querySelectorAll('button')[j].focus(); }
  function draw() {
    var v = inp.value.trim(); if (last && /[ㄱ-ㅎㅏ-ㅣ]$/.test(v)) return;                       /* 글자를 치는 중 */
    var sp = v ? E.split(v) : null; if (v !== last) { pick = sp ? E.start(sp) : []; last = v; }
    var msg = !v ? '이름을 넣어 주세요.' : /[^가-힣\s]/.test(v) ? '한글로만 넣어 주세요.' : !sp ? '성과 이름을 함께 넣어 주세요.' : '';
    err.textContent = msg; err.hidden = !msg; out.hidden = box.hidden = forms.hidden = !!msg; if (msg) return;
    var r = E.make(sp, pick, sep), w = BAD[r.sur] ? r.sur : BAD[r.giv] ? r.giv : '';
    $('.jk').textContent = r.pass; $('.warn').textContent = w ? w + '은(는) 영어로 ‘' + BAD[w] + '’라는 뜻이 있어요. 다른 적기도 살펴보세요.' : '';
    ['pass', 'west', 'comma', 'sur', 'giv'].forEach(function (k) { $('[data-f="' + k + '"]').textContent = r[k]; });
    box.innerHTML = '';
    r.parts.forEach(function (x, i) { var w2 = row(x.k, x.k + ' 적기'); x.list.forEach(function (c, j) { w2.appendChild(btn(c.toUpperCase(), j ? '' : '표기법대로', j === (pick[i] || 0), function () { pick[i] = j; redraw(i, j); })); }); });
    if (sp.n.length > 1) { var ws = row('사이', '이름 붙이기'); [['', '붙여서', '원칙'], ['-', '붙임표', 'GIL-DONG'], [' ', '띄어서', 'GIL DONG']].forEach(function (o, j) { ws.appendChild(btn(o[1], o[2], sep === o[0], function () { sep = o[0]; redraw(r.parts.length, j); })); }); }
  }
  inp.addEventListener('input', draw); inp.addEventListener('focus', function () { inp.select(); });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cp]'); if (!b) return; var t = $('[data-f="' + b.getAttribute('data-cp') + '"]').textContent, done = function (x) { b.textContent = x; setTimeout(function () { b.textContent = '복사'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { done('복사했어요'); }, function () { done('직접 골라 복사하세요'); }); else done('직접 골라 복사하세요');
  });
  draw();
})();
