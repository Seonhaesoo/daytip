/* 자기소개 만들기 화면 */
(function () {
  var box = document.getElementById('it'), I = window.Intro; if (!box || !I) return;
  var $ = function (s) { return box.querySelector(s); }, out = $('#it-o'), hj = $('#it-h'), st = { lang: 'ja', pick: [] }, name = '';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function draw() {
    var v = $('#it-n').value.trim(), typing = /[ㄱ-ㅎㅏ-ㅣ]/.test(v); if (typing) return;
    if (v !== name) { name = v; st.pick = []; }
    var age = parseInt($('#it-a').value, 10), o = { name: v, age: age >= 1 && age <= 99 ? age : 0, city: +$('#it-c').value, job: +$('#it-j').value, hob: +$('#it-b').value, pick: st.pick };
    var r = I.view(st.lang, o), lg = st.lang === 'ja' ? 'ja' : 'zh-CN', sp = st.lang === 'ja' ? 'ja-JP' : 'zh-CN', all = r.lines.map(function (x) { return x.w; }).join('\n');
    out.innerHTML = (r.miss ? '<p class="note">' + (st.lang === 'zh' ? '이 이름에 맞는 한자를 찾지 못해 이름 문장을 뺐어요. 성과 이름을 한글로 함께 넣어 주세요.' : '이름은 한글로 네 글자까지 넣어 주세요.') + '</p>' : '') +
      '<ol>' + r.lines.map(function (x) { return '<li><p class="w" lang="' + lg + '">' + esc(x.w) + '</p><p class="rd"><b>' + esc(x.han) + '</b><span>' + esc(x.read) + '</span></p><p class="ko">' + esc(x.ko) + '</p><button type="button" class="play tts" data-say="' + esc(x.w) + '" data-lang="' + sp + '" aria-label="듣기"></button></li>'; }).join('') + '</ol>' +
      '<p class="kq-btns"><button type="button" class="play tts" data-say="' + esc(all) + '" data-lang="' + sp + '">전체 듣기</button><button type="button" class="btn" data-all="' + esc(all) + '">전체 복사</button></p>';
    hj.innerHTML = r.parts && r.parts.some(function (p) { return p.list.length > 1; }) ? '<span>내 한자</span>' + r.parts.map(function (p, i) { return '<select data-i="' + i + '" aria-label="' + p.k + ' 한자">' + p.list.map(function (c, j) { return '<option value="' + j + '"' + (j === (st.pick[i] || 0) ? ' selected' : '') + '>' + c.h + ' ' + p.k + ' (' + c.m + ')</option>'; }).join('') + '</select>'; }).join('') : '';
    hj.hidden = !hj.innerHTML;
  }
  box.addEventListener('input', function (e) { if (e.target.hasAttribute('data-i')) { st.pick[+e.target.getAttribute('data-i')] = +e.target.value; } draw(); });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-o')) { st.lang = b.getAttribute('data-v'); Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); return; }
    if (!b.hasAttribute('data-all')) return;
    var say = function (s) { b.textContent = s; setTimeout(function () { b.textContent = '전체 복사'; }, 1500); };
    if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute('data-all')).then(function () { say('복사했어요'); }, function () { say('복사 못 함'); }); else say('복사 못 함');
  });
  draw();
})();
