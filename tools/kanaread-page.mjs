/* 일본어 발음 한글로 (/kana-reader/) — 바꾸는 규칙은 src/kanaread.js */
import '../src/kanakey.js';
import '../src/numbers.js';
import '../src/kanaread.js';
const R = globalThis.KanaRead;
/* 새해 인사말(tools/greetings.mjs)에 읽기가 적힌 한자말 */
const EXTRA = { 'お年': 'おとし', '今年': 'ことし', '来年': 'らいねん', '新年': 'しんねん', '本年': 'ほんねん', 'お世話': 'おせわ', 'お願い': 'おねがい', 'お迎え': 'おむかえ', 'お慶び': 'およろこび', '謹んで': 'つつしんで', '申し上げ': 'もうしあげ' };
export const kanaDic = (words) => ({ ...Object.fromEntries(words.filter((w) => /[\u3400-\u9fff]/.test(w.word) && /^[\u3041-\u3096ー]+$/.test(w.reading) && !/^[~～〜]/.test(w.meaning)).map((w) => [w.word, w.reading])), ...EXTRA });
export function kanareadPage({ url, abs, esc, publisher }) {
  const P = '/kana-reader/', ex = R.read('ありがとう');
  const PH = ['すみません', 'トイレは どこですか', 'これを ください', 'いくらですか', 'ミルクティー', 'おいしい'].map((k) => [k, { 'すみません': '저기요, 죄송합니다', 'トイレは どこですか': '화장실은 어디예요?', 'これを ください': '이거 주세요', 'いくらですか': '얼마예요?', 'ミルクティー': '밀크티', 'おいしい': '맛있다' }[k]]);
  const RU = [['か · た · ち', '말 맨 앞', 'とうきょう'], ['つ', '', 'つなみ'], ['っ', '뒤 소리를 따라감', 'ほっかいどう'], ['ん', 'ㄴ·ㅁ·ㅇ', 'ぐんま'], ['긴소리', 'おう えい ー', 'コーヒー']];
  const src = (id, t) => `<a href="https://www.korean.go.kr/front/page/pageView.do?page_id=${id}&amp;mn_id=97" target="_blank" rel="noopener">${t}</a>`;
  const faq = [
    ['とうきょう는 토쿄인가요, 도쿄인가요?', '소리는 「토-쿄-」에 가깝지만, 글에 쓸 때는 외래어 표기법에 따라 「도쿄」라고 적습니다. 말 맨 앞의 ㅋ·ㅌ은 ㄱ·ㄷ으로 쓰고 긴소리는 적지 않아요.'],
    ['한자는 왜 안 바뀌나요?', '같은 한자라도 낱말마다 읽는 법이 달라서 틀리기 쉽습니다. 수업에 나온 낱말과 500円 같은 숫자만 읽고, 나머지는 그대로 둡니다. 漢字(かんじ)처럼 뒤에 읽는 법을 적으면 바꿔 드려요.'],
    ['は는 「하」인가요, 「와」인가요?', '낱말 속에서는 「하」, ‘~은/는’ 뜻의 조사일 때는 「와」로 읽습니다. わたしは는 「와타시와」예요. 띄어 쓰면 더 잘 알아봐요.'],
  ];
  const row = (k, n, v, lang) => `<div><dt>${n}</dt><dd data-r="${k}"${lang ? ` lang="${lang}"` : ''}>${v}</dd><button type="button" class="btn ghost" data-copy="${k}" aria-label="${n} 복사">복사</button></div>`;
  const body = `<article class="chart kr"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>일본어 읽기</p><h1 class="title">일본어 발음 한글로 바꾸기</h1>
<p class="lead chart-intro">히라가나·가타카나를 붙여 넣으세요. <b>arigatou</b>처럼 로마자로 써도 돼요.</p>
<div class="card jcard"><label for="kr">일본어</label><textarea id="kr" lang="ja" rows="2" maxlength="2000" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="ありがとう">ありがとう</textarea>
<p class="err" role="alert" hidden></p>
<div class="out"><div class="seg" role="group" aria-label="한글 적는 방식"><button type="button" data-s="ear" aria-pressed="true">들리는 대로</button><button type="button" data-s="law" aria-pressed="false">외래어 표기법</button></div>
<p class="jk" data-r="ko" aria-live="polite">${ex.ear}</p>
<div class="acts"><button type="button" class="play tts" data-say="ありがとう" data-lang="ja-JP">듣기</button><button type="button" class="btn ghost" data-copy="ko" aria-label="한글 복사">복사</button></div>
<div class="tips"></div>
<dl class="krs">${row('ro', '로마자', ex.ro)}${row('hira', '히라가나', ex.hira, 'ja')}${row('kata', '가타카나', ex.kata, 'ja')}${row('key', '자판으로 칠 때', ex.key)}</dl></div>
<p class="tts-note" hidden></p></div>
<h2>눌러 보세요</h2><div class="kph">${PH.map(([j, k]) => `<button type="button" data-w="${j}"><b lang="ja">${j}</b><small>${R.read(j).ear} · ${k}</small></button>`).join('')}</div>
<h2>두 가지로 적는 법</h2><div class="tw"><table class="cmp"><thead><tr><th>글자</th><th>들리는 대로</th><th>외래어 표기법</th></tr></thead><tbody>${RU.map(([a, b, w]) => { const x = R.read(w); return `<tr><th><span lang="ja">${a}</span>${b ? `<small>${b}</small>` : ''}</th><td>${x.ear}<small lang="ja">${w}</small></td><td>${x.law}</td></tr>`; }).join('')}</tbody></table></div>
<p class="note">확인한 곳: 국립국어원 ${src('P000108', '일본어의 가나와 한글 대조표')} · ${src('P000129', '일본어의 표기')} · <a href="https://www.korean.go.kr/nkview/nknews/200506/83_4.html" target="_blank" rel="noopener">일본어의 외래어 표기</a></p>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/kana/')}">히라가나·가타카나 표</a></li><li><a href="${url('/japanese-keyboard/')}">일본어 키보드</a></li><li><a href="${url('/japanese-name/')}">내 이름을 일본어로</a></li><li><a href="${url('/numbers/')}">일본어 숫자 읽기</a></li></ul></article>`;
  const title = '일본어 발음 한글로 변환 — 히라가나·가타카나·로마자 바꾸기';
  const description = '일본어를 붙여 넣으면 한글 발음과 로마자가 바로 나와요. 히라가나와 가타카나도 서로 바꾸고, 소리를 듣고 복사하세요. 외래어 표기법으로도 볼 수 있어요.';
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: '일본어 발음 한글로 바꾸기', description, url: abs(P), inLanguage: 'ko', applicationCategory: 'UtilitiesApplication', operatingSystem: 'All', offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' }, publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
