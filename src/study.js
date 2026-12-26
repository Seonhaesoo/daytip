/* 데이팁 공부 도구 — 소리 재생(녹음 mp3 / 기계 음성), "공부했어요" 표시(localStorage), 단어장 찾기.
 * 프레임워크 없음. localStorage 가 막혀 있어도 페이지는 그대로 동작한다(표시만 저장되지 않음). */
(function () {
  'use strict';
  var KEY = 'daytip.done.v1';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* 저장 불가 — 무시 */ } }
  document.querySelectorAll('.js-only').forEach(function (x) { x.hidden = false; });

  /* ---------- 소리 ---------- */
  var player = null, cur = null;
  function stop() {
    if (player) { player.pause(); }
    if ('speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) { /* 무시 */ } }
    if (cur) { cur.classList.remove('playing'); cur = null; }
  }
  function note(el, msg) {
    var n = el.closest('[data-note-target]') ? document.querySelector(el.closest('[data-note-target]').getAttribute('data-note-target')) : document.querySelector('.tts-note');
    if (n) { n.textContent = msg; n.hidden = false; }
  }
  /* 같은 나라 음성을 먼저, 없으면 같은 언어. 홍콩 음성(광둥어)은 중국어로 치지 않는다 */
  function pickVoice(lang) {
    var list = 'speechSynthesis' in window && speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
    var code = function (x) { return (x.lang || '').replace('_', '-').toLowerCase(); }, want = lang.toLowerCase();
    return list.filter(function (x) { return code(x).indexOf(want) === 0; })[0]
      || list.filter(function (x) { return code(x).indexOf(want.slice(0, 2)) === 0 && !/^zh-(hk|mo|hant-hk)/.test(code(x)); })[0] || null;
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-src],[data-say]');
    if (!el) return;
    e.preventDefault();
    if (cur === el) { stop(); return; }
    stop();
    var src = el.getAttribute('data-src');
    if (src) {
      player = player || new Audio();
      player.src = src; cur = el; el.classList.add('playing');
      player.onended = stop; player.onerror = function () { stop(); note(el, '소리 파일을 불러오지 못했습니다.'); };
      var p = player.play(); if (p && p.catch) p.catch(stop);
      return;
    }
    var say = el.getAttribute('data-say');
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') { note(el, '이 브라우저는 기계 음성을 지원하지 않습니다. 녹음이 있는 글자만 들을 수 있습니다.'); return; }
    var u = new SpeechSynthesisUtterance(say);
    u.lang = el.getAttribute('data-lang') || 'ja-JP'; u.rate = 0.8;
    var voices = speechSynthesis.getVoices ? speechSynthesis.getVoices() : [];
    var v = pickVoice(u.lang);
    if (v) u.voice = v; else if (voices.length) note(el, u.lang.slice(0, 2) === 'ja' ? '이 기기에 일본어 음성이 없어 다른 음성으로 읽습니다.' : '이 기기에 중국어 음성이 없어 다른 음성으로 읽습니다.');
    cur = el; el.classList.add('playing');
    u.onend = stop; u.onerror = stop;
    speechSynthesis.speak(u);
  });

  /* 여행 회화 표의 듣기 단추 — 그 언어 음성이 있을 때만 보인다(음성 목록은 늦게 올 수 있다) */
  var says = document.querySelectorAll('[data-need-voice]');
  function showSays() { says.forEach(function (x) { x.hidden = !pickVoice(x.getAttribute('data-need-voice')); }); }
  if (says.length && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
    showSays();
    if (speechSynthesis.addEventListener) speechSynthesis.addEventListener('voiceschanged', showSays); else speechSynthesis.onvoiceschanged = showSays;
  }

  /* ---------- 공부했어요 ---------- */
  var done = load();
  function apply() {
    document.querySelectorAll('[data-done]').forEach(function (x) {
      var s = x.getAttribute('data-done'), on = !!done[s];
      if (x.type === 'checkbox') x.checked = on; else { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); x.textContent = on ? '공부했어요 ✓' : '공부했어요'; }
      var li = x.closest('.day'); if (li) li.classList.toggle('done', on);
    });
    document.querySelectorAll('[data-progress]').forEach(function (p) {
      var list = []; try { list = JSON.parse(p.getAttribute('data-progress')); } catch (e) { /* 무시 */ }
      var n = list.filter(function (s) { return done[s]; }).length;
      var el = p.querySelector('.n'); if (el) el.textContent = n;
      var bar = p.querySelector('.me'); if (bar) bar.style.width = (list.length ? Math.round(n / list.length * 100) : 0) + '%';
      p.classList.toggle('has-progress', n > 0);
    });
    document.querySelectorAll('[data-continue]').forEach(function (a) {
      var list = []; try { list = JSON.parse(a.getAttribute('data-continue')); } catch (e) { /* 무시 */ }
      var any = false, next = null;
      for (var i = 0; i < list.length; i++) { if (done[list[i][0]]) any = true; else if (!next) next = list[i]; }
      if (!any) return;   /* 아직 표시한 게 없으면 기본 링크(목차·첫 수업) 그대로 */
      if (next) { a.href = a.getAttribute('data-base') + next[0] + '/'; a.textContent = next[1] + ' 이어서 공부하기'; }
      else { a.textContent = '여기까지 다 봤어요 — 복습하기'; }
    });
  }
  document.addEventListener('change', function (e) {
    var x = e.target; if (!x.matches || !x.matches('input[data-done]')) return;
    var s = x.getAttribute('data-done'); if (x.checked) done[s] = Date.now(); else delete done[s];
    save(done); apply();
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-done]'); if (!b) return;
    var s = b.getAttribute('data-done'); if (done[s]) delete done[s]; else done[s] = Date.now();
    save(done); apply();
  });
  apply();

  /* ---------- 오늘의 복습 (단어장) ----------
   * 낱말 목록은 이 페이지의 .v 에서 읽는다. 기록: { "zh|你好": [단계, 다시 볼 날] } — 단계 0 은 몰랐던 낱말, 이 기기에만 저장 */
  var rv = document.querySelector('.rv');
  if (rv) {
    var RKEY = 'daytip.review.v1', GAP = [0, 1, 3, 7, 14, 30], SIZE = 10, rin = rv.querySelector('.rv-in'), home = rin.innerHTML;
    var rec = {}; try { rec = JSON.parse(localStorage.getItem(RKEY) || '{}') || {}; } catch (e) { /* 저장 불가 */ }
    var dayNo = function () { var d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
    var words = { zh: [], ja: [] }, seen = {};
    document.querySelectorAll('.vday').forEach(function (sec) {
      var l = sec.getAttribute('data-l'), a = sec.querySelector('h2 a'), slug = a ? a.getAttribute('href').replace(/\/$/, '').split('/').pop() : '';
      sec.querySelectorAll('.v').forEach(function (li) {
        var k = l + '|' + li.querySelector('.w').textContent;
        if (!seen[k]) { seen[k] = 1; words[l].push({ k: k, li: li, slug: slug, l: l }); }
      });
    });
    /* 몰랐던 낱말 → 다시 볼 날이 된 낱말 → 새 낱말(공부했어요 표시한 수업 먼저) → 나머지 */
    var pick = function (l) {
      var t = dayNo();
      var rank = function (w) { var r = rec[w.k]; return !r ? (done[w.slug] ? 2 : 3) : !r[0] ? 0 : r[1] <= t ? 1 : 4; };
      return words[l].map(function (w, i) { return { w: w, r: rank(w), d: (rec[w.k] || [0, 0])[1], i: i }; })
        .sort(function (a, b) { return a.r - b.r || a.d - b.d || a.i - b.i; }).slice(0, SIZE).map(function (x) { return x.w; });
    };
    var mk = function (tag, cls, txt) { var x = document.createElement(tag); if (cls) x.className = cls; if (txt != null) x.textContent = txt; return x; };
    var btn = function (txt, cls, fn) { var b = mk('button', 'btn' + (cls ? ' ' + cls : ''), txt); b.type = 'button'; b.addEventListener('click', fn); return b; };
    var showHome = function () {
      rin.innerHTML = home;
      var miss = { zh: 0, ja: 0 };
      Object.keys(rec).forEach(function (k) { if (seen[k] && !rec[k][0]) miss[k.slice(0, 2)]++; });
      rin.querySelectorAll('[data-rv]').forEach(function (b) {
        var l = b.getAttribute('data-rv');
        if (miss[l]) b.appendChild(mk('small', '', '몰랐던 낱말 ' + miss[l] + '개'));
        b.addEventListener('click', function () { start(pick(l), l); });
      });
    };
    var start = function (list, l) {
      var i = 0, missed = [];
      var ask = function () {
        stop();
        if (i >= list.length) { end(); return; }
        var w = list[i], word = w.li.querySelector('.w').cloneNode(true);
        rin.textContent = '';
        rin.appendChild(mk('p', 'rv-c', (i + 1) + ' / ' + list.length));
        word.className = 'rv-w'; rin.appendChild(word);
        var open = btn('뜻 보기', 'ghost', function () {
          var back = mk('div', 'rv-a'), r = w.li.querySelector('.r'), acts = w.li.querySelector('.acts');
          if (r) back.appendChild(mk('p', 'rv-r', r.textContent));
          back.appendChild(mk('p', 'rv-m', w.li.querySelector('.m').textContent));
          if (acts) { acts = acts.cloneNode(true); acts.querySelectorAll('.playing').forEach(function (x) { x.classList.remove('playing'); }); back.appendChild(acts); }
          var row = mk('p', 'rv-b'), yes = btn('알아요', '', function () { mark(w, true); });
          row.appendChild(btn('몰라요', 'ghost', function () { mark(w, false); })); row.appendChild(yes);
          open.parentNode.replaceWith(back, row); yes.focus({ preventScroll: true });
        });
        var p = mk('p', 'rv-b'); p.appendChild(open); rin.appendChild(p); open.focus({ preventScroll: true });
      };
      var mark = function (w, ok) {
        var b = ok ? Math.min(((rec[w.k] || [0])[0] || 0) + 1, GAP.length - 1) : 0;
        rec[w.k] = [b, dayNo() + GAP[b]];
        try { localStorage.setItem(RKEY, JSON.stringify(rec)); } catch (e) { /* 저장 불가 — 이번 복습은 그대로 된다 */ }
        if (!ok) missed.push(w);
        i++; ask();
      };
      var end = function () {
        rin.textContent = '';
        rin.appendChild(mk('p', 'rv-m', missed.length ? list.length + '개 중 ' + (list.length - missed.length) + '개를 알았습니다.' : list.length + '개를 모두 알았습니다.'));
        if (missed.length) {
          var ul = mk('ul', 'rv-l');
          missed.forEach(function (w) { var li = mk('li'), x = w.li.querySelector('.w').cloneNode(true); x.className = ''; li.appendChild(x); li.appendChild(mk('span', '', w.li.querySelector('.m').textContent)); ul.appendChild(li); });
          rin.appendChild(ul);
        }
        var row = mk('p', 'rv-b');
        if (missed.length) row.appendChild(btn('몰랐던 ' + missed.length + '개 다시 보기', '', function () { start(missed, l); }));
        row.appendChild(btn('10개 더', missed.length ? 'ghost' : '', function () { start(pick(l), l); }));
        row.appendChild(btn('그만하기', 'ghost', showHome));
        rin.appendChild(row); row.firstChild.focus({ preventScroll: true });
      };
      ask();
    };
    showHome();
  }

  /* ---------- 단어장 찾기 ---------- */
  var f = document.querySelector('.vfilter');
  if (f) {
    var q = f.querySelector('input[type=search]'), ls = f.querySelector('select[name=lang]'), ds = f.querySelector('select[name=day]');
    var cnt = document.querySelector('.vcount'), empty = document.querySelector('.vempty');
    function syncDays() {
      if (!ds || !ls) return;
      var lv = ls.value;
      ds.querySelectorAll('optgroup').forEach(function (g) { var show = !lv || g.getAttribute('data-l') === lv; g.hidden = !show; g.disabled = !show; });
      if (ds.selectedOptions[0] && ds.selectedOptions[0].parentNode.disabled) ds.value = '';
    }
    function run() {
      var t = (q && q.value || '').trim().toLowerCase(), lv = ls ? ls.value : '', dv = ds ? ds.value : '', n = 0;
      document.querySelectorAll('.vday').forEach(function (sec) {
        var okSec = (!lv || sec.getAttribute('data-l') === lv) && (!dv || (sec.getAttribute('data-l') + ':' + sec.getAttribute('data-d')) === dv), show = 0;
        sec.querySelectorAll('.v').forEach(function (li) {
          var ok = okSec && (!t || (li.getAttribute('data-q') || '').toLowerCase().indexOf(t) >= 0);
          li.hidden = !ok; if (ok) { show++; n++; }
        });
        sec.hidden = !show;
      });
      if (cnt) cnt.textContent = n;
      if (empty) empty.hidden = n > 0;
    }
    try { var m = /[?&]q=([^&]*)/.exec(location.search); if (m && q) q.value = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { /* 무시 */ }
    f.addEventListener('submit', function (e) { e.preventDefault(); run(); });
    f.addEventListener('input', run);
    f.addEventListener('change', function () { syncDays(); run(); });
    f.querySelectorAll('[data-reset]').forEach(function (b) { b.addEventListener('click', function () { if (q) q.value = ''; if (ls) ls.value = ''; if (ds) ds.value = ''; syncDays(); run(); }); });
    syncDays(); run();
  }
})();
