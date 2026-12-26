/* 새해 인사말 (/new-year-greetings/) — 자료와 화면. 해마다: YEAR·ZODIAC·SEOL 만 고치면 된다.
 * 춘절 날짜: 홍콩천문대 역표(hko.gov.hk, 2027-02-06), 우리 설날: 한국천문연구원 월력요항(2027-02-07). 새달이 뜨는 때가 두 나라 자정 사이라 하루 다르다 */
export const YEAR = 2027;
/* [말, 읽기(후리가나·병음), 한글, 뜻, 언제(before 연말 / after 새해 / spring 춘절), 누구에게(close / polite / formal), 한 줄 설명] */
export const JA = [
  ['よいお年を！', 'よいおとしを', '요이 오토시오', '새해 복 많이 받아!', 'before', 'close', '올해 마지막으로 보는 날 헤어지면서'],
  ['よいお年をお迎えください。', 'よいおとしをおむかえください', '요이 오토시오 오무카에 쿠다사이', '새해 복 많이 받으세요.', 'before', 'polite', '12월 31일까지만 쓰는 말'],
  ['今年もお世話になりました。来年もよろしくお願いいたします。', 'ことしもおせわになりました。らいねんもよろしくおねがいいたします。', '고토시모 오세와니 나리마시타. 라이넨모 요로시쿠 오네가이이타시마스.', '올해도 신세 많이 졌습니다. 내년에도 잘 부탁드립니다.', 'before', 'formal', '종무 인사, 거래처 메일 끝에'],
  ['あけましておめでとう！今年もよろしくね。', 'あけましておめでとう！ことしもよろしくね。', '아케마시테 오메데토! 고토시모 요로시쿠네.', '새해 복 많이 받아! 올해도 잘 부탁해.', 'after', 'close', '친구 사이. 더 줄이면 あけおめ！ことよろ！'],
  ['あけましておめでとうございます。今年もよろしくお願いします。', 'あけましておめでとうございます。ことしもよろしくおねがいします。', '아케마시테 오메데토고자이마스. 고토시모 요로시쿠 오네가이시마스.', '새해 복 많이 받으세요. 올해도 잘 부탁드립니다.', 'after', 'polite', '누구에게나 쓰는 기본 인사'],
  ['謹んで新年のお慶びを申し上げます。本年もどうぞよろしくお願い申し上げます。', 'つつしんでしんねんのおよろこびをもうしあげます。ほんねんもどうぞよろしくおねがいもうしあげます。', '쓰쓰신데 신넨노 오요로코비오 모시아게마스. 혼넨모 도조 요로시쿠 오네가이 모시아게마스.', '삼가 새해 인사를 드립니다. 올해도 잘 부탁드립니다.', 'after', 'formal', '연하장, 거래처 메일처럼 글로 쓸 때'],
];
export const ZH = [
  ['元旦快乐！', 'Yuándàn kuàilè!', '위안단 콰이러!', '양력 새해 축하해!', 'before', 'close', '元旦은 양력 1월 1일'],
  ['祝您元旦快乐！', 'Zhù nín yuándàn kuàilè!', '주 닌 위안단 콰이러!', '새해 복 많이 받으세요.', 'before', 'polite', '12월 말부터 1월 1일까지'],
  ['感谢您一年来的关照，祝您新年快乐！', 'Gǎnxiè nín yì nián lái de guānzhào, zhù nín xīnnián kuàilè!', '간셰 닌 이녠 라이 더 관자오, 주 닌 신녠 콰이러!', '한 해 동안 살펴 주셔서 감사합니다. 새해 복 많이 받으세요.', 'before', 'formal', '거래처나 상사에게'],
  ['新年快乐！', 'Xīnnián kuàilè!', '신녠 콰이러!', '새해 복 많이 받아!', 'after', 'close', '양력 새해에도 춘절에도 쓰는 말'],
  ['祝您新年快乐，身体健康！', 'Zhù nín xīnnián kuàilè, shēntǐ jiànkāng!', '주 닌 신녠 콰이러, 선티 젠캉!', '새해 복 많이 받으시고 건강하세요.', 'after', 'polite', '웃어른에게는 건강을 붙여서'],
  ['祝您新的一年工作顺利，万事如意！', 'Zhù nín xīn de yì nián gōngzuò shùnlì, wànshì rúyì!', '주 닌 신 더 이녠 궁쭤 순리, 완스 루이!', '새해에는 하시는 일이 순조롭고 모든 일이 뜻대로 되시길 바랍니다.', 'after', 'formal', '일로 만난 사이에'],
  ['过年好！恭喜发财！', 'Guònián hǎo! Gōngxǐ fācái!', '궈녠 하오! 궁시 파차이!', '설 잘 보내! 부자 되자!', 'spring', 'close', '춘절에 만나자마자 하는 말'],
  ['给您拜年了！祝您羊年大吉！', 'Gěi nín bàinián le! Zhù nín yángnián dàjí!', '게이 닌 바이녠 러! 주 닌 양녠 다지!', '세배드립니다! 양띠 해에 좋은 일 가득하세요.', 'spring', 'polite', '2027년은 양띠 해. 羊(양) 자리에 그해 띠를 넣어요'],
  ['值此新春佳节，祝您阖家幸福，万事如意！', 'Zhí cǐ xīnchūn jiājié, zhù nín héjiā xìngfú, wànshì rúyì!', '즈츠 신춘 자제, 주 닌 허자 싱푸, 완스 루이!', '새봄 명절을 맞아 온 가족이 행복하시고 모든 일이 뜻대로 되시길 바랍니다.', 'spring', 'formal', '거래처에 보내는 글'],
];
export const WHEN = { ja: [['before', '12월 31일까지'], ['after', '1월 1일부터']], zh: [['before', '12월 말'], ['after', '1월 1일부터'], ['spring', '춘절(2월 6일)']] };
export const WHO = [['close', '친구'], ['polite', '윗사람'], ['formal', '회사·거래처']];

