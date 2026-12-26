/* 여행 준비 세 쪽 — 비짓재팬웹(/visit-japan-web/), 중국 무비자(/china-visa-free/), 준비물(/travel-checklist/)
 * 2026-12-27 확인한 공식 자료
 *  - 일본 디지털청 Visit Japan Web 안내(services.digital.go.jp/ko/visit-japan-web/)와 조작 설명서 3.17판(2026-11-01, vjw.digital.go.jp/manual)
 *  - 출입국재류관리청 외국인입국기록(moj.go.jp/isa/immigration/procedures/translation.html) — 종이도 받음
 *  - 일본 세관(customs.go.jp/kaigairyoko/egate.htm, /english/summary/passenger.htm), 동물검역소(maff.go.jp/aqs)
 *  - 중국 외교부 영사사(cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html), 국가이민관리국 문답(en.nia.gov.cn), 주미 중국대사관 입국카드 공지
 *  - 보조배터리: 국토교통부 2026-04-08 발표(보도)
 * 규정이 바뀌면 CHECKED 와 본문을 함께 고친다 */
import { jaSay, pySay } from './words-page.mjs';
const CHECKED = '2026년 12월 27일';
const ld = ({ abs, publisher }, P, title, description, faq) => [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }];
const faqHtml = (esc, faq) => `<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>`;
const crumb = (url, t) => `<p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>${t}</p>`;
const facts = (rows) => `<table class="cmp tp-f"><tbody>${rows.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>`;
const talk = (playBtn, l, rows) => `<ul class="pv-l">${rows.map(([ko, w, r]) => `<li><p class="pv-k">${ko}</p><div class="pv-r"><p><b lang="${l === 'ja' ? 'ja' : 'zh-CN'}">${w}</b><span>${l === 'ja' ? jaSay(r) : `${r} · ${pySay(r)}`}</span></p>${playBtn('', '듣기', { tts: true, say: w, speech: l === 'ja' ? 'ja-JP' : 'zh-CN' })}</div></li>`).join('')}</ul>`;

