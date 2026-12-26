/* 중국 30일 계산, 준비물 체크(이 기기에만 저장) */
(function () {
  Array.prototype.forEach.call(document.querySelectorAll('.tp .js-only'), function (e) { e.hidden = false; });
  var d = document.getElementById('cv-d');
  if (d) {
    var o = document.querySelector('.cv-o'), W = '일월화수목금토', END = Date.UTC(2028, 11, 31), f = function (t) { t = new Date(t); return t.getUTCFullYear() + '년 ' + (t.getUTCMonth() + 1) + '월 ' + t.getUTCDate() + '일(' + W[t.getUTCDay()] + ')'; };
    var run = function () {
      var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(d.value); if (!m) { o.textContent = ''; return; }
      var t = Date.UTC(+m[1], m[2] - 1, +m[3]);
      o.innerHTML = t > END ? '무비자는 2028년 12월 31일까지예요. 그 뒤는 아직 정해지지 않았어요.' : '<b>' + f(t + 30 * 864e5) + '</b>까지 나와야 해요.' + (t + 30 * 864e5 > END ? '<small>무비자 기간이 끝나는 2028년 12월 31일을 넘겨요. 떠나기 전에 대사관에 확인하세요.</small>' : '');
    };
    if (!d.value) { var n = new Date(Date.now() + 9 * 36e5); d.value = n.toISOString().slice(0, 10); }
    d.addEventListener('input', run); run();
  }
  var root = document.querySelector('.ck'); if (!root) return;
  var K = 'daytip-pack', st = { w: 'j', on: [] }, seg = root.querySelector('.ck-f'), num = root.querySelector('.ck-n b');
  try { var s = JSON.parse(localStorage.getItem(K)); if (s && Array.isArray(s.on)) st = { w: s.w === 'c' ? 'c' : 'j', on: s.on }; } catch (e) { /* 저장 못 하는 브라우저 */ }
  if (/[?&#]c\b/.test(location.search + location.hash)) st.w = 'c';
  var boxes = root.querySelectorAll('.ck-l input');
  function draw() {
    var all = 0, ok = 0;
    Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-w') === st.w); });
    Array.prototype.forEach.call(boxes, function (b) { var li = b.closest('li'), w = li.getAttribute('data-w'); li.hidden = !!w && w !== st.w; b.checked = st.on.indexOf(b.getAttribute('data-i')) >= 0; if (!li.hidden) { all++; if (b.checked) ok++; } });
    num.textContent = all + '개 가운데 ' + ok + '개 챙김';
    try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) { /* 그냥 둔다 */ }
  }
  seg.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; st.w = b.getAttribute('data-w'); draw(); });
  root.addEventListener('change', function (e) { var i = e.target.getAttribute('data-i'); if (i === null) return; st.on = st.on.filter(function (x) { return x !== i; }); if (e.target.checked) st.on.push(i); draw(); });
  document.getElementById('ck-r').addEventListener('click', function () { st.on = []; draw(); });
  document.getElementById('ck-p').addEventListener('click', function () { window.print(); });
  draw();
})();
