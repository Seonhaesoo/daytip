/* 속담 모음 (/proverbs/) — 자료는 proverbs.mjs, 찾기는 src/phrases.js, 퀴즈는 src/kanaquiz.js */
import { PROVERBS, WORLD } from './proverbs.mjs';
import { jaSay, pyHangul } from './words-page.mjs';
const all = PROVERBS.flatMap(([, , l]) => l), heads = all.map((x) => x[0]);
/* 앞말이 같은 것(누워서 …)은 한 문제에 같이 나오지 않게 번호를 준다 */
export const PROVERB_QUIZ = PROVERBS.flatMap(([k, , l]) => l.map(([a, b]) => [a, '', b, k, heads.filter((h) => h === a).length > 1 ? heads.indexOf(a) + 1 : 0]));
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
export function proverbsPage({ url, abs, esc, playBtn, publisher }) {
  const P = '/proverbs/', n = all.length, title = `속담 모음 ${n}개 — 뜻과 속담 퀴즈, 일본어·중국어 속담까지`, description = `자주 쓰는 우리 속담 ${n}개를 뜻과 함께 모았어요. 말, 노력, 사람 사이, 욕심, 실수처럼 상황별로 찾고, 뒷말 잇기 퀴즈로 확인해 보세요. 뜻이 통하는 일본어·중국어 속담도 발음과 함께 있어요.`;
  const faq = [
    ['속담과 사자성어는 어떻게 다른가요?', '속담은 예부터 입으로 전해 온 말로, 우리말 문장이나 구절로 되어 있습니다. 사자성어는 한자 네 글자로 된 말입니다. ‘고생 끝에 낙이 온다’와 고진감래처럼 뜻이 통하는 짝도 많습니다.'],
    ['‘금강산도 식후경’은 무슨 뜻인가요?', '아무리 좋은 구경도 배가 불러야 즐겁다는 뜻입니다. 일본에서는 비슷하게 花より団子(꽃보다 경단)라고 합니다.'],
    ['‘말 타면 경마 잡히고 싶다’의 경마는 무엇인가요?', '말을 끄는 고삐를 뜻하는 말입니다. 말을 타면 고삐를 잡고 끌어 줄 사람까지 두고 싶어진다는 뜻으로, 사람의 욕심이 끝없음을 가리킵니다. 말을 달려 겨루는 경마와는 다른 말입니다.'],
  ];
  const w = ([k, ja, yomi, zh, py]) => `<li><p class="pv-k">${k}</p><div class="pv-r"><p><small>일본어</small><b lang="ja">${ja}</b><span>${jaSay(yomi)}</span></p>${playBtn('', '듣기', { tts: true, say: ja, speech: 'ja-JP' })}</div>${zh ? `<div class="pv-r"><p><small>중국어</small><b lang="zh-CN">${zh}</b><span>${py}</span></p>${playBtn('', '듣기', { tts: true, say: zh, speech: 'zh-CN' })}</div>` : ''}</li>`;
  const body = `<article class="phrs idm pv"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>속담</p><h1 class="title">속담 모음 ${n}개</h1>
<p class="lead">낱말이나 뜻으로 찾고, 퀴즈로 뒷말을 이어 보세요.</p>
<div class="ph-find"><input id="ph-q" type="search" placeholder="예: 호랑이, 떡, 노력" aria-label="속담이나 뜻으로 찾기" autocomplete="off"></div>
<nav class="ph-nav" aria-label="바로 가기">${PROVERBS.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}<a href="#quiz">퀴즈</a><a href="#world">일본·중국 속담</a></nav>
<p id="ph-none" class="note" hidden>찾는 속담이 없어요. 짧게 줄여서 다시 넣어 보세요.</p>
${PROVERBS.map(([k, t, l]) => `<section id="${k}"><h2>${t}</h2><ul class="idm-l">${l.map(([a, b, m]) => `<li data-q="${esc((a + b + m + t).replace(/\s/g, ''))}"><b>${a} ${b}</b><p>${esc(m)}</p></li>`).join('')}</ul></section>`).join('\n')}
<h2 id="quiz">속담 퀴즈</h2>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('set', '묶음', [['all', '전부'], ...PROVERBS.map(([k, t]) => [k, t])])}${seg('dir', '방식', [['read', '뒷말 잇기'], ['pick', '앞말 찾기']])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개'], ['999', '전부']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div><div class="kq-end" hidden></div></div>
<h2 id="world">뜻이 통하는 일본·중국 속담</h2><p class="tts-note" hidden></p><ul class="pv-l">${WORLD.map(w).join('')}</ul>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/idiom-quiz/')}">사자성어 퀴즈</a></li><li><a href="${url('/idioms/')}">사자성어 모음</a></li><li><a href="${url('/japanese-phrases/')}">일본어 기본 회화</a></li><li><a href="${url('/chinese-phrases/')}">중국어 기본 회화</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