export function visitJapanPage(C) {
  const { url, esc, playBtn } = C, P = '/visit-japan-web/', title = '비짓재팬웹 작성 방법 — 일본 입국신고서 등록 순서와 종이로 쓰는 법', description = '비짓재팬웹(Visit Japan Web)에 무엇을 어떤 순서로 넣는지 공식 설명서대로 정리했어요. 미리 적어 둘 것, 가족 10명 등록, 종이 입국신고서 쓰는 법과 공항에서 QR 코드 쓰는 법까지.';
  const faq = [
    ['비짓재팬웹은 꼭 해야 하나요?', '아닙니다. 일본에 새로 들어가는 외국인은 입국카드를 내야 하는데, 일본 출입국재류관리청은 비짓재팬웹으로 내기를 권합니다. 휴대폰이 익숙하지 않으면 종이 입국카드를 내도 됩니다.'],
    ['입국심사용과 세관용 QR 코드가 따로 있나요?', '하나입니다. 입국심사 때와 세관 신고 때 같은 QR 코드를 보여 줍니다.'],
    ['가족은 한 사람이 다 등록해도 되나요?', '함께 들어가는 가족을 10명까지 한 계정에 넣을 수 있습니다. 다만 정보는 한 사람씩 넣어야 하고, QR 코드도 사람마다 따로 나옵니다. 세관 신고는 한꺼번에 넣기를 고르면 가족 몫 일부를 건너뛸 수 있습니다.'],
    ['QR 코드를 화면 저장해 가도 되나요?', '일본 세관은 시스템 점검 때 저장한 화면을 보여 달라고 안내합니다. 공항에서 인터넷이 안 될 때를 생각해 저장해 두면 든든합니다. 다만 면세점에서 쓰는 QR 코드는 저장한 화면으로는 쓸 수 없습니다.'],
    ['일본 전화번호가 없으면 무엇을 적나요?', '일본 안에서 연락이 되는 번호를 적는 칸이라, 묵을 호텔 전화번호를 적으면 됩니다. 숫자만 넣고 줄표는 뺍니다.'],
    ['비행기 편이 바뀌면 다시 해야 하나요?', '등록한 일정에서 ‘예정 수정’을 눌러 고치면 됩니다. 입국심사와 세관 신고에 넣은 날짜와 편명은 따로 고쳐야 하니, 마지막에 제출 내용을 한 번 더 확인하세요.'],
  ];
  const steps = [
    ['계정 만들기', '이메일 주소와 비밀번호로 만들어요. 첫 화면에서 한국어를 고를 수 있어요.'],
    ['본인 정보', '여권을 카메라로 찍으면 번호와 이름이 저절로 들어가요. 틀린 글자가 없는지 꼭 확인하세요.'],
    ['함께 가는 가족', '같이 입국하는 가족이 있으면 여기서 넣어요. 본인 정보를 먼저 넣어야 메뉴가 열려요.'],
    ['입국 예정', '도착 날짜, 항공사, 편명, 떠나는 곳, 묵을 곳 주소를 넣어요. 우편번호를 넣으면 주소 앞부분이 채워져요.'],
    ['입국심사와 세관 신고', '여행 목적, 머무는 날수, 술·담배·향수 양을 적고 질문에 예·아니요로 답해요.'],
    ['QR 코드 열기', '‘QR 코드 표시’를 눌러 나오는지 확인하고, 화면도 저장해 두세요.'],
  ];
  const body = `<article class="phrs tp">${crumb(url, '비짓재팬웹')}<h1 class="title">비짓재팬웹 작성 방법</h1>
<p class="lead">일본 입국카드와 세관 신고서를 휴대폰으로 미리 적어 두는 서비스예요.</p>
<p><a class="btn" href="https://services.digital.go.jp/ko/visit-japan-web/" rel="noopener">공식 사이트 열기 (한국어)</a></p>
<p class="note">주소가 digital.go.jp로 끝나는지 확인하고 들어가세요. ${CHECKED}에 확인한 내용이에요.</p>
${facts([['꼭 해야 하나요', '아니요. 종이 입국카드로 내도 돼요'], ['누가 하나요', '여행자마다 한 명씩. 가족은 한 계정에 10명까지'], ['언제 하나요', '항공편과 숙소가 정해지면. 도착 전에 끝내세요'], ['쉬는 시간', '2027년 1월 20일 새벽 1시~4시는 점검이라 안 열려요']])}
<h2 id="ready">미리 적어 두세요</h2><p>모두 영문과 숫자로 넣어요.</p>
<ul class="tp-c"><li><b>여권</b> 번호, 영문 이름, 만료일</li><li><b>이메일 주소</b> 바로 열어 볼 수 있는 것</li><li><b>항공편</b> 항공사와 편명. 공동운항이면 실제로 띄우는 항공사 편명</li><li><b>숙소</b> 영문 주소, 우편번호, 전화번호</li></ul>
<h2 id="step">등록 순서</h2><ol class="tp-s">${steps.map(([a, b]) => `<li><b>${a}</b><p>${b}</p></li>`).join('')}</ol>
<h2 id="airport">공항에서</h2><ol class="tp-s"><li><b>입국심사</b><p>QR 코드와 여권을 보여 줘요.</p></li><li><b>세관</b><p>전자신고 기계에 같은 QR 코드를 대요. 신치토세(삿포로), 나리타, 하네다, 중부(나고야), 간사이, 후쿠오카, 나하 공항에는 기계로 신고한 사람이 지나가는 전용 문이 있어요.</p></li></ol>
<h2 id="paper">종이 입국신고서로 낼 때</h2><p>비행기 안이나 공항에서 받아요. 한국어가 함께 적힌 카드가 있지만, <b>답은 영어나 일본어로</b> 써야 해요.</p>${facts([['이름', '여권에 적힌 영문 그대로'], ['생년월일', '일, 월, 년 차례인지 칸을 보고 쓰세요'], ['현주소', '나라 KOREA, 도시 SEOUL처럼'], ['온 목적', '여행이면 관광에 표시'], ['항공편', '일본에 내리는 비행기 편명'], ['머무는 기간', '3박 4일이면 4일'], ['일본 연락처', '호텔 영문 이름, 도시, 전화번호'], ['질문', '일본에서 쫓겨난 적이 있는지 등을 물어요. 사실대로 표시'], ['서명', '여권과 같은 서명']])}<p class="note">세관 신고서도 따로 한 장 써요. 비짓재팬웹에 등록했다면 두 장 모두 쓰지 않아도 돼요.</p>
<h2 id="limit">세금 없이 가져갈 수 있는 양</h2>${facts([['술', '한 병 760mL쯤 되는 것 3병'], ['담배', '궐련 200개비, 또는 가열식 10갑'], ['향수', '2온스(약 56mL)'], ['그 밖의 물건', '해외 시세로 모두 20만 엔까지']])}
<p class="tp-w"><b>육포, 햄, 소시지, 만두는 두고 가세요.</b> 고기가 든 음식은 거의 다 일본에 가져갈 수 없어요. 몰래 가져가면 300만 엔 이하 벌금이나 3년 이하 구금형을 받을 수 있어요.</p>
<h2 id="tax">면세 쇼핑에도 써요</h2><p>2026년 11월부터는 세금까지 다 내고 산 뒤, 출국할 때 돌려받아요. 여권 사진면과 입국할 때 여권에 붙여 준 상륙허가 스티커를 비짓재팬웹에 등록하면 면세점에서 여권 대신 QR 코드를 보여 줄 수 있어요. 위의 일곱 공항에서는 출국할 때 세관 확인도 휴대폰으로 할 수 있고요. <a href="${url('/japan-tax-refund-japanese-2026/')}">면세 환불 순서와 일본어</a></p>
<h2 id="say">입국심사에서 쓰는 일본어</h2><p class="tts-note" hidden></p>${talk(playBtn, 'ja', [['관광이에요', '観光です', 'かんこうです'], ['3일 있어요', '三日間です', 'みっかかんです'], ['호텔에 묵어요', 'ホテルに泊まります', 'ホテルに とまります'], ['신고할 것 없어요', '申告するものはありません', 'しんこくする ものは ありません']])}
${faqHtml(esc, faq)}
<p class="note">확인한 곳: <a href="https://services.digital.go.jp/ko/visit-japan-web/guide/" rel="noopener">디지털청 사용 방법</a> · <a href="https://www.vjw.digital.go.jp/manual/main/visitjapanweb_manual_ja.html" rel="noopener">조작 설명서(일본어)</a> · <a href="https://www.moj.go.jp/isa/immigration/procedures/translation.html" rel="noopener">출입국재류관리청</a> · <a href="https://www.customs.go.jp/english/summary/passenger.htm" rel="noopener">일본 세관</a> · <a href="https://www.maff.go.jp/aqs/tetuzuki/product/aq2.html" rel="noopener">동물검역소</a></p>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/travel-checklist/')}">일본 여행 준비물 체크리스트</a></li><li><a href="${url('/travel-phrases/')}">여행 일본어 회화</a></li><li><a href="${url('/holidays/')}">2027년 일본 공휴일</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: ld(C, P, title, description, faq) };
}

export function chinaVisaPage(C) {
  const { url, esc, playBtn } = C, P = '/china-visa-free/', title = '중국 무비자 2028년 12월 31일까지 — 30일 계산과 입국카드', description = '한국 일반여권이면 2028년 12월 31일까지 비자 없이 중국에 30일 머물 수 있어요. 들어가는 날을 넣으면 언제까지 나와야 하는지 계산하고, 온라인 입국카드 쓰는 법도 알려 드려요.';
  const faq = [
    ['중국 무비자는 언제까지인가요?', '2028년 12월 31일까지입니다. 중국 외교부가 2026년 12월 1일에 한국 등 49개 나라의 무비자 입국을 이날까지 늘린다고 알렸습니다.'],
    ['30일은 어떻게 세나요?', '들어간 날의 다음 날을 첫날로 쳐서 30일입니다. 1월 1일에 들어가면 1월 31일까지입니다.'],
    ['나갔다가 다시 들어가도 되나요?', '됩니다. 중국 국가이민관리국은 들어가는 횟수나 모두 합친 날수를 정해 두지 않았다고 안내합니다. 다만 들어간 목적과 다른 일을 하면 안 됩니다.'],
    ['무비자로 갈 수 없는 경우는요?', '일하거나 유학하거나 취재하러 갈 때, 30일 넘게 있을 때는 미리 비자를 받아야 합니다. 관용여권 같은 다른 여권은 규정이 따로 있습니다.'],
    ['입국카드 작성에 돈이 드나요?', '들지 않습니다. 중국 국가이민관리국은 돈을 받는 가짜 사이트를 조심하라고 알렸습니다. 주소가 nia.gov.cn으로 끝나는지 확인하세요.'],
    ['홍콩, 마카오, 대만도 같은가요?', '아닙니다. 세 곳은 입국 규정이 저마다 따로 있습니다. 여기 적은 것은 중국 본토에 들어갈 때 이야기입니다.'],
  ];
  const body = `<article class="phrs tp">${crumb(url, '중국 무비자')}<h1 class="title">중국 무비자, 2028년 말까지</h1>
<p class="lead">한국 일반여권이면 비자 없이 한 번에 30일까지 머물 수 있어요.</p>
<div class="card kq-box js-only" id="cv" hidden><label class="tp-l">중국에 들어가는 날 <input type="date" id="cv-d" min="2026-01-01" max="2028-12-31"></label><p class="cv-o" aria-live="polite"></p><p class="note">들어간 다음 날부터 30일을 세요. 비행기가 늦을 수 있으니 하루 이틀 여유를 두세요.</p></div>
${facts([['기간', '2028년 12월 31일까지'], ['머물 수 있는 날', '한 번에 30일'], ['여권', '일반여권'], ['되는 목적', '관광, 출장, 가족·친구 방문, 교류, 경유'], ['안 되는 목적', '취업, 유학, 취재. 미리 비자를 받으세요']])}
<p class="note">${CHECKED}에 확인한 내용이에요. 떠나기 전에 한 번 더 확인하세요.</p>
<h2 id="card">입국카드 온라인 작성</h2><p>비자가 없어도 입국카드는 써야 해요. 2025년 11월 20일부터 미리 온라인으로 쓸 수 있어요. 못 썼으면 공항에서 QR 코드를 찍어 쓰거나 종이로 내면 돼요.</p>
<p><a class="btn" href="https://s.nia.gov.cn/ArrivalCardFillingPC/" rel="noopener">중국 입국카드 쓰는 곳 (공식)</a></p>
<details class="tp-d"><summary>입국카드를 안 써도 되는 사람</summary><ul><li>중국 영주증을 가진 사람</li><li>홍콩·마카오 주민용 내지통행증(중국 국적이 아닌 사람)을 가진 사람</li><li>단체비자나 단체 무비자로 들어가는 사람</li><li>24시간 안에 갈아타며 공항 안에만 있는 사람</li><li>크루즈로 들어와 같은 배로 나가는 사람</li><li>자동 출입국 통로를 쓰는 사람</li><li>비행기나 배의 외국인 승무원</li></ul></details>
<h2 id="say">입국심사에서 쓰는 중국어</h2><p class="tts-note" hidden></p>${talk(playBtn, 'zh', [['여행 왔어요', '我来旅游', 'wǒ lái lǚ yóu'], ['5일 있어요', '我待五天', 'wǒ dāi wǔ tiān'], ['호텔에 묵어요', '我住酒店', 'wǒ zhù jiǔ diàn'], ['한국 사람이에요', '我是韩国人', 'wǒ shì hán guó rén']])}
${faqHtml(esc, faq)}
<p class="note">확인한 곳: <a href="https://cs.mfa.gov.cn/zyxx/202612/t20261201_12070696.html" rel="noopener">중국 외교부 영사사 공지(2026-12-01)</a> · <a href="https://en.nia.gov.cn/n147418/n147463/c243408/content.html" rel="noopener">국가이민관리국 문답</a> · <a href="https://us.china-embassy.gov.cn/lsfw/zj/qz/202512/t20251203_11765336.htm" rel="noopener">입국카드 공지</a> · <a href="https://www.0404.go.kr/" rel="noopener">외교부 해외안전여행</a></p>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/travel-checklist/')}#c">중국 여행 준비물 체크리스트</a></li><li><a href="${url('/alipay-chinese-menu-payment-screen/')}">알리페이 결제 화면 읽기</a></li><li><a href="${url('/travel-phrases/')}">여행 중국어 회화</a></li><li><a href="${url('/holidays/')}">2027년 중국 공휴일</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: ld(C, P, title, description, faq) };
}

