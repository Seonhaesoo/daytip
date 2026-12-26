(function () {
  var root = document.querySelector('.jn'), J = window.JName; if (!root || !J) return;
  var inp = root.querySelector('#jn'), err = root.querySelector('.err'), jr = root.querySelector('.jr'), intro = root.querySelector('.intro'), cur = '', last = null, only = false, tg = root.querySelector('[data-only]');
  var SUR = '김이박최정강조윤장임한오서신권황안송류전홍유고문양손배백허남심노하곽성차주우구민나진엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹은';
  function draw() {
    var v = inp.value.trim(); if (cur && /[ㄱ-ㅎㅏ-ㅣ]$/.test(v)) return;                        /* 글자를 치는 중 */
    if (v !== last) { last = v; only = /^[가-힣]{2}$/.test(v) && SUR.indexOf(v[0]) < 0; }
    var alone = v.length === 1 && SUR.indexOf(v) >= 0, r = v ? J.name(v, only) : null;
    if (r && alone) r = { kana: J.name(v + '민').a };                            /* 성만 넣으면 성으로 읽는다(김 → キム) */
    tg.hidden = !r || !/^[가-힣]{2,4}$/.test(v); tg.textContent = only ? '‘' + v[0] + '’가 성이라면 누르세요' : '성 없이 이름만 넣었다면 누르세요';
    err.textContent = r ? '' : !v ? '이름을 넣어 주세요.' : /[^가-힣\s]/.test(v) ? '한글로만 넣어 주세요.' : '이름은 네 글자까지 넣을 수 있어요.';
    err.hidden = !!r; jr.hidden = !r; intro.hidden = !r; if (!r) return;
    cur = r.kana; var h = J.read(cur);
    root.querySelector('.jk').textContent = cur; root.querySelector('.jr .jh b').textContent = h; root.querySelector('.jr .play').setAttribute('data-say', cur);
    var ks = root.querySelector('.ks'); ks.innerHTML = '';
    (cur.match(/[^・][ァィェォャュョ]?/g) || []).forEach(function (k) { var li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('small'); b.lang = 'ja'; b.textContent = k; s.textContent = k === 'ン' ? '응' : k === 'ッ' ? '(멈춤)' : J.read(k); li.appendChild(b); li.appendChild(s); ks.appendChild(li); });
    root.querySelector('[data-n]').textContent = cur; root.querySelector('[data-h]').textContent = h; root.querySelector('[data-o]').textContent = v + ((v.charCodeAt(v.length - 1) - 0xac00) % 28 ? '이라고' : '라고'); root.querySelector('[data-intro]').setAttribute('data-say', cur + 'と申します。');
  }
  tg.addEventListener('click', function () { only = !only; draw(); });
  inp.addEventListener('input', draw); inp.addEventListener('focus', function () { inp.select(); });
  root.querySelector('[data-copy]').addEventListener('click', function () {
    var b = this, done = function (t) { b.textContent = t; setTimeout(function () { b.textContent = '복사'; }, 1600); };
    if (navigator.clipboard) navigator.clipboard.writeText(cur).then(function () { done('복사했어요'); }, function () { done('길게 눌러 복사하세요'); }); else done('길게 눌러 복사하세요');
  });
  draw();
})();
