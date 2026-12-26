/* 한글 이름 → 영문(로마자) 이름 (2026-12-26). 브라우저와 시험(node tools/ename-test.mjs)이 같이 쓴다.
 * 기본: 국어의 로마자 표기법을 음절마다 적용(여권법 시행규칙 제2조의2 제1항). 뒤에 붙는 것은 흔히 보는 다른 적기 */
(function (g) {
  var I = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
  var V = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  var T = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
  function rom(ch) { var c = ch.charCodeAt(0) - 0xac00; return I[Math.floor(c / 588)] + V[Math.floor(c / 28) % 21] + T[c % 28]; }
  function table(t) { var o = {}; t.split(' ').forEach(function (x) { var a = x.split(':'); o[a[0]] = a[1].split(','); }); return o; }
  var S = table('김:kim 이:lee,yi 박:park,pak 최:choi 정:jung,chung 강:kang 조:cho 윤:yoon 장:chang 임:lim 오:oh 서:suh,seoh 신:shin 권:kwon 안:ahn 유:yoo,ryu 류:yoo 전:jun,chun 고:ko 문:moon 손:sohn 배:bai 백:paik,back 허:hur,huh 심:shim 노:noh,roh 곽:kwak 성:sung 주:joo 우:woo 구:koo,ku 나:ra,rha 진:chin 엄:um,uhm 원:won 천:chun 방:bang 공:kong 현:hyun 변:byun 염:yum 여:yeo 추:choo 석:suk 선:sun 설:sul 길:kil 기:ki 금:keum 경:kyung 국:kook 반:ban 표:pyo 명:myung 남궁:namgoong,namkung 제갈:jegal 선우:sunwoo 황보:hwangbo 독고:dokko');
  var N = table('가:ka 강:kang 건:kun 경:kyung,kyoung 관:kwan 광:kwang 교:kyo 구:koo,ku 국:kook 권:kwon 규:kyu 균:kyun 근:keun 기:ki 길:kil 덕:duk 두:doo 명:myung,myoung 무:moo 문:moon 미:mee 범:bum 별:byul 병:byung,byoung 빈:been 석:suk 선:sun 섭:sub 성:sung 수:soo 숙:sook 순:soon 슬:seul 시:shi 식:shik 신:shin 아:ah 언:un 연:youn 영:young 오:oh 옥:ock 용:yong 우:woo 욱:wook 운:woon 윤:yoon 은:eun 의:eui 이:yi 인:in 정:jung 제:jae 종:jong 주:joo 준:joon 중:joong 지:jee 철:chul 춘:choon 헌:hun 현:hyun 형:hyung 훈:hoon 희:hee');
  function list(base, more) { var o = [base]; (more || []).forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
  function word(w) { return w.split('').map(rom).join(''); }
  var TWO = ['남궁', '제갈', '선우', '황보', '독고', '사공', '서문', '동방'];
  function split(v) {
    v = v.trim(); if (!/^[가-힣]+(\s+[가-힣]+)*$/.test(v)) return null;
    var a = v.split(/\s+/), s, n; if (a.length > 1) { s = a[0]; n = a.slice(1).join(''); } else { s = v.length > 2 && TWO.indexOf(v.slice(0, 2)) >= 0 ? v.slice(0, 2) : v[0]; n = v.slice(s.length); }
    return s.length <= 2 && n && n.length <= 5 ? { s: s, n: n.split('') } : null;
  }
  /* 자리마다 고를 수 있는 적기. 첫째가 표기법대로 */
  function parts(sp) { return [{ k: sp.s, list: list(word(sp.s), S[sp.s]) }].concat(sp.n.map(function (k) { return { k: k, list: list(rom(k), N[k]) }; })); }
  /* 성은 표기법과 다른 쪽을 많이 쓰는 것(김 KIM, 이 LEE, 박 PARK 따위)이 있어 처음 고름을 따로 둔다 */
  var FIRST = { 김: 1, 이: 1, 박: 1, 최: 1, 강: 1, 신: 1, 오: 1, 권: 1, 우: 1, 노: 1 };
  function start(sp) { return [FIRST[sp.s] ? 1 : 0].concat(sp.n.map(function () { return 0; })); }
  function cap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }
  function make(sp, pick, sep) {
    var p = parts(sp), c = p.map(function (x, i) { return x.list[pick[i] || 0]; }), gi = c.slice(1), s = c[0];
    var G = sep === ' ' ? gi.map(cap).join(' ') : cap(gi.join(sep || ''));
    return { parts: p, pass: (s + ' ' + gi.join(sep || '')).toUpperCase(), sur: s.toUpperCase(), giv: gi.join(sep || '').toUpperCase(), west: G + ' ' + cap(s), east: cap(s) + ' ' + G, comma: cap(s) + ', ' + G };
  }
  g.EName = { rom: rom, split: split, parts: parts, start: start, make: make, S: S, N: N };
})(typeof window !== 'undefined' ? window : globalThis);
