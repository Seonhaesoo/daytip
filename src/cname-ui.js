(function () {
  var root = document.querySelector('.cn'), C = window.CName; if (!root || !C) return;
  var $ = function (s) { return root.querySelector(s); }, inp = $('#cn'), err = $('.err'), out = $('.jr'), box = $('.pk'), intro = $('.intro'), pick = [], cur = null, last = '';
  function draw() {
    var v = inp.value.trim(); if (cur && /[ㄱ-ㅎㅏ-ㅣ]$/.test(v)) return;                        /* 글자를 치는 중 */
    var sp = v ? C.split(v) : null; if (v !== last) { pick = []; last = v; }
    var r = sp && C.make(sp, pick);
    var msg = !v ? '이름을 넣어 주세요.' : /[^가-힣\s]/.test(v) ? '한글로만 넣어 주세요.' : !sp ? '성과 이름을 함께 넣어 주세요. 이름은 세 글자까지예요.' : r.miss.length ? '‘' + r.miss.join('’, ‘') + '’에 맞는 한자가 아직 없어요. 순우리말 이름이라면 아래 설명을 봐 주세요.' : '';
    err.textContent = msg; err.hidden = !msg; out.hidden = box.hidden = intro.hidden = !!msg; if (msg) return;
    cur = r; $('.jk').textContent = r.sim; $('.cpy').textContent = r.py; $('.jh b').textContent = r.ko;
    $('.tr').textContent = r.han === r.sim ? '' : '한국·대만 글자로는 ' + r.han; $('.jr .play').setAttribute('data-say', r.sim);
    $('[data-o]').textContent = v + ((v.charCodeAt(v.length - 1) - 0xac00) % 28 ? '이라고' : '라고'); $('[data-n]').textContent = r.sim; $('[data-np]').textContent = r.py; $('[data-intro]').setAttribute('data-say', '你好，我叫' + r.sim + '。');
    box.innerHTML = '';
    r.parts.forEach(function (x, i) {
      var d = document.createElement('div'), t = document.createElement('b'), w = document.createElement('span'); d.className = 'pr'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', x.k + ' 한자'); t.textContent = x.k; d.appendChild(t); d.appendChild(w);
      x.list.forEach(function (c, j) { var b = document.createElement('button'), s = document.createElement('small'), h = document.createElement('i'); b.type = 'button'; h.lang = 'zh'; h.textContent = c.h; s.textContent = c.m; b.appendChild(h); b.appendChild(s); b.setAttribute('aria-pressed', String(j === (pick[i] || 0))); b.addEventListener('click', function () { pick[i] = j; draw(); var n = box.children[i + 1]; if (n) n.querySelectorAll('button')[j].focus(); }); w.appendChild(b); });
      box.appendChild(d);
    });
    var p = document.createElement('p'); p.className = 'pq'; p.textContent = '내 한자를 골라 주세요'; box.insertBefore(p, box.firstChild);
  }
  inp.addEventListener('input', draw); inp.addEventListener('focus', function () { inp.select(); });
  $('[data-copy]').addEventListener('click', function () {
    var b = this, done = function (t) { b.textContent = t; setTimeout(function () { b.textContent = '복사'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(cur.sim + ' ' + cur.py).then(function () { done('복사했어요'); }, function () { done('길게 눌러 복사하세요'); }); else done('길게 눌러 복사하세요');
  });
  draw();
})();
