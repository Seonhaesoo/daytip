/* 숫자 읽기 (/numbers/) — 규칙은 src/numbers.js 한 곳에, 여기는 표와 화면 */
import '../src/numbers.js';
const N = globalThis.DayNum;
export function numbersPage({ url, abs, esc, publisher }) {
  const P = '/numbers/';
  const say = (t, lang) => `<button type="button" class="play say tts" data-say="${esc(t)}" data-lang="${lang}" aria-label="듣기"></button>`;
  const cell = (k, n) => { const j = N.ja(k, n), z = N.zh(k, n); return `<td><b lang="ja">${j.r.replace(/ /g, '')}</b>${say(j.r.replace(/ /g, ''), 'ja-JP')}<small>${j.h}</small></td><td><b lang="zh-CN">${z.t}</b>${say(z.t, 'zh-CN')}<small>${z.r}</small></td>`; };
  const table = (k, list, unit = '') => `<div class="tw"><table class="cmp nt"><thead><tr><th></th><th>일본어</th><th>중국어</th></tr></thead><tbody>${list.map((n) => `<tr><th>${n.toLocaleString('ko-KR')}${unit}</th>${cell(k, n)}</tr>`).join('')}</tbody></table></div>`;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sec = (id, h, note, t, open = false) => `<details class="nd" id="${id}"${open ? ' open' : ''}><summary>${h}</summary>${note ? `<p>${note}</p>` : ''}${t}</details>`;
  const faq = [
    ['일본어로 4와 7, 9는 왜 읽는 법이 둘인가요?', '4는 よん·し, 7은 なな·しち, 9는 きゅう·く로 읽습니다. 그냥 셀 때는 よん·なな·きゅう가 무난하고, 4시(よじ)·7시(しちじ)·9시(くじ)나 4월(しがつ)처럼 정해진 말만 따로 외우면 됩니다.'],
    ['중국어에서 二과 两은 어떻게 다른가요?', '숫자를 그냥 읽거나 순서를 말할 때는 二, 개수를 셀 때는 两입니다. 두 개는 两个, 두 시는 两点, 2일은 二号입니다. 两千·两万처럼 천과 만 앞에서도 两을 많이 씁니다.'],
    ['일본어로 10,000은 왜 まん이 아니라 いちまん인가요?', '백(ひゃく)과 천(せん)은 앞에 1을 붙이지 않지만, 만부터는 いちまん처럼 1을 붙여 읽습니다. 우리말로 "만 원"이라고 하는 것과 다른 점입니다.'],
    ['중국어 숫자 가운데 0은 어떻게 읽나요?', '가운데 낀 0은 몇 개가 이어져도 零을 한 번만 읽습니다. 105는 一百零五, 10005는 一万零五입니다. 끝에 붙은 0은 읽지 않습니다.'],
  ];
  const first = { k: 'money', n: 1980 }, j = N.ja(first.k, first.n), z = N.zh(first.k, first.n);
  const body = `<article class="chart nums"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>숫자 읽기</p><h1 class="title">일본어·중국어 숫자 읽기</h1>
<p class="lead chart-intro">숫자를 넣으면 어떻게 읽는지 바로 나와요.</p>
<div class="card conv js-only" hidden>
<div class="seg kinds" role="group" aria-label="무엇을 세나요">${N.KINDS.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === first.k}">${t}</button>`).join('')}</div>
<input id="nv" type="text" inputmode="numeric" autocomplete="off" value="${first.n}" aria-label="숫자">
<p class="err" role="alert" hidden></p>
<div class="res"><div class="r1"><span class="lang ja">일본어</span><b class="t" lang="ja">${j.t}</b><p class="rd" lang="ja">${j.r}</p><p class="h">${j.h}</p><p class="n"></p>${say(j.r, 'ja-JP').replace('class="play say tts"', 'class="play tts"').replace('></button>', '>듣기</button>')}</div>
<div class="r2"><span class="lang zh">중국어</span><b class="t" lang="zh-CN">${z.t}</b><p class="rd" lang="zh-Latn">${z.r}</p><p class="n"></p>${say(z.t, 'zh-CN').replace('class="play say tts"', 'class="play tts"').replace('></button>', '>듣기</button>')}</div></div>
</div>
<p class="tts-note" hidden></p>
<div class="card game js-only" hidden><h2>듣고 맞히기</h2><div class="seg" role="group" aria-label="언어"><button type="button" data-g="ja" aria-pressed="true">일본어</button><button type="button" data-g="zh" aria-pressed="false">중국어</button></div><div class="acts"><button type="button" class="btn" data-play>소리 듣기</button><input id="ga" type="text" inputmode="numeric" autocomplete="off" placeholder="들은 숫자" aria-label="들은 숫자"><button type="button" class="btn ghost" data-check>확인</button></div><p class="gm" aria-live="polite">가게에서 들을 만한 가격이 나와요.</p></div>
${sec('basic', '1부터 10까지', '', table('num', range(1, 10)), true)}
${sec('big', '백·천·만', '일본어는 300·600·800과 3,000·8,000의 소리가 바뀌어요.', table('num', [100, 200, 300, 600, 800, 1000, 2000, 3000, 8000, 10000, 100000, 1000000, 100000000]))}
${sec('hour', '시', '', table('hour', range(1, 12), '시'))}
${sec('minute', '분', '일본어는 끝이 1·3·4·6·8·0이면 ぷん, 나머지는 ふん이에요.', table('minute', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 30, 45], '분'))}
${sec('month', '월', '', table('month', range(1, 12), '월'))}
${sec('day', '일', '일본어 1~10일과 14·20·24일은 읽는 법이 따로 있어요.', table('day', range(1, 31), '일'))}
${sec('item', '개수', '식당에서 "두 개 주세요"는 ふたつ ください, 我要两个。', table('item', range(1, 12), '개'))}
${sec('people', '사람', '', table('people', range(1, 10), '명'))}
${sec('age', '나이', '', table('age', [1, 5, 8, 10, 18, 20, 30, 40, 50, 60], '살'))}
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/japanese-numbers/')}">일본어 숫자 1~100 표</a></li><li><a href="${url('/chinese-numbers/')}">중국어 숫자 1~100 표</a></li><li><a href="${url('/japanese-era/')}">일본 연호 변환(레이와·헤이세이)</a></li><li><a href="${url('/travel-phrases/')}">여행 회화 모음</a></li><li><a href="${url('/chinese-day-36-measure-words/')}">중국어 세는 말</a></li><li><a href="${url('/kana/')}">히라가나·가타카나 표</a></li><li><a href="${url('/pinyin/')}">중국어 병음표</a></li></ul></article>`;
  const title = '일본어·중국어 숫자 읽기 — 가격, 시간, 날짜, 개수 발음';
  const description = '숫자를 넣으면 일본어와 중국어로 읽는 법이 나와요. 가격·시간·날짜·나이·개수까지 한글 발음, 병음, 소리로 확인하고 듣고 맞히기로 연습하세요.';
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
