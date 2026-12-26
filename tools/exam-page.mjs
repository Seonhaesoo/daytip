/* HSK·JLPT 시험 일정 (/exam-schedule/) — 해마다 고친다.
 * HSK: HSK한국사무국 2027년 시험일정 (IBT hsk.or.kr/?c1=100&c2=002&c3=002&c4=006, PBT …c2=001&c3=002&c4=009), 2026-12-27 확인
 * JLPT: 서울실시위원회(jlpt.or.kr) — 2027년 공고가 나오면 JLPT 표를 채운다. 「지금 접수 중」은 매일 아침 빌드 때 계산 */
const Y = 2027;
/* [시험일, IBT 접수 시작, IBT 끝, IBT 성적, PBT 끝, PBT 성적] — 접수 시작은 IBT 와 PBT 가 같다 */
export const HSK = [
  ['2027-01-09', '2026-11-25', '2026-12-30', '2027-01-25', '2026-12-13', '2027-02-19'],
  ['2027-02-21', '2027-01-07', '2027-02-11', '2027-03-08', '2027-01-25', '2027-03-22'],
  ['2027-03-14', '2027-01-28', '2027-03-04', '2027-03-29', '2027-02-15', '2027-04-16'],
  ['2027-04-10', '2027-02-24', '2027-03-31', '2027-04-26', '2027-03-14', '2027-05-17'],
  ['2027-05-16', '2027-04-01', '2027-05-06', '2027-05-31', '2027-04-19', '2027-06-16'],
  ['2027-06-26', '2027-05-12', '2027-06-16', '2027-07-12', '2027-05-30', '2027-07-26'],
  ['2027-07-18', '2027-06-03', '2027-07-08', '2027-08-02', '2027-06-21', '2027-08-18'],
  ['2027-08-21', '2027-07-07', '2027-08-11', '2027-09-06', '2027-07-25', '2027-09-21'],
  ['2027-09-26', '2027-08-12', '2027-09-16', '2027-10-18', '2027-08-30', '2027-11-02'],
  ['2027-10-16', '2027-09-01', '2027-10-06', '2027-11-01', '2027-09-19', '2027-11-16'],
  ['2027-11-07', '2027-09-23', '2027-10-28', '2027-11-22', '2027-10-11', '2027-12-07'],
  ['2027-12-11', '2027-10-27', '2027-12-01', '2027-12-27', '2027-11-14', '2028-01-14'],
];
export const HSK79 = [['2027-05-23', '2027-04-05', '2027-05-09', '2027-06-23'], ['2027-11-20', '2027-10-03', '2027-11-06', '2027-12-20']];
const wd = (k) => '일월화수목금토'[new Date(k + 'T00:00:00Z').getUTCDay()];
const md = (k, y) => `${y && +k.slice(0, 4) !== Y ? `${k.slice(0, 4)}년 ` : ''}${+k.slice(5, 7)}월 ${+k.slice(8)}일(${wd(k)})`;
const left = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
export function examPage({ url, abs, esc, publisher, today }) {
  const P = '/exam-schedule/', open = HSK.filter((x) => x[1] <= today && today <= x[2]), next = HSK.find((x) => x[1] > today), near = HSK.find((x) => x[0] >= today);
  const state = (x) => (today > x[0] ? '<em class="off">끝남</em>' : today < x[1] ? '' : today <= x[4] ? '<em>IBT·PBT 접수 중</em>' : today <= x[2] ? '<em>IBT 접수 중</em>' : '<em class="off">접수 끝</em>');
  const faq = [['IBT와 PBT는 무엇이 다른가요?', 'IBT는 컴퓨터로, PBT는 종이로 보는 시험입니다. 같은 날 치르지만 PBT 접수가 보름 넘게 먼저 끝나고 성적도 더 늦게 나옵니다. 급한 사람은 IBT가 낫습니다.'],
    ['원하는 고시장이 안 보여요.', '고시장마다 여는 달이 다르고, 급수별 접수자가 10명이 안 되면 고시장이 바뀌거나 없어질 수 있습니다. 접수 화면에서 지역을 바꿔 확인하세요.'],
    ['HSK 7~9급은 언제 보나요?', `2027년에는 5월 23일(일)과 11월 20일(토) 두 번입니다. 접수는 4월 5일~5월 9일, 10월 3일~11월 6일입니다.`],
    ['JLPT 2027년 시험은 언제인가요?', '한국 시험일과 접수 기간은 2026년 12월 27일까지 공고되지 않았습니다. 2026년 2회 시험은 9월 1일~20일에 일반접수를 받고 12월 6일에 치렀습니다.']];
  const body = `<article class="ex"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>시험 일정</p><h1 class="title">${Y}년 HSK 시험 일정</h1>
<p class="lead">시험일, 접수 기간, 성적 나오는 날을 한 표에 모았어요.</p>
<div class="hol-next">${near ? `<p class="card">다음 HSK<b>${md(near[0])}</b>${left(today, near[0]) ? `${left(today, near[0])}일 남았어요` : '오늘이에요'}</p>` : ''}${open.length ? `<p class="card">지금 접수 중<b>${md(open[0][0])} 시험</b>IBT ${md(open[0][2])}까지${today <= open[0][4] ? `, PBT ${md(open[0][4])}까지` : ' (PBT는 끝났어요)'}</p>` : next ? `<p class="card">다음 접수<b>${md(next[1])}부터</b>${md(next[0])} 시험</p>` : ''}</div>
<h2 id="hsk">HSK 1~6급</h2>
<div class="tw"><table><thead><tr><th>시험일</th><th>접수</th><th>성적 조회</th></tr></thead><tbody>${HSK.map((x) => `<tr${today > x[0] ? ' class="past"' : ''}><th>${md(x[0])}${state(x)}</th><td><small>시작</small>${md(x[1], 1)}<small>IBT 마감</small>${md(x[2], 1)}<small>PBT 마감</small>${md(x[4], 1)}</td><td><small>IBT</small>${md(x[3], 1)}<small>PBT</small>${md(x[5], 1)}</td></tr>`).join('')}</tbody></table></div>
<h2 id="hsk79">HSK 7~9급 (IBT)</h2>
<div class="tw"><table><thead><tr><th>시험일</th><th>접수</th><th>성적 조회</th></tr></thead><tbody>${HSK79.map((x) => `<tr><th>${md(x[0])}</th><td>${md(x[1])}~<br>${md(x[2])}</td><td>${md(x[3])}</td></tr>`).join('')}</tbody></table></div>
<p>접수는 <a href="https://www.hsk.or.kr/" rel="nofollow noopener" target="_blank">HSK한국사무국</a>에서 해요. 고시장 사정으로 지역이 바뀔 수 있어요.</p>
<h2 id="jlpt">JLPT (일본어능력시험)</h2>
<p>${Y}년 한국 일정은 아직 공고되지 않았어요. 나오면 여기에 적을게요. 공고는 <a href="https://www.jlpt.or.kr/" rel="nofollow noopener" target="_blank">JLPT 서울실시위원회</a>에 먼저 올라와요.</p>
<h2 id="hanja">한자능력검정시험 (한국어문회)</h2>
<p>제1·2회 수시 시험은 ${Y}년 1월 16일(토)이에요. 접수는 1월 4일~8일에 인터넷으로만 받고, 합격자는 2월 5일에 발표해요. 정기 시험 일정은 아직 나오지 않았어요. 접수는 <a href="https://www.hanja.re.kr/" rel="nofollow noopener" target="_blank">한국어문회</a>에서 해요. 급수 글자는 <a href="${url('/hanja/')}">8급·7급 한자</a>에서 볼 수 있어요.</p>
<div class="tw"><table><thead><tr><th>지난 시험</th><th>접수</th><th>성적</th></tr></thead><tbody><tr><th>2026년 2회<br>12월 6일(일)</th><td><small>일반</small>9월 1일~20일<small>추가</small>9월 28일~10월 4일</td><td>2027년 1월 말</td></tr></tbody></table></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<p class="note">HSK한국사무국과 JLPT 서울실시위원회 안내를 보고 적었어요. 2026년 12월 27일에 확인했어요. 접수 전에 접수처 화면을 한 번 더 보세요.</p>
<h2>시험 준비</h2><ul class="chart-links"><li><a href="${url('/chinese-words/')}">중국어 기초 단어</a></li><li><a href="${url('/pinyin/')}">병음·성조표</a></li><li><a href="${url('/japanese-words/')}">일본어 기초 단어</a></li><li><a href="${url('/japanese-verbs/')}">일본어 동사 활용표</a></li><li><a href="${url('/holidays/')}">일본·중국 공휴일</a></li></ul></article>`;
  const title = `${Y}년 HSK 시험 일정 — 접수 기간·성적 발표일 (IBT·PBT)`, description = `${Y}년 HSK 1~6급과 7~9급 시험일 14번의 접수 기간, 마감일, 성적 조회일을 IBT와 PBT로 나눠 정리했어요. 지금 접수 중인 시험과 JLPT 공고 소식도 볼 수 있어요.`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
