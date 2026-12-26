(function () {
  var root = document.querySelector('.kk'), K = window.KanaKey, J = window.JName; if (!root || !K) return;
  var t = root.querySelector('#kt'), rd = root.querySelector('.krd'), kat = false, all = function (s) { return Array.prototype.slice.call(root.querySelectorAll(s)); };
  var touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  function show() {
    var v = t.value.trim();
    rd.textContent = v && !/[^\u3041-\u3096\u30a1-\u30f6ー、。？！\s]/.test(v) ? '읽기: ' + J.read(K.kata(v).replace(/(コンニチ|コンバン)ハ/g, '$1ワ')).replace(/ー/g, '-').replace(/、/g, ', ').replace(/。/g, '. ') : '';
    root.querySelector('.play').setAttribute('data-say', K.conv(v, true));
  }
  function type(end) {
    var at = t.selectionStart, a = t.value.slice(0, at), b = t.value.slice(at), n = K.conv(a, end), i = 0;
    if (n !== a) { while (i < a.length && a[i] === n[i]) i++; if (kat) n = n.slice(0, i) + K.kata(n.slice(i)); t.value = n + b; t.selectionStart = t.selectionEnd = n.length; }
    show();
  }
  function put(s) { var a = K.conv(t.value.slice(0, t.selectionStart), true), b = t.value.slice(t.selectionEnd); s = kat ? K.kata(s) : s; t.value = a + s + b; t.selectionStart = t.selectionEnd = a.length + s.length; if (!touch) t.focus(); show(); }
  t.addEventListener('input', function (e) { if (!e.isComposing) type(false); else show(); });
  t.addEventListener('compositionend', function () { type(false); });
  t.addEventListener('blur', function () { type(true); });
  root.addEventListener('mousedown', function (e) { if (e.target.closest('.keys button,.kfn button')) e.preventDefault(); });
  root.addEventListener('click', function (e) {
    var b = e.target.closest('button'), at, v; if (!b) return;
    if (b.hasAttribute('data-c')) put(b.getAttribute('data-c'));
    else if (b.hasAttribute('data-w')) { put(b.getAttribute('data-w')); t.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    else if (b.hasAttribute('data-turn') || b.hasAttribute('data-back')) {
      at = t.selectionStart; v = t.value; if (t.selectionEnd > at && b.hasAttribute('data-back')) { t.value = v.slice(0, at) + v.slice(t.selectionEnd); t.selectionStart = t.selectionEnd = at; show(); return; }
      if (!at) return; var c = b.hasAttribute('data-back') ? '' : K.turn(v[at - 1]);
      t.value = v.slice(0, at - 1) + c + v.slice(at); t.selectionStart = t.selectionEnd = at - 1 + c.length; show();
    } else if (b.hasAttribute('data-m')) {
      kat = b.getAttribute('data-m') === 'k'; all('.kmode button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      all('.keys button').forEach(function (x) { var c = x.getAttribute('data-c'); x.textContent = kat ? K.kata(c) : c; });
      v = K.conv(t.value, true); t.value = kat ? K.kata(v) : K.hira(v); show();
    } else if (b.hasAttribute('data-clear')) { t.value = ''; show(); if (!touch) t.focus(); }
    else if (b.hasAttribute('data-copy')) {
      type(true); if (!t.value) return; var done = function (s) { b.textContent = s; setTimeout(function () { b.textContent = '복사'; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(t.value).then(function () { done('복사했어요'); }, function () { t.select(); done('길게 눌러 복사하세요'); }); else { t.select(); done('길게 눌러 복사하세요'); }
    }
  });
  show();
})();
