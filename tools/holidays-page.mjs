/* 일본·중국 공휴일 (/holidays/) — 해마다 고친다.
 * 일본: 내각부 syukujitsu.csv (www8.cao.go.jp/chosei/shukujitsu/) — 다음 해 것은 2월에 나온다
 * 중국: 국무원 판공청 「2027年部分节假日安排的通知」 국판발명전〔2026〕10호 (gov.cn, 2026-11-05) — 다음 해 것은 11월쯤 나온다 */
export const YEAR = 2027;
const JA = [['1-1', '설날', '元日', 'がんじつ'], ['1-11', '성인의 날', '成人の日', 'せいじんのひ'], ['2-11', '건국기념일', '建国記念の日', 'けんこくきねんのひ'], ['2-23', '일왕 생일', '天皇誕生日', 'てんのうたんじょうび'], ['3-21', '춘분', '春分の日', 'しゅんぶんのひ'], ['3-22', '춘분 대체휴일', '振替休日', 'ふりかえきゅうじつ'], ['4-29', '쇼와의 날', '昭和の日', 'しょうわのひ'], ['5-3', '헌법기념일', '憲法記念日', 'けんぽうきねんび'], ['5-4', '초록의 날', 'みどりの日', 'みどりのひ'], ['5-5', '어린이날', 'こどもの日', 'こどものひ'], ['7-19', '바다의 날', '海の日', 'うみのひ'], ['8-11', '산의 날', '山の日', 'やまのひ'], ['9-20', '경로의 날', '敬老の日', 'けいろうのひ'], ['9-23', '추분', '秋分の日', 'しゅうぶんのひ'], ['10-11', '스포츠의 날', 'スポーツの日', 'スポーツのひ'], ['11-3', '문화의 날', '文化の日', 'ぶんかのひ'], ['11-23', '근로감사의 날', '勤労感謝の日', 'きんろうかんしゃのひ']];
const ZH = [['1-1', '1-3', '양력설', '元旦', 'Yuándàn', ''], ['2-5', '2-13', '춘절(설)', '春节', 'Chūnjié', '1월 31일(일)·2월 14일(일)'], ['4-3', '4-5', '청명절', '清明节', 'Qīngmíng Jié', ''], ['5-1', '5-5', '노동절', '劳动节', 'Láodòng Jié', '5월 8일(토)'], ['6-9', '6-9', '단오', '端午节', 'Duānwǔ Jié', ''], ['9-15', '9-15', '중추절(추석)', '中秋节', 'Zhōngqiū Jié', ''], ['10-1', '10-7', '국경절', '国庆节', 'Guóqìng Jié', '9월 26일(일)·10월 9일(토)']];
const dt = (k) => { const [m, d] = k.split('-').map(Number); return new Date(Date.UTC(YEAR, m - 1, d)); };
const wd = (k) => '일월화수목금토'[dt(k).getUTCDay()], md = (k) => `${k.split('-')[0]}월 ${k.split('-')[1]}일(${wd(k)})`;
const days = (a, b) => (dt(b) - dt(a)) / 864e5 + 1;
export function holidaysPage({ url, abs, esc, publisher, today }) {
  const P = '/holidays/', key = (k) => dt(k).toISOString().slice(0, 10);
  const nj = JA.find((x) => key(x[0]) >= today), nz = ZH.find((x) => key(x[1]) >= today);
  const faq = [['2027년 골든위크는 언제인가요?', '4월 29일(목) 쇼와의 날로 시작해 5월 3일(월)~5일(수)이 공휴일입니다. 4월 30일(금)에 쉬면 4월 29일부터 5월 5일까지 이레를 내리 쉽니다. 이때는 신칸센과 숙소가 일찍 찹니다.'],
    ['2027년 중국 춘절 연휴는 며칠인가요?', '2월 5일(금)부터 13일(토)까지 아흐레입니다. 대신 1월 31일(일)과 2월 14일(일)에는 일합니다. 설날은 2월 6일로, 우리 설날(2월 7일)보다 하루 빠릅니다.'],
    ['일본은 오봉(お盆)에 공휴일로 쉬나요?', '오봉은 공휴일이 아닙니다. 다만 8월 13일~16일 앞뒤로 쉬는 회사가 많아 교통과 숙소가 붐빕니다.'],
    ['중국의 调休(대체근무)는 무엇인가요?', '연휴를 길게 붙이려고 앞뒤 주말에 대신 일하는 날입니다. 이날은 주말이어도 은행과 회사가 문을 엽니다.']];
  const body = `<article class="hol"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>공휴일</p><h1 class="title">${YEAR}년 일본·중국 공휴일</h1>
<p class="lead">여행 날짜나 거래처 휴무를 잡기 전에 보세요.</p>
<div class="hol-next">${nj ? `<p class="card"><span class="lang ja">일본</span>다음 쉬는 날<b>${md(nj[0])}</b>${nj[1]}</p>` : ''}${nz ? `<p class="card"><span class="lang zh">중국</span>다음 연휴<b>${md(nz[0])}${nz[0] === nz[1] ? '' : `~${md(nz[1])}`}</b>${nz[2]}</p>` : ''}</div>
<h2 id="ja">일본 공휴일 ${JA.length}일</h2>
<div class="tw"><table class="cmp"><thead><tr><th>날짜</th><th>이름</th><th>일본어</th></tr></thead><tbody>${JA.map(([k, ko, j, r]) => `<tr><th>${md(k)}</th><td>${ko}</td><td><b lang="ja">${j}</b><small lang="ja">${r}</small></td></tr>`).join('')}</tbody></table></div>
<h2>일본에서 붐비는 때</h2>
<ul class="hol-busy"><li><b>연말연시</b>12월 29일~1월 3일. 관공서가 쉬고 작은 식당도 많이 닫아요</li><li><b>골든위크</b>4월 29일~5월 5일</li><li><b>오봉</b>8월 13일~16일 앞뒤. 공휴일은 아니에요</li><li><b>9월 연휴</b>9월 18일(토)~20일(월), 그리고 23일(목)</li></ul>
<h2 id="zh">중국 공휴일과 연휴</h2>
<div class="tw"><table class="cmp"><thead><tr><th>쉬는 날</th><th>이름</th><th>대신 일하는 날</th></tr></thead><tbody>${ZH.map(([a, b, ko, z, r, w]) => `<tr><th>${md(a)}${a === b ? '' : `~<br>${md(b)}`}<small>${days(a, b)}일</small></th><td>${ko}<br><b lang="zh-CN">${z}</b><small lang="zh-Latn">${r}</small></td><td>${w || '없음'}</td></tr>`).join('')}</tbody></table></div>
<p>춘절과 국경절에는 기차표가 가장 먼저 동나고 관광지가 아주 붐벼요. 거래처 납품은 춘절 앞뒤로 2주쯤 여유를 두세요.</p>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<p class="note">일본은 <a href="https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html" rel="nofollow noopener" target="_blank">내각부 공휴일 표</a>, 중국은 <a href="https://www.gov.cn/zhengce/content/202611/content_7085101.htm" rel="nofollow noopener" target="_blank">국무원 2027년 휴일 공지</a>를 보고 적었어요. 2026년 12월 27일에 확인했어요.</p>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/visit-japan-web/')}">비짓재팬웹 작성 방법</a></li><li><a href="${url('/china-visa-free/')}">중국 무비자와 30일 계산</a></li><li><a href="${url('/japanese-era/')}">일본 연호 변환(레이와 9년)</a></li><li><a href="${url('/new-year-greetings/')}">일본어·중국어 새해 인사말</a></li><li><a href="${url('/travel-phrases/')}">여행 회화 모음</a></li><li><a href="https://filecheop.com/calendar-print/">우리나라 2027년 달력 PDF (파일첩)</a></li></ul></article>`;
  const title = `${YEAR}년 일본 공휴일·중국 공휴일 — 골든위크, 춘절, 국경절 연휴 날짜`, description = `${YEAR}년 일본 공휴일 ${JA.length}일과 중국 춘절·노동절·국경절 연휴 날짜를 표로 정리했어요. 골든위크가 언제인지, 중국이 주말에 대신 일하는 날은 언제인지 여행 전에 확인하세요.`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
