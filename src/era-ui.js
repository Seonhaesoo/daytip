(function () {
  var root = document.querySelector('.er'), J = window.JEra; if (!root || !J) return;
  var $ = function (s) { return root.querySelector(s); }, y = $('#ey'), m = $('#em'), d = $('#ed'), es = $('#ee'), en = $('#en2');
  function days() { var c = new Date(Date.UTC(+y.value || 2000, +m.value || 1, 0)).getUTCDate(), v = d.value; while (d.options.length > c + 1) d.remove(d.options.length - 1); while (d.options.length < c + 1) d.add(new Option(d.options.length + '일', d.options.length)); d.value = v; if (d.selectedIndex < 0) d.value = ''; d.disabled = !m.value; if (!m.value) d.value = ''; }
  function a() {
    days(); var v = +y.value, r = !/^\d{4}$/.test(y.value.trim()) ? [] : m.value && d.value ? [J.ofDate(v, +m.value, +d.value)] : J.ofYear(v), good = v >= J.MIN && v <= J.MAX && r.length;
    /* 달만 골라도 그달 안에서 연호가 안 바뀌면 하나로 */
    if (good && m.value && !d.value && r.length > 1) { var s1 = J.ofDate(v, +m.value, 1), s2 = J.ofDate(v, +m.value, new Date(Date.UTC(v, +m.value, 0)).getUTCDate()); r = s1.e === s2.e ? [s1] : [s1, s2]; }
    $('.a .err').hidden = !!good; $('.a .err').textContent = good ? '' : J.MIN + '년부터 ' + J.MAX + '년까지 넣을 수 있어요.'; $('.a .out').hidden = !good; if (!good) return;
    var l = r[r.length - 1]; $('.a .jk').textContent = r.map(function (x) { return x.ja; }).join(' / '); $('.a .jh').textContent = r.map(function (x) { return x.ko; }).join(' / ') + ' · 줄여서 ' + r.map(function (x) { return x.ab; }).join(', ');
    $('.a .sub').textContent = r.length > 1 ? l.e.m + '월 ' + l.e.d + '일부터 ' + l.e.ko + '예요. 날짜를 고르면 하나로 나와요.' : ''; $('.a .play').setAttribute('data-say', l.ja);
  }
  function b() { var num = /^(元|원|원년)$/.test(en.value.trim()) ? 1 : +en.value.normalize('NFKC'), old = es.value === 'M' && num >= 1 && num <= 5, v = J.toYear(es.value, num), e = J.E.find(function (x) { return x.k === es.value; }); $('.b .jk').textContent = v ? v + '년' : old ? (1867 + num) + '년' : en.value ? '없는 해' : '–'; $('.b .jh').textContent = old ? '이때는 일본이 음력을 써서 날짜는 조금 어긋나요' : v ? (num === 1 ? e.ja + '元年(원년)이라고도 써요' : e.ja + num + '年') : en.value ? e.ko + '에는 그런 해가 없어요.' : '몇 년인지 넣어 주세요.'; }
  [y, m, d].forEach(function (x) { x.addEventListener('input', a); }); [es, en].forEach(function (x) { x.addEventListener('input', b); });
  addEventListener('pageshow', function () { a(); b(); }); a(); b();
})();
