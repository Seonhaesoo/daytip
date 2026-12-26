/* 일본 이름 뽑기 */
(function () {
  var box = document.getElementById('jp'); if (!box) return;
  var D = JSON.parse(document.getElementById('jp-data').textContent), sex = 'g', out = document.getElementById('jp-o'), last = '';
  var one = function (l) { return l[Math.floor(Math.random() * l.length)]; };
  function draw() {
    var h = '', seen = {}, n = 0;
    while (n < 4) {
      var s = one(D.s), g = one(D[sex]), k = s[0] + g[0]; if (seen[g[0]] || seen[s[0]] || k === last) continue; seen[g[0]] = seen[s[0]] = 1; n++; last = k;
      h += '<li><b lang="ja">' + s[0] + ' ' + g[0] + '</b><span>' + s[2] + ' ' + g[2] + '</span><small><i lang="ja">' + s[1] + ' ' + g[1] + '</i>' + g[3] + '</small><button type="button" class="play tts" data-say="' + s[1] + ' ' + g[1] + '" data-lang="ja-JP" aria-label="' + s[2] + ' ' + g[2] + ' 듣기"></button></li>';
    }
    out.innerHTML = h;
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.classList.contains('tts')) return;
    if (b.hasAttribute('data-v')) { sex = b.getAttribute('data-v'); Array.prototype.forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); }
    draw();
  });
  draw();
})();
