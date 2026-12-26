/* 일본어 숫자 (/japanese-numbers/) · 중국어 숫자 (/chinese-numbers/) — 1~100 표와 퀴즈. 읽는 규칙은 src/numbers.js */
import '../src/numbers.js';
import { pySay } from './words-page.mjs';
const N = globalThis.DayNum, range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const row = { ja: (k, n) => { const j = N.ja(k, n); return { say: j.r.replace(/ /g, ''), w: j.r.replace(/ /g, ''), ko: j.h.replace(/ /g, '') }; }, zh: (k, n) => { const z = N.zh(k, n); return { say: z.t, w: z.t, rd: z.r, ko: pySay(z.r).replace(/ /g, '') }; } };
/* 퀴즈: [읽기, '', 숫자, 묶음] */
export const numQuiz = (l) => range(1, 100).map((n) => { const r = row[l]('num', n); return [r.w, '', String(n), n <= 10 ? 'a' : 'b']; });
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
export function numTablePage(l, { url, abs, esc, publisher }) {
  const ja = l === 'ja', L = ja ? '일본어' : '중국어', P = ja ? '/japanese-numbers/' : '/chinese-numbers/', sp = ja ? 'ja-JP' : 'zh-CN', lang = ja ? 'ja' : 'zh-CN';
  const cell = (k, n, label) => { const r = row[l](k, n); return `<li><button type="button" data-say="${esc(r.say)}" data-lang="${sp}"><i>${label ?? n}</i><b lang="${lang}">${r.w}</b>${r.rd ? `<span>${r.rd}</span>` : ''}<small>${r.ko}</small></button></li>`; };
  const grid = (k, list, f) => `<ol class="nm-g">${list.map((n) => cell(k, n, f ? f(n) : undefined)).join('')}</ol>`;
  const comma = (n) => n.toLocaleString('ko-KR'), big = [200, 300, 400, 500, 600, 700, 800, 900, 1000, 2000, 3000, 8000, 10000, 100000, 1000000, 10000000, 100000000];
  const title = ja ? '일본어 숫자 1부터 100까지 — 읽는 법과 한글 발음, 만·억까지' : '중국어 숫자 1부터 100까지 — 한자, 병음, 한글 발음과 숫자의 뜻';
  const description = ja ? '일본어 숫자 1부터 100까지를 히라가나와 한글 발음으로 정리한 표예요. 누르면 소리가 나요. 하나 둘 셋(ひとつ ふたつ), 백·천·만, 숫자 퀴즈도 있어요.' : '중국어 숫자 1부터 100까지를 한자, 병음, 한글 발음으로 정리한 표예요. 누르면 소리가 나요. 손가락 숫자, 520·1314 같은 숫자의 뜻, 퀴즈도 있어요.';
  const only = ja
    ? `<section id="count"><h2>하나, 둘, 셋</h2><p>물건을 셀 때는 이렇게 말해요. 식당에서 두 개는 ふたつ예요.</p>${grid('item', range(1, 10), (n) => ['하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉', '열'][n - 1])}</section>`
    : `<section id="hand"><h2>손가락 숫자 6부터 10까지</h2><p>중국에서는 한 손으로 10까지 나타내요. 1부터 5까지는 우리와 같아요.</p><table class="cmp"><tbody><tr><th>6</th><td>엄지와 새끼손가락만 펴요. 우리의 전화 모양과 같아요</td></tr><tr><th>7</th><td>엄지, 검지, 중지 끝을 모아요</td></tr><tr><th>8</th><td>엄지와 검지를 펴요. 우리의 총 모양과 같아요</td></tr><tr><th>9</th><td>검지를 갈고리처럼 구부려요</td></tr><tr><th>10</th><td>주먹을 쥐거나, 두 검지를 십자로 겹쳐요</td></tr></tbody></table><p class="note">지역에 따라 조금씩 달라요.</p></section>
<section id="mean"><h2>숫자에 담긴 뜻</h2><table class="cmp"><thead><tr><th>숫자</th><th>뜻</th><th>까닭</th></tr></thead><tbody>${[['520', '사랑해', '我爱你(wǒ ài nǐ)와 소리가 비슷해요. 5월 20일은 고백하는 날로 통해요'], ['1314', '평생', '一生一世(yì shēng yí shì)와 소리가 비슷해요'], ['88', '안녕, 잘 가', '八八(bā bā)이 바이바이처럼 들려요. 채팅에서 써요'], ['666', '대단하다', '잘한다는 뜻의 溜(liù)와 소리가 같아요'], ['8', '돈을 번다', '发(fā)와 소리가 비슷해서 가장 좋아하는 숫자예요'], ['4', '피하는 숫자', '死(sǐ, 죽다)와 소리가 비슷해요'], ['250', '바보', '二百五(èr bǎi wǔ)는 모자란 사람을 놀리는 말이라, 선물 금액으로는 피해요']].map((r) => `<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></section>`;
  const faq = ja ? [
    ['일본어로 4, 7, 9는 어떻게 읽나요?', '4는 よん·し, 7은 なな·しち, 9는 きゅう·く로 두 가지씩 읽습니다. 숫자만 셀 때는 よん, なな, きゅう를 쓰면 무난합니다. 4시(よじ), 7시(しちじ), 9시(くじ)처럼 정해진 말은 따로 외우세요.'],
    ['일본어 숫자 20은 はたち인가요?', '숫자 20은 にじゅう이고, はたち는 스무 살을 뜻합니다. 20일은 はつか라고 읽습니다.'],
    ['100과 1,000에는 왜 いち를 안 붙이나요?', '우리말에서 일백, 일천보다 백, 천이라고 하는 것과 같습니다. 다만 10,000은 まん이 아니라 いちまん이라고 합니다.'],
    ['300, 600, 800은 왜 소리가 다른가요?', '앞 숫자의 끝소리와 이어지면서 바뀝니다. 300은 さんびゃく, 600은 ろっぴゃく, 800은 はっぴゃく입니다. 3,000은 さんぜん, 8,000은 はっせん입니다.'],
  ] : [
    ['二과 两은 어떻게 다른가요?', '숫자를 읽거나 차례를 말할 때는 二, 개수를 셀 때는 两을 씁니다. 두 개는 两个, 두 시는 两点, 2일은 二号입니다.'],
    ['중국어로 전화번호의 1은 어떻게 읽나요?', '전화번호나 방 번호에서는 1을 yāo라고 읽습니다. 7(qī)과 헷갈리지 않게 하려는 것입니다.'],
    ['101은 어떻게 읽나요?', '一百零一입니다. 가운데 0은 零으로 한 번 읽어 줍니다. 110은 一百一十, 또는 줄여서 一百一이라고 합니다.'],
    ['계약서에는 왜 다른 한자를 쓰나요?', '一, 二, 三은 획을 더해 고치기 쉬워서, 돈을 적는 문서에는 壹, 贰, 叁, 肆, 伍, 陆, 柒, 捌, 玖, 拾처럼 복잡한 글자를 씁니다.'],
  ];
  const nav = [['one', '1~100'], ['big', '백·천·만'], ...(ja ? [['count', '하나 둘 셋']] : [['hand', '손가락 숫자'], ['mean', '숫자의 뜻']]), ['quiz', '퀴즈']];
  const body = `<article class="phrs idm nm"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>${L} 숫자</p><h1 class="title">${L} 숫자 1부터 100까지</h1>
<p class="lead">칸을 누르면 소리가 나요.</p>
<nav class="ph-nav" aria-label="바로 가기">${nav.map(([k, t]) => `<a href="#${k}">${t}</a>`).join('')}</nav><p class="tts-note" hidden></p>
<section id="one"><h2>1부터 10까지</h2>${grid('num', range(1, 10))}<h2>11부터 100까지</h2>${ja ? '<p>12는 십(じゅう)과 이(に)를 이어 じゅうに, 20은 이(に)와 십(じゅう)을 이어 にじゅう. 우리말과 짜임이 같아요.</p>' : '<p>12는 十二, 20은 二十. 우리말과 짜임이 같아요.</p>'}${grid('num', range(11, 100))}</section>
<section id="big"><h2>백·천·만·억</h2>${grid('num', big, comma)}</section>
${only}
<h2 id="quiz">${L} 숫자 퀴즈</h2>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('set', '범위', [['a', '1~10'], ['b', '11~100']])}${seg('dir', '방식', [['read', `${L} 보고 숫자`], ['pick', `숫자 보고 ${L}`]])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div><div class="kq-end" hidden></div></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/numbers/')}">가격·시간·날짜를 넣으면 읽어 주는 도구</a></li><li><a href="${url(ja ? '/chinese-numbers/' : '/japanese-numbers/')}">${ja ? '중국어' : '일본어'} 숫자 1부터 100까지</a></li><li><a href="${url(ja ? '/japanese-words/' : '/chinese-words/')}">${L} 기초 단어</a></li><li><a href="${url(ja ? '/japanese-day-33-numbers-11-100-counters/' : '/chinese-day-18-numbers-11-100/')}">${L} 숫자 수업</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
