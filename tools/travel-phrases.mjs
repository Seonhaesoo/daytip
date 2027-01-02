/* 여행 회화(분류 29) — 상황별 모음(/travel-phrases/)의 목록과, 회화 표에 듣기 단추를 붙이는 함수.
 * 목록은 손으로 고른다: [슬러그, 짧은 이름, 한 줄 설명]. 새 글은 내용을 보고 여기에 한 줄 더한다(빠진 글은 빌드가 알려 준다).
 * 공개 전인 글은 적어 두어도 공개될 때까지 나오지 않는다. */
export const TRAVEL_CAT = 29;
export const TRAVEL_UPDATED = '2026-12-29T18:40:00';   /* 목록이나 설명을 고친 날 */
export const TRAVEL_PHRASES = [
  { lang: 'ja', name: '일본어', groups: [
    ['공항에서 시내로', [
      ['narita-express-ticket-japanese-10-phrases', '나리타 익스프레스 표 사기', '지정석 달라고 하기, 승강장 묻기'],
    ]],
    ['교통', [
      ['japan-subway-ticket-japanese-phrases', '지하철 표 사기', '어디까지 몇 장, 환승은 어디인지'],
      ['japan-ic-card-charge-japanese-phrases', '교통카드 충전', '얼마 넣을지, 잘못 넣었을 때'],
      ['shinkansen-reservation-japanese-phrases', '신칸센 예약', '지정석·자유석, 창가·통로 고르기'],
      ['japanese-taxi-basic-phrases', '택시 타기', '목적지 말하기부터 영수증까지'],
      ['japan-station-sign-kanji-guide', '역 안내판 읽기', '환승·승강장·출구 표기와 길 묻는 말'],
      ['japan-signboard-reading-station-guide', '간판과 안내판', '노선색부터 보는 순서, 가게에서 쓸 말'],
      ['japanese-warning-signs-travel-phrases', '주의 안내문 읽기', '출입금지·촬영금지·우선석 표지'],
      ['japan-station-winter-announcements-japanese', '역 안내방송', '지연·운행 중단·미끄럼 주의 알아듣기'],
    ]],
    ['숙소', [
      ['japan-hotel-checkin-japanese-phrases', '호텔 체크인', '예약 확인, 금연실·조용한 방 부탁하기'],
      ['japan-hotel-luggage-storage-phrases', '호텔에 짐 맡기기', '몇 시까지 되는지, 보관증 받기'],
      ['ryokan-checkin-japanese-onsen-phrases', '료칸 체크인', '저녁 시간, 유카타 입는 법, 문신 규칙'],
    ]],
    ['식당', [
      ['japan-restaurant-seating-japanese', '식당 들어가서 주문까지', '몇 명인지 말하고 메뉴 부탁하기'],
      ['japan-restaurant-payment-japanese-phrases', '식당 계산', '따로 내기, 카드 되는지 묻기'],
      ['japan-menu-japanese-phrases', '메뉴판 읽기', '한자·가타카나 메뉴, 짚어서 주문하기'],
      ['izakaya-order-japanese-phrases', '이자카야 주문', '카운터석, 첫 잔, 한 잔 더'],
      ['izakaya-drink-order-japanese-phrases', '이자카야 술 주문', '인원 말하기, 오토시, 계산'],
      ['daijoubu-meaning-yes-or-no', '다이조부 뜻', '봉투 질문에 쓰면 사양하는 말'],
    ]],
    ['쇼핑', [
      ['japan-convenience-store-counter-japanese', '편의점 계산대', '데울지, 봉투 쓸지 묻는 말에 답하기'],
      ['japan-drugstore-japanese-checkout', '드러그스토어', '감기약 찾기, 약사 부르기, 봉투 거절'],
      ['japanese-clothing-size-phrases', '옷 사이즈', '입어 보기, 한 치수 큰 것 찾기'],
      ['japan-clothing-store-exchange-phrases', '옷 교환', '사이즈가 안 맞을 때, 언제까지 되는지'],
      ['japan-department-store-gift-wrapping-japanese', '선물 포장', '따로 또는 같이 싸 달라고, 쇼핑백 부탁'],
      ['japan-tax-free-limit-japanese-phrases', '면세 카운터', '세금 뺀 금액 묻기, 합산되는지 확인'],
      ['japan-tax-refund-japanese-2026', '면세 환불', '면세 수속, 교환·환불, 현금으로 받기'],
    ]],
  ] },
  { lang: 'zh', name: '중국어', groups: [
    ['교통', [
      ['china-subway-chinese-phrases', '지하철 타기', '표 사기, 갈아타기, 몇 번 출구인지'],
      ['china-train-ticket-counter-chinese', '기차표 창구', '어디까지 몇 장, 2등석, 위챗페이'],
      ['china-high-speed-rail-gaotie-dongche-ticket', '고속철 타기', '창가 자리, 개찰구, 표 바꾸기와 환불'],
      ['china-taxi-chinese-phrases', '택시 타기', '기사님 부르기, 미터기 켜 달라고 하기'],
      ['china-didi-call-chinese-phrases', '디디 부르기', '내 차 확인, 세울 곳, 두고 내린 가방'],
    ]],
    ['숙소', [
      ['china-hotel-checkin-chinese-phrases', '호텔 체크인', '여권 내기, 방 바꾸기, 보증금 돌려받기'],
      ['china-hotel-bargain-chinese-phrases', '숙소 값 흥정', '1박 값 묻기, 깎아 달라고 하기'],
    ]],
    ['식당·음료', [
      ['malatang-order-chinese-phrases', '마라탕 주문', '맵기 고르기, 재료 넣고 빼기'],
      ['china-milk-tea-order-chinese-sugar-ice', '밀크티 주문', '당도와 얼음 단계별로 말하기'],
    ]],
    ['쇼핑·결제', [
      ['china-clothing-size-165-88a-conversion', '옷 사이즈', '165/88A 읽는 법, 입어 보고 고르기'],
      ['alipay-chinese-menu-payment-screen', '알리페이 결제 화면', '스캔·결제 코드·잔액 메뉴 뜻'],
      ['wechat-pay-payment-failed-chinese', '위챗페이 결제 실패', '交易失败 뜻, 다시 스캔, 환불'],
    ]],
  ] },
];

