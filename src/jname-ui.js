(function () {
  var root = document.querySelector('.jn'), J = window.JName; if (!root || !J) return;
  var inp = root.querySelector('#jn'), err = root.querySelector('.err'), jr = root.querySelector('.jr'), intro = root.querySelector('.intro'), cur = '';
  function draw() {
    var v = inp.value.trim(), r = v ? J.name(v) : null;
    err.textContent = r ? '' : !v ? '이름을 넣어 주세요.' : /[^가-힣\s]/.test(v) ? '한글로만 넣어 주세요.' : '성과 이름을 합쳐 여섯 글자까지 넣을 수 있어요.';
    err.hidden = !!r; jr.hidden = !r; intro.hidden = !r; if (!r) return;
    cur = r.kana; var h = J.read(cur);
    root.querySelector('.jk').textContent = cur; root.querySelector('.jr .jh b').textContent = h; root.querySelector('.jr .play').setAttribute('data-say', cur);
    var ks = root.querySelector('.ks'); ks.innerHTML = '';
    (cur.match(/[^・][ァィェォャュョ]?/g) || []).forEach(function (k) { var li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('small'); b.lang = 'ja'; b.textContent = k; s.textContent = k === 'ン' ? '응' : k === 'ッ' ? '(멈춤)' : J.read(k); li.appendChild(b); li.appendChild(s); ks.appendChild(li); });
    root.querySelector('[data-n]').textContent = cur; root.querySelector('[data-h]').textContent = h; root.querySelector('[data-o]').textContent = v + ((v.charCodeAt(v.length - 1) - 0xac00) % 28 ? '이라고' : '라고'); root.querySelector('[data-intro]').setAttribute('data-say', cur + 'と申します。');
  }
  inp.addEventListener('input', draw); inp.addEventListener('focus', function () { inp.select(); });
  root.querySelector('[data-copy]').addEventListener('click', function () {
    var b = this, done = function (t) { b.textContent = t; setTimeout(function () { b.textContent = '복사'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(cur).then(function () { done('복사했어요'); }, function () { done('길게 눌러 복사하세요'); }); else done('길게 눌러 복사하세요');
  });
  draw();
})();
