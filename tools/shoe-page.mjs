/* 일본·중국 신발 사이즈 (/shoe-size/) — 2026-12-27. 일본 cm = 우리 mm ÷ 10, 중국 옛 치수 = mm ÷ 5 − 10. 상자의 mm 표기는 GB/T 43293-2022 */
import { jaSay, pySay } from './words-page.mjs';
export function shoePage({ url, abs, esc, publisher, playBtn }) {
  const P = '/shoe-size/', title = '일본 신발 사이즈·중국 신발 사이즈 변환표 — 250은 25cm, 40', description = '우리 신발 치수를 넣으면 일본과 중국 치수로 바꿔 드려요. 220부터 300까지 변환표와 아이 신발 치수, 신발 가게에서 쓰는 일본어·중국어도 있어요.';
  const row = (m) => { const c = m / 5 - 10; return `<tr><th>${m}</th><td>${(m / 10).toFixed(1)}cm</td><td>${c}</td></tr>`; }, range = (a, b) => Array.from({ length: (b - a) / 5 + 1 }, (_, i) => a + i * 5), head = '<thead><tr><th>우리나라</th><th>일본</th><th>중국</th></tr></thead>';
  const faq = [
    ['일본 신발 25.0은 우리 치수로 몇인가요?', '250입니다. 일본은 센티미터로 적으니 10을 곱하면 됩니다. 24.5는 245입니다.'],
    ['중국 신발 40은 우리 치수로 몇인가요?', '250입니다. 중국 치수에 10을 더하고 5를 곱하면 우리 치수가 됩니다. 38은 240, 42는 260입니다.'],
    ['중국 신발 상자에 적힌 250은 무엇인가요?', '밀리미터로 적은 치수라 우리 치수와 같습니다. 옆에 40처럼 두 자리 숫자가 함께 적힌 경우가 많습니다. 250(2.5)처럼 괄호가 있으면 괄호 안은 발볼 너비입니다.'],
    ['같은 치수를 사면 꼭 맞나요?', '브랜드마다 모양이 달라 반 치수쯤 차이가 납니다. 일본에서 온라인으로 살 때는 E, 2E, 3E 같은 발볼 표시도 보세요. 숫자가 클수록 넓습니다. 유럽이나 미국 브랜드는 그 브랜드의 치수표를 따르세요.'],
  ];
  const t = (l, rows) => `<ul class="pv-l">${rows.map(([ko, w, r]) => `<li><p class="pv-k">${ko}</p><div class="pv-r"><p><b lang="${l === 'ja' ? 'ja' : 'zh-CN'}">${w}</b><span>${l === 'ja' ? jaSay(r) : `${r} · ${pySay(r)}`}</span></p>${playBtn('', '듣기', { tts: true, say: w, speech: l === 'ja' ? 'ja-JP' : 'zh-CN' })}</div></li>`).join('')}</ul>`;
  const body = `<article class="phrs idm sh"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>신발 사이즈</p><h1 class="title">일본·중국 신발 사이즈 변환</h1>
<div class="card kq-box js-only" id="shoe" hidden><label class="tp-l" for="sh-n">우리나라 치수</label><div class="tl-in"><button type="button" class="btn ghost" data-d="-5" aria-label="5 줄이기">−</button><input id="sh-n" type="number" inputmode="numeric" min="100" max="350" step="5" value="250"><button type="button" class="btn ghost" data-d="5" aria-label="5 늘리기">＋</button></div><div class="tl-o" aria-live="polite"></div></div>
<h2 id="rule">바꾸는 법</h2><ul class="tp-c"><li><b>일본</b> 우리 치수에서 0을 떼면 돼요. 250은 25.0cm예요.</li><li><b>중국</b> 5로 나누고 10을 빼요. 250 ÷ 5 − 10 = 40이에요.</li></ul>
<h2 id="table">어른 신발</h2><table class="cmp">${head}<tbody>${range(220, 300).map(row).join('')}</tbody></table>
<h2 id="kids">아이 신발</h2><table class="cmp">${head}<tbody>${range(120, 215).map(row).join('')}</tbody></table>
<h2 id="say">신발 가게에서 쓰는 말</h2><p class="tts-note" hidden></p><h3>일본어</h3>${t('ja', [['25센티 있어요?', '25センチはありますか', 'にじゅうご センチは ありますか'], ['신어 봐도 돼요?', '履いてみてもいいですか', 'はいて みても いいですか'], ['조금 커요', '少し大きいです', 'すこし おおきいです'], ['조금 꽉 껴요', '少しきついです', 'すこし きついです']])}<h3>중국어</h3>${t('zh', [['40 사이즈 있어요?', '有40码的吗', 'yǒu sì shí mǎ de ma'], ['신어 봐도 돼요?', '可以试穿吗', 'kě yǐ shì chuān ma'], ['좀 커요', '有点大', 'yǒu diǎn dà'], ['좀 작아요', '有点小', 'yǒu diǎn xiǎo']])}
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/china-clothing-size-165-88a-conversion/')}">중국 옷 사이즈 165/88A 읽는 법</a></li><li><a href="${url('/japanese-clothing-size-phrases/')}">일본 옷 가게에서 사이즈 말하기</a></li><li><a href="${url('/travel-checklist/')}">여행 준비물 체크리스트</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
