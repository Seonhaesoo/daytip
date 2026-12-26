/* 일본 연호 변환 (/japanese-era/) — 계산은 src/era.js. 해가 바뀌면 맨 앞 보기도 저절로 바뀐다 */
import '../src/era.js';
const J = globalThis.JEra;
export function eraPage({ url, abs, esc, publisher }) {
  const now = new Date(Date.now() + 9 * 3600e3), Y = now.getUTCFullYear() + (now.getUTCMonth() === 11 ? 1 : 0), P = '/japanese-era/', cur = J.ofYear(Y)[0];
  const opt = (n, u) => `<option value="">${u}</option>` + Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${i + 1}${u}</option>`).join('');
  const rows = (a, b) => { let h = ''; for (let y = a; y >= b; y--) h += `<tr${y === Y ? ' class="me"' : ''}><th>${y}년</th><td lang="ja">${J.ofYear(y).map((x) => x.ja).join(' / ')}</td><td>${J.ofYear(y).map((x) => x.ko.replace('원년(1년)', '1년')).join(' / ')}</td></tr>`; return `<div class="tw"><table class="cmp"><thead><tr><th>서기</th><th>연호</th><th>읽기</th></tr></thead><tbody>${h}</tbody></table></div>`; };
  const dec = []; for (let t = Math.floor(Y / 10) * 10 - 10; t >= 1930; t -= 10) dec.push(`<details><summary>${t}년대</summary>${rows(t + 9, t)}</details>`);
  const faq = [
    [`${Y}년은 레이와 몇 년인가요?`, `레이와 ${cur.n}년(${cur.ja})입니다. 레이와는 서기에서 2018을 빼면 바로 나와요.`],
    ['외우기 쉬운 계산법이 있나요?', '레이와는 2018, 헤이세이는 1988, 쇼와는 1925를 더하면 서기가 됩니다. 쇼와 63년이면 63 + 1925 = 1988년이에요.'],
    ['2019년은 헤이세이인가요, 레이와인가요?', '4월 30일까지는 헤이세이 31년, 5월 1일부터 레이와 원년(1년)입니다. 1989년도 1월 7일까지 쇼와 64년, 1월 8일부터 헤이세이 원년이에요.'],
    ['R7.5.1 같은 날짜는 어떻게 읽나요?', `알파벳은 연호의 첫 글자예요. R은 레이와, H는 헤이세이, S는 쇼와라서 R7.5.1은 2025년 5월 1일입니다.`],
  ];
  const body = `<article class="chart er"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>연호 변환</p><h1 class="title">일본 연호 변환</h1>
<p class="lead chart-intro"><b>${Y}년은 레이와 ${cur.n}년</b>(<span lang="ja">${cur.ja}</span>)이에요.</p>
<div class="card jcard a"><h2 class="h">서기를 연호로</h2><div class="f"><label>연도<input id="ey" type="text" inputmode="numeric" maxlength="4" autocomplete="off" value="${Y}"></label><label>월<select id="em">${opt(12, '월')}</select></label><label>일<select id="ed" disabled>${opt(31, '일')}</select></label></div>
<p class="err" role="alert" hidden></p><div class="out"><p class="jk" lang="ja">${cur.ja}</p><p class="jh">${cur.ko} · 줄여서 ${cur.ab}</p><p class="sub"></p><div class="acts"><button type="button" class="play tts" data-say="${cur.ja}" data-lang="ja-JP">듣기</button></div></div></div>
<div class="card jcard b"><h2 class="h">연호를 서기로</h2><div class="f"><label>연호<select id="ee">${J.E.map((e) => `<option value="${e.k}"${e.k === 'S' ? ' selected' : ''}>${e.ko} ${e.ja}</option>`).join('')}</select></label><label>몇 년<input id="en2" type="text" inputmode="numeric" maxlength="2" autocomplete="off" value="63"></label></div><p class="jk">1988년</p><p class="jh" lang="ko">昭和63年</p></div>
<h2>연호가 바뀐 날</h2><div class="tw"><table class="cmp"><thead><tr><th>연호</th><th>시작한 날</th><th>더할 수</th></tr></thead><tbody>${J.E.slice(0, 4).map((e) => `<tr><th>${e.ko} <span lang="ja">${e.ja}</span></th><td>${e.y}년 ${e.m}월 ${e.d}일</td><td>+${e.y - 1}</td></tr>`).join('')}</tbody></table></div>
<h2>연도별 표</h2>${rows(Y + 1, Math.floor(Y / 10) * 10)}${dec.join('')}
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/numbers/')}">일본어 숫자·날짜 읽기</a></li><li><a href="${url('/japanese-name/')}">내 이름을 일본어로</a></li><li><a href="${url('/japanese-keyboard/')}">일본어 키보드</a></li></ul></article>`;
  const title = `일본 연호 변환 — ${Y}년은 레이와 ${cur.n}년, 헤이세이·쇼와 연도표`;
  const description = `${Y}년은 레이와 ${cur.n}년(${cur.ja})이에요. 레이와·헤이세이·쇼와를 서기로, 서기를 연호로 바꾸고 태어난 날짜로도 확인하세요.`;
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