/* [묶음, [[물건, 도움말, 어디(없으면 둘 다, j 일본, c 중국)]]] */
const LIST = [
  ['꼭 챙길 것', [['여권', '만료일을 확인하세요'], ['항공권과 숙소 예약 내역', '인터넷이 안 될 때를 위해 화면 저장'], ['신용카드·체크카드', '해외 결제가 되는지 확인. 두 장으로 나눠 보관'], ['현금 조금', '일본은 엔, 작은 가게와 신사에서 써요', 'j'], ['현금 조금', '중국은 위안, 휴대폰 결제가 안 될 때 써요', 'c'], ['여행자보험', '출발 전에 가입해야 해요']]],
  ['떠나기 전에 휴대폰으로', [['비짓재팬웹 등록', '입국카드와 세관 신고', 'j'], ['중국 온라인 입국카드', '무료예요', 'c'], ['이심·유심이나 로밍', '도착해서 바로 쓰게 미리'], ['교통카드 준비', '스이카, 이코카 같은 카드. 아이폰은 지갑 앱에서도 돼요', 'j'], ['알리페이·위챗페이에 카드 등록', '중국은 거의 다 QR 결제예요', 'c'], ['지도와 번역 앱', '번역 앱은 언어를 미리 내려받기'], ['중국에서 쓸 앱 확인', '구글, 인스타그램은 현지 인터넷에서 안 열려요', 'c']]],
  ['전기와 충전', [['돼지코(A형 플러그)', '일본은 100V에 납작한 두 갈래. 헤어드라이어는 약하게 돌아가요', 'j'], ['멀티 어댑터', '중국은 220V로 전압은 같지만 구멍 모양이 달라요', 'c'], ['보조배터리', '한 사람에 2개, 하나에 160Wh까지. 부치는 짐에 넣으면 안 되고, 기내에서 쓰거나 충전할 수 없어요'], ['충전기와 케이블', '']]],
  ['옷과 몸', [['갈아입을 옷과 속옷', '날수에 맞게'], ['편한 신발', '하루 2만 보는 걸어요'], ['우산이나 비옷', ''], ['늘 먹는 약', '처방전 영문본이 있으면 좋아요'], ['소화제, 두통약, 밴드', ''], ['칫솔·치약', '숙소에 없는 곳이 있어요'], ['휴지와 물티슈', '중국은 화장실에 휴지가 없는 곳이 있어요', 'c']]],
  ['가져가면 안 되는 것', [['육포, 햄, 소시지, 고기만두 빼기', '일본은 고기가 든 음식을 거의 못 가져가요. 벌금이 커요', 'j'], ['100mL 넘는 액체는 부치는 짐으로', '기내에는 100mL 이하 용기만'], ['라이터는 두고 가기', '중국 공항에서는 가지고 타지도 부치지도 못해요', 'c']]],
];
export function checklistPage(C) {
  const { url, esc } = C, P = '/travel-checklist/', title = '일본 여행 준비물 체크리스트 — 중국 여행 준비물도, 인쇄 가능', description = '일본과 중국 여행 준비물을 하나씩 체크해 보세요. 비짓재팬웹, 돼지코, 교통카드, 보조배터리 규정, 가져가면 안 되는 음식까지 담았어요. 체크한 것은 휴대폰에 남고 종이로 인쇄할 수도 있어요.';
  const faq = [
    ['일본 여행에 돼지코가 필요한가요?', '필요합니다. 일본은 100V에 납작한 두 갈래 콘센트를 씁니다. 휴대폰과 노트북 충전기는 대개 100V부터 240V까지 되니 플러그만 바꾸면 됩니다. 충전기에 적힌 INPUT 숫자를 확인하세요.'],
    ['일본과 중국은 우리와 시차가 있나요?', '일본은 시차가 없습니다. 중국은 우리보다 한 시간 늦습니다. 서울이 낮 12시면 도쿄는 12시, 베이징과 상하이는 11시입니다.'],
    ['보조배터리는 몇 개까지 되나요?', '2026년 4월 20일부터 한 사람에 2개, 하나에 160Wh까지입니다. 부치는 짐에는 넣을 수 없고, 비행기 안에서 다른 기기를 충전하는 것도 안 됩니다. 항공사마다 더 까다로울 수 있으니 예약한 곳에 확인하세요.'],
    ['컵라면은 일본에 가져가도 되나요?', '고기 건더기가 든 것은 걸릴 수 있습니다. 일본은 익힌 가공품도 고기가 들어 있으면 검역 대상으로 봅니다. 고민되면 가서 사 드시는 편이 낫습니다.'],
  ];
  let i = 0;
  const body = `<article class="phrs tp ck">${crumb(url, '여행 준비물')}<h1 class="title">여행 준비물 체크리스트</h1>
<p class="lead">챙긴 것을 누르세요. 체크는 지금 쓰는 기기에만 남아요.</p>
<div class="seg ck-f js-only" role="group" aria-label="어디로 가나요" hidden><button type="button" data-w="j" aria-pressed="true">일본</button><button type="button" data-w="c" aria-pressed="false">중국</button></div>
<p class="ck-n js-only" hidden><b></b><span><button type="button" class="btn ghost sm" id="ck-r">모두 지우기</button> <button type="button" class="btn sm" id="ck-p">인쇄하기</button></span></p>
${LIST.map(([t, l]) => `<section><h2>${t}</h2><ul class="ck-l">${l.map(([a, b, w]) => `<li${w ? ` data-w="${w}"` : ''}><label><input type="checkbox" data-i="${i++}"><span><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ''}${w ? `<em>${w === 'j' ? '일본' : '중국'}</em>` : ''}</span></label></li>`).join('')}</ul></section>`).join('\n')}
${faqHtml(esc, faq)}
<p class="note">${CHECKED} 기준. 확인한 곳: <a href="https://www.maff.go.jp/aqs/tetuzuki/product/aq2.html" rel="noopener">일본 동물검역소</a> · <a href="https://view.asiae.co.kr/article/2026040807404637817" rel="noopener">국토교통부 보조배터리 발표(아시아경제)</a></p>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/visit-japan-web/')}">비짓재팬웹 작성 방법</a></li><li><a href="${url('/china-visa-free/')}">중국 무비자와 30일 계산</a></li><li><a href="${url('/travel-phrases/')}">여행 일본어·중국어 회화</a></li><li><a href="${url('/holidays/')}">일본·중국 공휴일</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: ld(C, P, title, description, faq) };
}
