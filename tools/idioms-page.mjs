/* 사자성어 모음 (/idioms/) — 자료는 idioms.mjs, 찾기는 src/phrases.js, 퀴즈는 src/kanaquiz.js */
import { IDIOMS, SAME, STORIES } from './idioms.mjs';
export const IDIOM_QUIZ = IDIOMS.flatMap(([k, , l]) => l.map(([w, h, m]) => [w, '', m, k, SAME.findIndex((s) => s.includes(w)) + 1]));
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
export function idiomsPage({ url, abs, esc, publisher }) {
  const P = '/idioms/', n = IDIOM_QUIZ.length, title = `사자성어 모음 ${n}개 — 뜻과 한자, 퀴즈`, description = `자주 쓰는 사자성어 ${n}개를 공부, 친구와 가족, 마음, 세상일, 말과 행동으로 나눴어요. 뜻으로도 찾을 수 있고, 퀴즈로 바로 확인할 수 있어요.`;
  const pick = (w) => { for (const [, , l] of IDIOMS) for (const x of l) if (x[0] === w) return x; throw new Error('사자성어 없음: ' + w); };
  const by = [['새해 다짐', ['초지일관', '유비무환', '일취월장', '칠전팔기']], ['친구에게', ['죽마고우', '관포지교', '동고동락', '이심전심']], ['부모님과 선생님께', ['각골난망', '결초보은', '청출어람', '반포지효']], ['응원할 때', ['고진감래', '대기만성', '전화위복', '우공이산']]];
  const faq = [['사자성어와 고사성어는 어떻게 다른가요?', '사자성어는 네 글자로 된 말이고, 고사성어는 옛이야기에서 나온 말입니다. 새옹지마처럼 둘 다인 말도 있고, 일석이조처럼 네 글자이지만 옛이야기와 관계없는 말도 있습니다.'], ['토사구팽의 앞 글자는 兎인가요, 兔인가요?', '같은 글자의 다른 모양입니다. 둘 다 토끼 토로 읽습니다.'], ['자강불식의 마지막 글자는 왜 식으로 읽나요?', '息은 쉴 식입니다. 스스로 힘쓰며 쉬지 않는다는 뜻이라 자강불식으로 읽습니다.']];
  const body = `<article class="phrs idm"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>사자성어</p><h1 class="title">사자성어 모음 ${n}개</h1>
<p class="lead">말이 떠오르지 않으면 뜻으로 찾아보세요.</p>
<div class="ph-find"><input id="ph-q" type="search" placeholder="예: 친구, 노력, 새옹지마" aria-label="사자성어나 뜻으로 찾기" autocomplete="off"></div>
<nav class="ph-nav" aria-label="바로 가기">${IDIOMS.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}<a href="#story">옛이야기</a><a href="#quiz">퀴즈</a></nav>
<p id="ph-none" class="note" hidden>찾는 말이 없어요. 짧게 줄여서 다시 넣어 보세요.</p>
${IDIOMS.map(([k, t, l]) => `<section id="${k}"><h2>${t}</h2><ul class="idm-l">${l.map(([w, h, m]) => `<li data-q="${esc((w + h + m + t).replace(/\s/g, ''))}"><b>${w}</b><span lang="ko">${h}</span><p>${esc(m)}</p></li>`).join('')}</ul></section>`).join('\n')}
<section id="story"><h2>많이 찾는 말의 옛이야기</h2><ul class="idm-l idm-s">${STORIES.map(([w, from, t]) => { const [, h, m] = pick(w); return `<li data-q="${esc((w + h + m + t).replace(/\s/g, ''))}"><b>${w}</b><span lang="ko">${h}</span><p class="idm-m">${esc(m)}</p><p>${esc(t)}</p><small>${esc(from)}</small></li>`; }).join('')}</ul></section>
<h2 id="when">이럴 때 쓰세요</h2><dl class="idm-w">${by.map(([t, l]) => `<dt>${t}</dt><dd>${l.map((w) => `${pick(w)[0]}(${pick(w)[1]})`).join(', ')}</dd>`).join('')}</dl>
<h2 id="quiz">사자성어 퀴즈</h2>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('set', '묶음', [['all', '전부'], ...IDIOMS.map(([k, t]) => [k, t])])}${seg('dir', '방식', [['pick', '뜻 보고 맞히기'], ['read', '말 보고 뜻']])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개'], ['999', '전부']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div><div class="kq-end" hidden></div></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/idiom-quiz/')}">앞 두 글자 보고 맞히는 사자성어 퀴즈</a></li><li><a href="${url('/proverbs/')}">속담 모음과 퀴즈</a></li><li><a href="${url('/cheonjamun/')}">천자문 1000자 뜻풀이</a></li><li><a href="${url('/hanja/')}">8급·7급 한자 150자</a></li><li><a href="${url('/chinese-phrases/')}">중국어 기본 회화</a></li><li><a href="${url('/kana-quiz/')}">히라가나 퀴즈</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