export function greetingsPage({ url, abs, esc, playBtn, publisher }) {
  const P = '/new-year-greetings/', L = { ja: ['일본어', 'ja-JP', JA], zh: ['중국어', 'zh-CN', ZH] };
  const item = (k, r) => `<li data-when="${r[4]}" data-who="${r[5]}"><p class="g" lang="${k === 'ja' ? 'ja' : 'zh-CN'}">${esc(r[0])}</p><p class="ko">${esc(r[3])}</p><p class="rd"><b>${esc(r[2])}</b><span lang="${k === 'ja' ? 'ja' : 'zh-Latn'}">${esc(r[1])}</span></p><p class="why">${esc(r[6])}</p><div class="acts">${playBtn('', '듣기', { tts: true, say: r[0], speech: L[k][1] })}<button type="button" class="btn ghost sm js-only" data-copy="${esc(r[0])}" hidden>복사</button><button type="button" class="btn ghost sm js-only" data-card="${k}" hidden>카드 만들기</button></div></li>`;
  const block = (k) => `<section id="${k}"><h2>${L[k][0]} 새해 인사말</h2>${WHEN[k].map(([w, t]) => `<h3>${t}</h3><ul class="gr">${L[k][2].filter((r) => r[4] === w).map((r) => item(k, r)).join('')}</ul>`).join('')}</section>`;
  const faq = [
    ['よいお年を와 あけましておめでとう는 뭐가 다른가요?', 'よいお年を는 해가 바뀌기 전, 12월 31일까지 쓰는 인사입니다. あけましておめでとう는 "해가 밝았다"는 뜻이라 1월 1일이 된 뒤에 씁니다.'],
    ['일본 새해 인사는 언제까지 하나요?', '정월 장식을 걸어 두는 마쓰노우치(松の内)까지가 기준입니다. 간토는 1월 7일, 간사이는 1월 15일까지로 보는 곳이 많습니다.'],
    [`${YEAR}년 춘절과 우리 설날은 왜 하루 다른가요?`, `${YEAR}년 춘절은 2월 6일 토요일, 우리 설날은 2월 7일 일요일입니다. 음력 초하루는 새달이 뜨는 때로 정하는데, 이번에는 그 시각이 중국에서는 6일 밤 자정 직전, 한 시간 빠른 우리나라에서는 7일이기 때문입니다.`],
    ['중국 사람에게 양력 1월 1일에도 인사하나요?', '네. 元旦快乐나 新年快乐라고 합니다. 다만 가장 큰 명절은 춘절이라, 한 번만 보낸다면 춘절에 맞추는 편이 좋습니다.'],
  ];
  const seg = (name, list) => `<div class="seg" role="group" aria-label="${name}">${list.map(([v, t], i) => `<button type="button" data-k="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div>`;
  const body = `<article class="chart greet"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>새해 인사말</p><h1 class="title">일본어·중국어 새해 인사말</h1>
<p class="lead chart-intro">받는 사람만 고르면 보낼 말이 나와요. 소리도 듣고 그대로 복사해 보내세요.</p>
<div class="pick card js-only" hidden>${seg('언어', [['ja', '일본어'], ['zh', '중국어']])}<div class="when"></div>${seg('받는 사람', WHO).replace('class="seg"', 'class="seg who"')}<div class="out" aria-live="polite"></div></div>
<p class="tts-note" hidden></p>
<div class="maker card" hidden><canvas width="1080" height="1080" role="img" aria-label="새해 인사 카드 미리보기"></canvas><label>보내는 사람 <input type="text" maxlength="12" placeholder="안 써도 돼요" autocomplete="off"></label><div class="acts"><button type="button" class="btn" data-save>그림으로 저장</button><button type="button" class="btn ghost" data-color>색 바꾸기</button></div></div>
${block('ja')}
${block('zh')}
<section><h2>보내기 전에 한 번 더</h2><table class="cmp"><thead><tr><th></th><th>일본</th><th>중국</th></tr></thead><tbody>
<tr><th>큰 새해</th><td>양력 1월 1일</td><td>춘절, ${YEAR}년은 2월 6일</td></tr>
<tr><th>인사가 바뀌는 때</th><td>1월 1일 0시</td><td>섣달그믐 밤</td></tr>
<tr><th>조심할 것</th><td>상을 당한 사람에게는 おめでとう를 쓰지 않아요</td><td>시계 선물은 피해요. 送钟(시계를 보내다)이 送终(임종을 지키다)과 소리가 같아요</td></tr>
</tbody></table></section>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<p class="note">날짜 확인: <a href="https://www.hko.gov.hk/en/gts/time/calendar/text/files/T2027e.txt" rel="noopener">홍콩천문대 음력 대조표</a> · <a href="https://astro.kasi.re.kr/life/post/calendarData?year=2027" rel="noopener">한국천문연구원 월력요항</a></p>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/year-end-greetings/')}">우리말 연말·새해 인사말 모음</a></li><li><a href="${url('/japan-nengajo-mochu-hagaki-history/')}">일본 연하장 이야기</a></li><li><a href="${url('/toshikoshi-soba-japan-new-year/')}">일본은 왜 12월 31일에 메밀국수를 먹을까</a></li><li><a href="${url('/china-chunjie-firecracker-origin/')}">춘절에 폭죽을 터뜨리는 이유</a></li><li><a href="${url('/chinese-day-11-nin-hao-greetings/')}">중국어 첫인사 배우기</a></li><li><a href="${url('/japanese-day-26-greetings-konnichiwa/')}">일본어 첫인사 배우기</a></li></ul></article>`;
  const title = `일본어·중국어 새해 인사말 ${YEAR} — 발음 듣고 바로 복사`;
  const description = `${YEAR}년 새해 인사말을 일본어와 중국어로. 친구·윗사람·거래처에 맞는 말을 고르면 한글 발음과 소리가 나오고, 복사하거나 카드로 만들어 보낼 수 있어요.`;
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
