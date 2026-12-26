/* 천자문 (/cheonjamun/) — 자료는 cheonjamun.mjs, 찾기는 src/phrases.js, 퀴즈는 src/kanaquiz.js, 연습장은 src/kanasheet.js */
import '../src/kanasheet.js';
import { CJ } from './cheonjamun.mjs';
const N = 25, PARTS = [0, 1, 2, 3, 4].map((i) => [`p${i + 1}`, `${i * 200 + 1}~${(i + 1) * 200}`, CJ.slice(i * N, (i + 1) * N)]);
/* 퀴즈·연습장이 함께 쓰는 꼴: [글자, '', 훈음, 묶음] */
export const CJ_DATA = PARTS.flatMap(([k, , l]) => l.flatMap((x) => x.h.map((c, i) => [c, '', x.hun[i], k])));
const SHEETS = Array.from({ length: 10 }, (_, i) => [`s${i + 1}`, `${i * 100 + 1}~${(i + 1) * 100}`]);
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
export function cheonjamunPage({ url, abs, esc, publisher }) {
  const P = '/cheonjamun/', title = '천자문 전체 1000자 — 순서대로 훈음과 뜻풀이, 쓰기 연습장', description = '하늘 천 땅 지부터 어조사 야까지, 천자문 1000자를 순서대로 실었어요. 글자마다 훈음이 있고 줄마다 뜻풀이가 있어요. 한자나 뜻으로 찾고, 연습장을 A4로 인쇄하고, 퀴즈로 외워 보세요.';
  const sheet = CJ_DATA.map((x, i) => [x[0], x[1], x[2], SHEETS[Math.floor(i / 100)][0]]);
  const faq = [
    ['천자문은 누가 지었나요?', '중국 양나라 때 주흥사가 무제의 명을 받아 지었습니다. 서로 다른 글자 1000자를 네 글자씩 250구로 엮었습니다. 하룻밤 사이에 짓느라 머리가 하얗게 셌다는 이야기가 있어 백수문이라고도 부릅니다.'],
    ['‘하늘 천 땅 지 검을 현 누를 황’은 무슨 뜻인가요?', '천자문의 첫 구 天地玄黃입니다. 하늘은 검고 땅은 누르다는 뜻입니다. 이어지는 宇宙洪荒은 우주가 넓고 거칠다는 뜻입니다.'],
    ['책마다 글자나 훈음이 조금 다른 까닭은요?', '오래 베껴 쓰고 새로 찍으면서 글자가 다른 판본이 여럿 생겼습니다. 훈도 옛말과 요즘 말이 섞여 있습니다. 이 쪽은 우리나라에서 많이 쓰는 글자와 요즘 훈음을 따랐습니다.'],
    ['천자문을 다 외우면 몇 급쯤 되나요?', '바로 급수로 바꾸기는 어렵습니다. 천자문에는 요즘 잘 안 쓰는 글자가 많고, 급수 시험은 자주 쓰는 글자부터 나오기 때문입니다. 시험이 목적이면 8급 한자부터 시작하는 편이 빠릅니다.'],
  ];
  let no = 0;
  const line = (x) => { no++; return `<li data-q="${esc((x.h.join('') + x.hun.join('') + x.r + x.m).replace(/\s/g, ''))}"><p class="cj-r"><i>${no}</i><b>${x.r}</b></p><div class="cj-h">${x.h.map((c, i) => `<span><b>${c}</b>${x.hun[i]}</span>`).join('')}</div><p class="cj-m">${esc(x.m)}</p></li>`; };
  const body = `<article class="phrs hz cj"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>천자문</p><h1 class="title">천자문 1000자</h1>
<p class="lead">순서대로 읽고, 인쇄해서 쓰고, 퀴즈로 확인하세요.</p>
<div class="ph-find"><input id="ph-q" type="search" placeholder="예: 하늘, 천지현황, 地" aria-label="한자, 음, 뜻으로 찾기" autocomplete="off"></div>
<nav class="ph-nav" aria-label="바로 가기">${PARTS.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}<a href="#quiz">퀴즈</a><a href="#sheet">쓰기 연습장</a></nav>
<p id="ph-none" class="note" hidden>찾는 말이 없어요. 짧게 줄여서 다시 넣어 보세요.</p>
${PARTS.map(([k, t, l]) => `<section id="${k}"><h2>${t.replace('~', '번째부터 ')}번째 글자</h2><ol class="cj-l">${l.map(line).join('')}</ol></section>`).join('\n')}
<h2 id="quiz">천자문 퀴즈</h2>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('set', '글자', [...PARTS.map(([k, t]) => [k, t]), ['all', '전부']])}${seg('dir', '방식', [['read', '한자 보고 훈음'], ['pick', '훈음 보고 한자']])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개'], ['50', '50개']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div><div class="kq-end" hidden></div></div>
<div class="ks" id="sheet"><h2>천자문 쓰기 연습장</h2>
<div class="card kq-box js-only" id="ks" data-name="천자문" hidden>${seg('set', '글자', SHEETS)}${seg('size', '칸', [['big', '크게'], ['small', '작게, 많이']])}<button type="button" class="btn" id="ks-print">인쇄하기</button></div>
<script type="application/json" id="ks-data">${JSON.stringify(sheet)}</script>
<div id="ks-out">${globalThis.KanaSheet.html(sheet.slice(0, 100), '1~100 천자문', 'big')}</div></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<p class="note">원문 확인: <a href="https://zh.wikisource.org/wiki/%E5%8D%83%E5%AD%97%E6%96%87" rel="noopener">위키문헌 千字文</a> · <a href="https://ko.wikipedia.org/wiki/%EC%B2%9C%EC%9E%90%EB%AC%B8" rel="noopener">위키백과 천자문</a></p>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/hanja/')}">8급·7급 한자 150자</a></li><li><a href="${url('/idioms/')}">사자성어 모음</a></li><li><a href="${url('/idiom-quiz/')}">사자성어 퀴즈</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
