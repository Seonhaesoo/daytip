/* 히라가나 퀴즈 (/kana-quiz/) · 쓰기 연습장 (/kana-practice/) — 2026-12-27. 글자는 build.mjs 의 오십음도 표를 그대로 받는다 */
import '../src/kanasheet.js';
export function kanaList(sets) {   /* [['base', GOJUON], …] → [[글자, 로마자, 한글, 묶음]] */
  return sets.flatMap(([name, rows]) => rows.flatMap((r) => { const [k, ro, ha] = r.split('|'), ks = k.includes(' ') ? k.split(' ') : [...k], rs = ro.split(' '), hs = ha.split(' '); return ks.map((c, i) => [c, rs[i], hs[i], name]).filter((x) => x[0] !== '_' && x[0] !== ''); }));
}
const ld = (abs, P, title, description, publisher, faq) => [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
const faqHtml = (faq, esc) => `<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>`;
const crumb = (url, t) => `<p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>${t}</p>`;

export function kanaQuizPage({ url, abs, esc, publisher }) {
  const P = '/kana-quiz/', title = '히라가나 퀴즈·가타카나 퀴즈 — 외웠는지 바로 확인하는 테스트', description = '히라가나와 가타카나를 얼마나 외웠는지 네 개 중 고르기로 확인해 보세요. 기본 46자부터 탁음·요음까지 고를 수 있고, 틀린 글자만 다시 풀 수 있어요.';
  const faq = [['히라가나는 며칠이면 외우나요?', '하루에 두 행(10자)씩 보면 닷새쯤이면 기본 46자를 한 번 훑습니다. 그다음부터는 새로 보는 것보다 틀린 글자만 다시 보는 편이 빠릅니다.'], ['어떤 글자를 가장 많이 헷갈리나요?', '히라가나는 ぬ와 め, ね·れ·わ, る와 ろ, さ와 ち가, 가타카나는 シ와 ツ, ソ와 ン이 자주 헷갈립니다. 표에서 구별하는 법을 볼 수 있습니다.']];
  const body = `<article class="kq">${crumb(url, '히라가나 퀴즈')}<h1 class="title">히라가나·가타카나 퀴즈</h1>
<p class="lead">글자를 보고 맞는 소리를 고르세요. 틀린 글자는 끝에 모아 드려요.</p>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('kind', '글자', [['hira', '히라가나'], ['kata', '가타카나'], ['mix', '섞어서']])}${seg('set', '범위', [['base', '기본 46자'], ['daku', '탁음·반탁음'], ['yoon', '요음'], ['all', '전부']])}${seg('dir', '방식', [['read', '글자 보고 소리'], ['pick', '소리 보고 글자']])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개'], ['999', '전부']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q" lang="ja"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div>
<div class="kq-end" hidden></div></div><noscript><p>퀴즈는 자바스크립트를 켜야 풀 수 있어요.</p></noscript>
${faqHtml(faq, esc)}
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/kana/')}">히라가나·가타카나 표 보고 듣기</a></li><li><a href="${url('/kana-practice/')}">히라가나 쓰기 연습장 인쇄</a></li><li><a href="${url('/japanese-course/')}">일본어 처음부터 배우기</a></li><li><a href="${url('/japanese-phrases/')}">일본어 기본 회화</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: ld(abs, P, title, description, publisher, faq) };
}
export function kanaPracticePage({ url, abs, esc, publisher, base }) {
  const P = '/kana-practice/', title = '히라가나 쓰기 연습장 인쇄 — 가타카나까지, A4 무료', description = '히라가나·가타카나 쓰기 연습장을 A4로 바로 인쇄하세요. 흐린 글자를 따라 쓴 다음 빈칸에 혼자 써 보는 연습지예요. 칸 크기를 고를 수 있고 PDF로도 저장돼요.';
  const faq = [['PDF로 저장하려면 어떻게 하나요?', '「인쇄하기」를 누르고 프린터 자리에서 「PDF로 저장」을 고르면 됩니다. 아이폰은 공유 단추에서 프린트를 고른 뒤 미리보기를 손가락 두 개로 벌리면 PDF가 됩니다.'], ['획순은 어떻게 익히나요?', '대체로 위에서 아래로, 왼쪽에서 오른쪽으로 씁니다. 가로획과 세로획이 만나면 가로획을 먼저 쓰는 글자가 많습니다. 정확한 순서는 교과서나 획순 사전에서 확인하세요.'], ['인쇄 글씨와 손글씨 모양이 달라요.', 'き·さ·ふ처럼 화면에서는 이어져 보여도 손으로 쓸 때는 떨어뜨려 쓰는 글자가 있습니다. 둘 다 같은 글자입니다.']];
  const body = `<article class="ks">${crumb(url, '쓰기 연습장')}<h1 class="title">히라가나·가타카나 쓰기 연습장</h1>
<p class="lead">흐린 글자를 따라 쓰고, 빈칸에 혼자 써 보세요. A4에 맞춰 나와요.</p>
<div class="card kq-box js-only" id="ks" hidden>${seg('kind', '글자', [['hira', '히라가나'], ['kata', '가타카나']])}${seg('size', '칸', [['big', '크게'], ['small', '작게, 많이']])}<button type="button" class="btn" id="ks-print">인쇄하기</button></div>
<script type="application/json" id="ks-data">${JSON.stringify(base)}</script>
<div id="ks-out">${globalThis.KanaSheet.html(base, 'hira', 'big')}</div>
${faqHtml(faq, esc)}
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/kana-quiz/')}">히라가나 퀴즈로 확인하기</a></li><li><a href="${url('/kana/')}">히라가나·가타카나 표 보고 듣기</a></li><li><a href="https://filecheop.com/form/">다른 A4 양식 (파일첩)</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: ld(abs, P, title, description, publisher, faq) };
}
