/* 8급·7급Ⅱ·7급 한자 (/hanja/) — 한국어문회 배정한자 150자. 2026-12-27 다른 자료와 글자·훈음을 맞대어 확인
 * 쓰기 연습장은 src/kanasheet.js, 퀴즈는 src/kanaquiz.js 를 같이 쓴다 */
import '../src/kanasheet.js';
const S = {
  h8: ['8급', '敎 가르칠 교|校 학교 교|九 아홉 구|國 나라 국|軍 군사 군|金 쇠 금|南 남녘 남|女 계집 녀|年 해 년|大 큰 대|東 동녘 동|六 여섯 륙|萬 일만 만|母 어미 모|木 나무 목|門 문 문|民 백성 민|白 흰 백|父 아비 부|北 북녘 북|四 넉 사|山 메 산|三 석 삼|生 날 생|西 서녘 서|先 먼저 선|小 작을 소|水 물 수|室 집 실|十 열 십|五 다섯 오|王 임금 왕|外 바깥 외|月 달 월|二 두 이|人 사람 인|一 한 일|日 날 일|長 긴 장|弟 아우 제|中 가운데 중|靑 푸를 청|寸 마디 촌|七 일곱 칠|土 흙 토|八 여덟 팔|學 배울 학|韓 나라 한|兄 형 형|火 불 화'],
  h72: ['7급Ⅱ', '家 집 가|間 사이 간|江 강 강|車 수레 거|工 장인 공|空 빌 공|氣 기운 기|記 기록할 기|男 사내 남|內 안 내|農 농사 농|答 대답 답|道 길 도|動 움직일 동|力 힘 력|立 설 립|每 매양 매|名 이름 명|物 물건 물|方 모 방|不 아닐 불|事 일 사|上 윗 상|姓 성 성|世 인간 세|手 손 수|市 저자 시|時 때 시|食 밥 식|安 편안 안|午 낮 오|右 오른 우|子 아들 자|自 스스로 자|場 마당 장|全 온전 전|前 앞 전|電 번개 전|正 바를 정|足 발 족|左 왼 좌|直 곧을 직|平 평평할 평|下 아래 하|漢 한수 한|海 바다 해|話 말씀 화|活 살 활|孝 효도 효|後 뒤 후'],
  h7: ['7급', '歌 노래 가|口 입 구|旗 기 기|冬 겨울 동|同 한가지 동|洞 골 동|登 오를 등|來 올 래|老 늙을 로|里 마을 리|林 수풀 림|面 낯 면|命 목숨 명|問 물을 문|文 글월 문|百 일백 백|夫 지아비 부|算 셈 산|色 빛 색|夕 저녁 석|少 적을 소|所 바 소|數 셈 수|植 심을 식|心 마음 심|語 말씀 어|然 그럴 연|有 있을 유|育 기를 육|邑 고을 읍|入 들 입|字 글자 자|祖 할아비 조|住 살 주|主 주인 주|重 무거울 중|地 땅 지|紙 종이 지|千 일천 천|天 하늘 천|川 내 천|草 풀 초|村 마을 촌|秋 가을 추|春 봄 춘|出 날 출|便 편할 편|夏 여름 하|花 꽃 화|休 쉴 휴'],
};
export const HANJA = Object.entries(S).flatMap(([k, [, t]]) => t.split('|').map((x) => { const [c, ...r] = x.split(' '); return [c, '', r.join(' '), k]; }));
const MORE = { 車: '수레 거·차', 金: '쇠 금, 성 김', 北: '북녘 북, 달아날 배', 不: '아닐 불·부', 便: '편할 편, 똥오줌 변', 洞: '골 동, 밝을 통', 主: '임금·주인 주', 地: '따(땅) 지', 右: '오를·오른 우', 食: '밥·먹을 식', 漢: '한수·한나라 한' };
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
export function hanjaPage({ url, abs, esc, publisher }) {
  const P = '/hanja/', title = '8급 한자·7급 한자 150자 — 훈음 표, 쓰기 연습장 인쇄, 퀴즈', description = '한자능력검정시험 8급 한자 50자와 7급 한자 100자를 훈음과 함께 모았어요. 따라 쓰는 연습장을 A4로 인쇄하고, 퀴즈로 바로 확인해 보세요.';
  const sets = Object.entries(S).map(([k, [n]]) => [k, n]);
  const faq = [['7급은 몇 자를 알아야 하나요?', '7급은 모두 150자입니다. 8급 50자에 7급Ⅱ에서 새로 나오는 50자, 7급에서 새로 나오는 50자를 더한 수입니다. 7급Ⅱ까지는 100자입니다.'], ['8급·7급 시험에 쓰기 문제가 나오나요?', '한국어문회 시험은 8급부터 7급까지 쓰기 배정한자가 따로 없습니다. 그래도 따라 써 보면 비슷한 글자를 덜 헷갈립니다.'], ['다른 기관 시험도 글자가 같나요?', '급수별 글자는 시험을 보는 기관마다 다릅니다. 이 표는 한국어문회 기준입니다. 신청하기 전에 어느 기관 시험인지 먼저 확인하세요.'], ['아이가 처음 배울 때는 어떤 순서가 좋나요?', '一부터 十까지 숫자, 月火水木金土日 요일, 東西南北 방향처럼 생활에서 자주 보는 묶음부터 시작하면 쉽습니다.']];
  const body = `<article class="hz"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>한자 8급·7급</p><h1 class="title">8급 한자·7급 한자 150자</h1>
<p class="lead">표로 보고, 인쇄해서 쓰고, 퀴즈로 확인하세요.</p>
<nav class="ph-nav" aria-label="바로 가기"><a href="#h8">8급 50자</a><a href="#h72">7급Ⅱ 50자</a><a href="#h7">7급 50자</a><a href="#quiz">퀴즈</a><a href="#sheet">쓰기 연습장</a></nav>
${Object.entries(S).map(([k, [n]]) => `<section id="${k}"><h2>${n === '8급' ? '8급 한자 50자' : `${n}에 새로 나오는 50자`}</h2><ul class="hz-g">${HANJA.filter((x) => x[3] === k).map((x) => `<li><b>${x[0]}</b><span>${x[2]}</span></li>`).join('')}</ul></section>`).join('\n')}
<p class="note">소리나 뜻이 더 있는 글자: ${Object.entries(MORE).map(([c, t]) => `${c}(${t})`).join(', ')}</p>
<h2 id="quiz">한자 퀴즈</h2>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('set', '급수', [...sets, ['all', '전부']])}${seg('dir', '방식', [['read', '한자 보고 훈음'], ['pick', '훈음 보고 한자']])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개'], ['999', '전부']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div><div class="kq-end" hidden></div></div>
<div class="ks" id="sheet"><h2>한자 쓰기 연습장</h2>
<div class="card kq-box js-only" id="ks" data-name="한자" hidden>${seg('set', '급수', sets)}${seg('size', '칸', [['big', '크게'], ['small', '작게, 많이']])}<button type="button" class="btn" id="ks-print">인쇄하기</button></div>
<script type="application/json" id="ks-data">${JSON.stringify(HANJA)}</script>
<div id="ks-out">${globalThis.KanaSheet.html(HANJA.filter((x) => x[3] === 'h8'), '8급 한자', 'big')}</div></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/cheonjamun/')}">천자문 1000자 뜻풀이</a></li><li><a href="${url('/idioms/')}">사자성어 모음</a></li><li><a href="${url('/chinese-name/')}">내 이름 한자와 중국어 발음</a></li><li><a href="${url('/numbers/')}">중국어·일본어 숫자 읽기</a></li><li><a href="${url('/kana-practice/')}">히라가나 쓰기 연습장</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
