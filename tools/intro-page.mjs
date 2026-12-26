/* 일본어·중국어 자기소개 만들기 (/self-introduction/) — 문장은 src/intro.js */
import '../src/kanakey.js';
import '../src/numbers.js';
import '../src/kanaread.js';
import '../src/jname.js';
import '../src/cname.js';
import '../src/intro.js';
export function introPage({ url, abs, esc, publisher }) {
  const I = globalThis.Intro, P = '/self-introduction/', opt = (l, on) => l.map((x, i) => `<option value="${i}"${i === on ? ' selected' : ''}>${x[0]}</option>`).join('');
  const title = '일본어 자기소개·중국어 자기소개 만들기 — 이름만 넣으면 문장 완성', description = '이름, 나이, 직업, 취미만 고르면 일본어와 중국어 자기소개가 완성돼요. 한글 발음과 병음, 듣기, 복사까지. 학생과 회사원 예문도 있어요.';
  const faq = [['일본어로 이름을 말할 때 です와 と申します는 어떻게 다른가요?', 'です는 편하게 이름을 말할 때, と申します는 처음 만난 사람이나 회사에서 정중하게 말할 때 씁니다. 둘 다 성만 말해도 괜찮습니다.'], ['중국어로 소개할 때 이름은 한국 발음 그대로 말하나요?', '한자 이름이 있으면 중국어 발음으로 읽는 것이 보통입니다. 한자가 없는 이름은 소리가 비슷한 글자를 골라 쓰거나 한국 발음 그대로 말합니다.'], ['나이를 꼭 말해야 하나요?', '일본과 중국 모두 처음 만난 자리에서는 나이를 빼도 자연스럽습니다. 면접이나 학교 발표에서만 넣어도 됩니다.'], ['면접에서는 무엇을 바꾸면 되나요?', '일본어는 끝을 どうぞよろしくお願いいたします로, 중국어는 처음을 各位好(여러분 안녕하십니까)로 바꾸면 더 정중합니다.']];
  const ex = [['대학생', { name: '이서연', city: 1, age: 21, job: 0, hob: 0 }], ['회사원', { name: '김민수', city: 0, age: 0, job: 3, hob: 4 }]];
  const show = (l, o) => `<div class="it-ex"><p lang="${l === 'ja' ? 'ja' : 'zh-CN'}">${I.view(l, o).lines.map((x) => esc(x.w)).join('<br>')}</p><p>${I.view(l, o).lines.map((x) => esc(x.han)).join('<br>')}</p></div>`;
  const body = `<article class="it"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>자기소개</p><h1 class="title">일본어·중국어 자기소개 만들기</h1>
<p class="lead">칸을 채우면 문장이 바로 나와요. 넣은 내용은 저장하지 않아요.</p>
<div class="card kq-box js-only" id="it" hidden><div class="seg" role="group" aria-label="언어"><button type="button" data-o="lang" data-v="ja" aria-pressed="true">일본어</button><button type="button" data-o="lang" data-v="zh" aria-pressed="false">중국어</button></div>
<div class="it-f"><label>이름<input id="it-n" type="text" value="김민수" maxlength="6" autocomplete="off"></label><label>나이<input id="it-a" type="number" min="1" max="99" value="21" inputmode="numeric" placeholder="빼도 돼요"></label><label>사는 곳<select id="it-c">${opt(I.CITY, 0)}<option value="-1">빼기</option></select></label><label>하는 일<select id="it-j">${opt(I.JOB, 0)}<option value="-1">빼기</option></select></label><label>취미<select id="it-b">${opt(I.HOB, 0)}<option value="-1">빼기</option></select></label></div>
<p class="it-h" id="it-h" hidden></p><p class="tts-note" hidden></p><div id="it-o" aria-live="polite"></div></div>
${[['ja', '일본어'], ['zh', '중국어']].map(([l, n]) => `<h2>${n} 자기소개 예문</h2>${ex.map(([t, o]) => `<h3>${t}</h3>${show(l, o)}`).join('')}`).join('')}
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/japanese-name/')}">내 이름 일본어로 바꾸기</a></li><li><a href="${url('/chinese-name/')}">내 이름 중국어로 바꾸기</a></li><li><a href="${url('/japanese-phrases/')}">일본어 기본 회화</a></li><li><a href="${url('/chinese-phrases/')}">중국어 기본 회화</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
