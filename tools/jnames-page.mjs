/* 일본 이름 모음 (/japanese-names/) — 자료 jnames.mjs, 뽑기 src/jpick.js, 찾기 src/phrases.js */
import './words-page.mjs';   /* KanaRead */
import { GIRL, BOY, SUR } from './jnames.mjs';
const law = (x) => x[3] || globalThis.KanaRead.read(x[1], {}).law;
const pack = (l) => l.map((x) => [x[0], x[1], law(x), x[2]]);
export const JNAMES = { g: pack(GIRL), b: pack(BOY), s: pack(SUR) };
export function jnamesPage({ url, abs, esc, publisher }) {
  const P = '/japanese-names/', title = '일본 이름 모음·생성기 — 여자 이름, 남자 이름, 일본 성씨와 뜻', description = `일본 여자 이름 ${GIRL.length}개, 남자 이름 ${BOY.length}개, 성씨 ${SUR.length}개를 한자, 읽는 법, 한글 표기, 뜻과 함께 모았어요. 버튼을 누르면 어울리는 일본 이름을 무작위로 뽑아 드려요.`;
  const faq = [['일본 이름은 성과 이름 중 무엇이 먼저인가요?', '한국처럼 성이 먼저입니다. 田中 美咲는 다나카가 성, 미사키가 이름입니다.'],
    ['처음 만난 사람은 어떻게 부르나요?', '성에 さん(상)을 붙여 田中さん(다나카 상)처럼 부릅니다. 이름만 부르는 것은 아주 친한 사이에서 합니다.'],
    ['같은 한자인데 왜 다르게 읽나요?', '일본 이름의 한자는 읽는 법이 여러 가지입니다. 大翔는 히로토로도, 하루토로도 읽습니다. 그래서 서류에는 읽는 법을 따로 적는 칸이 있습니다. 이 표에는 자주 쓰는 읽기를 하나씩 적었습니다.'],
    ['여자 이름 끝에 子가 많은 까닭은 무엇인가요?', '20세기 중반까지 여자 이름 끝에 子(코)를 붙이는 것이 흔했습니다. 게이코, 요코, 도모코가 그런 이름입니다. 요즘은 子가 없는 이름이 더 많습니다.'],
    ['다나카인가요, 타나카인가요?', '소리는 타나카에 가깝지만, 외래어 표기법은 낱말 첫머리의 か·た행을 ㄱ·ㄷ으로 적어 다나카가 됩니다. 이 표는 표기법을 따랐습니다.']];
  const li = (t) => (x) => `<li data-q="${esc((x[0] + x[1] + x[2] + x[3] + t).replace(/\s/g, ''))}"><b lang="ja">${x[0]}</b><span>${x[2]}</span><small><i lang="ja">${x[1]}</i>${esc(x[3])}</small><button type="button" class="play tts" data-say="${x[1]}" data-lang="ja-JP" aria-label="${x[2]} 듣기"></button></li>`;
  const sec = [['girl', '일본 여자 이름', JNAMES.g], ['boy', '일본 남자 이름', JNAMES.b], ['surname', '일본 성씨', JNAMES.s]];
  const body = `<article class="phrs jpn"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>일본 이름</p><h1 class="title">일본 이름 모음</h1>
<p class="lead">게임이나 소설에 쓸 이름을 뽑거나, 뜻으로 찾아보세요.</p>
<div class="card kq-box js-only" id="jp" hidden><div class="seg" role="group" aria-label="이름 고르기"><button type="button" data-v="g" aria-pressed="true">여자 이름</button><button type="button" data-v="b" aria-pressed="false">남자 이름</button></div><ul class="jpn-l" id="jp-o" aria-live="polite"></ul><p class="kq-btns"><button type="button" class="btn">다시 뽑기</button></p></div>
<p class="tts-note" hidden></p>
<div class="ph-find"><input id="ph-q" type="search" placeholder="예: 벚꽃, 하루토, 田中" aria-label="이름이나 뜻으로 찾기" autocomplete="off"></div>
<nav class="ph-nav" aria-label="바로 가기">${sec.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}</nav>
<p id="ph-none" class="note" hidden>찾는 이름이 없어요. 한 글자만 넣어 보세요.</p>
${sec.map(([k, t, l]) => `<section id="${k}"><h2>${t} ${l.length}개</h2><ul class="jpn-l">${l.map(li(t)).join('')}</ul></section>`).join('\n')}
<p class="note">뜻은 한자의 뜻을 옮긴 것이에요. 뜻이 비어 있는 성씨는 집안이나 땅 이름에서 온 것이라 글자로 풀지 않았어요.</p>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/japanese-name/')}">내 한글 이름 일본어로 쓰기</a></li><li><a href="${url('/self-introduction/')}">일본어 자기소개 만들기</a></li><li><a href="${url('/kana/')}">히라가나·가타카나 표</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