const CJK = /[\u3040-\u30ff\u3400-\u9fff]/, KANA = /[\u3041-\u3096\u30a1-\u30fa]/;
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/* 읽을 말만 남긴다: 괄호 속 병음, 한글 풀이, 빈자리 표시(〜 〇〇) 를 빼고 " / " 는 쉼표로 */
const spoken = (s) => s.replace(/[(（][^)）]*[)）]/g, ' ').replace(/[\uac00-\ud7a3]+/g, ' ').replace(/[〜～~]|[〇○◯]{2,}/g, ' ').replace(/\s\/\s/g, '、').replace(/\s+/g, ' ').trim();
/* 회화 표 = 첫 칸 제목이 원문·일본어·중국어·간체자인 표. 요약 표(구분/핵심 내용) 등은 건드리지 않는다 */
const PHRASE_HEAD = /^(원문|일본어|중국어|간체자)/;
export function addSayButtons(html, title) {
  const isPhrase = (t) => PHRASE_HEAD.test(plain((t.match(/<t[hd]\b[^>]*>([\s\S]*?)<\/t[hd]>/) || [])[1] || ''));
  const tables = (html.match(/<table\b[\s\S]*?<\/table>/g) || []).filter(isPhrase);
  if (!tables.length) return html;
  const lang = /일본/.test(title) ? 'ja-JP' : /중국/.test(title) ? 'zh-CN' : tables.some((t) => KANA.test(t)) ? 'ja-JP' : 'zh-CN';
  let first = true;
  return html.replace(/<table\b[\s\S]*?<\/table>/g, (t) => {
    if (!isPhrase(t)) return t;
    let n = 0;
    const out = t.replace(/(<tr\b[^>]*>\s*<td\b[^>]*>)([\s\S]*?)(<\/td>)/g, (m, open, cell, close) => {
      const raw = plain(cell).replace(/[(（][^)）]*[)）]/g, ' '), say = spoken(raw);
      if (!CJK.test(say) || /[\uac00-\ud7a3][\u3040-\u9fff]|[\u3040-\u9fff][\uac00-\ud7a3]/.test(raw)) return m;   /* 한글이 붙어 섞인 칸은 반쪽만 읽게 되니 뺀다 */
      n++;
      return `${open}${cell}<button type="button" class="play tts say" data-say="${attr(say)}" data-lang="${lang}" data-need-voice="${lang}" aria-label="${attr(say)} 듣기" hidden></button>${close}`;
    });
    if (!n) return t;
    const note = first ? `<p class="note say-note" data-need-voice="${lang}" hidden>▶ 단추를 누르면 기계 음성으로 읽어 줘요.</p>` : '';
    first = false;
    return note + out;
  });
}
