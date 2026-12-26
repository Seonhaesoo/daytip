/* 동사 활용 화면 — 한자·가나·로마자·한국어 뜻으로 찾는다 */
(function () {
  var q = document.getElementById('jv-q'); if (!q) return;
  var out = document.getElementById('jv-o'), D = JSON.parse(document.getElementById('jv-d').textContent), J = window.JVerb;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function table(w, kana, ko) {
    var r = J.conj(w), k = kana && kana !== w ? J.conj(kana, r.g) : null;
    return '<p class="jv-h"><b lang="ja">' + esc(w) + '</b>' + (k ? '<span lang="ja">' + esc(kana) + '</span>' : '') + (ko ? '<span>' + esc(ko) + '</span>' : '') + '<em>' + r.name + '</em></p>' + (r.note ? '<p class="note">' + r.note + '</p>' : '') +
      '<table><tbody>' + r.rows.map(function (x) { var y = k && k.rows.filter(function (z) { return z[0] === x[0]; })[0]; return '<tr><th>' + x[0] + '<small>' + x[1] + '</small></th><td><b lang="ja">' + esc(x[2]) + '</b>' + (y && y[2] !== x[2] ? '<small lang="ja">' + esc(y[2]) + '</small>' : '') + '</td><td><button type="button" class="play tts" data-say="' + esc(x[2]) + '" data-lang="ja-JP" aria-label="' + x[0] + ' 듣기"></button></td></tr>'; }).join('') + '</tbody></table>';
  }
  var pick = function (l) { return '<p>어떤 동사인가요?</p><p class="jv-chips">' + l.map(function (x) { return '<button type="button" data-w="' + esc(x[0]) + '"><b lang="ja">' + esc(x[0]) + '</b> ' + esc(x[2]) + '</button>'; }).join('') + '</p>'; };
  function run() {
    var v = q.value.trim(); if (!v) { out.innerHTML = ''; return; }
    var h = D.filter(function (x) { return x[0] === v; });
    if (!h.length && /[가-힣]/.test(v)) { var n = v.replace(/\s/g, ''); h = D.filter(function (x) { return x[2].replace(/\([^)]*\)\s*/g, '').split(', ').some(function (m) { return m.replace(/\s/g, '') === n; }); }); if (!h.length) h = D.filter(function (x) { return x[2].indexOf(n) >= 0; }); if (!h.length) { out.innerHTML = '<p>표에 없는 뜻이에요. 일본어 기본형으로 넣어 보세요. 예: 食べる</p>'; return; } }
    if (!h.length) { if (/^[a-z]+$/i.test(v)) v = window.KanaKey.conv(v.toLowerCase(), true); h = D.filter(function (x) { return x[1] === v || x[0] === v; }); }
    if (h.length > 1) { out.innerHTML = pick(h); return; }
    if (h.length) { out.innerHTML = table(h[0][0], h[0][1], h[0][2]); return; }
    var r = J.conj(v);
    out.innerHTML = r ? (r.amb ? '<p class="note">같은 소리의 동사가 있어요: ' + r.amb.join(', ') + '. 한자로 넣으면 정확해요.</p>' : '') + table(v, '', '') : /(ます|ました|ない|て|た)$/.test(v) ? '<p>기본형으로 넣어 주세요. 食べます가 아니라 食べる예요.</p>' : '<p>う단(う・く・す・つ・ぬ・ぶ・む・る)으로 끝나는 기본형을 넣어 주세요. 예: 飲む</p>';
  }
  q.addEventListener('input', run);
  document.getElementById('jv').addEventListener('click', function (e) { var b = e.target.closest('[data-w]'); if (!b) return; q.value = b.getAttribute('data-w'); run(); });
  q.value = '食べる'; run();
})();
