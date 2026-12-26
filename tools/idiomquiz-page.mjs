/* 사자성어 퀴즈 (/idiom-quiz/) — 여럿이 하는 진행판과 인쇄용 문제지. 자료는 idioms.mjs, 움직임은 src/idiomquiz.js */
import { IDIOMS } from './idioms.mjs';
/* 쉬운 문제 — 앞 두 글자만 봐도 대부분 아는 말 */
const EASY = '일석이조 대기만성 고진감래 청출어람 죽마고우 이심전심 역지사지 동고동락 상부상조 십시일반 막상막하 천생연분 유유상종 작심삼일 유비무환 외유내강 일편단심 심사숙고 학수고대 안하무인 우유부단 배은망덕 견물생심 새옹지마 전화위복 인과응보 자업자득 권선징악 금상첨화 설상가상 다다익선 과유불급 천고마비 비일비재 어부지리 토사구팽 약육강식 구사일생 오리무중 사면초가 진퇴양난 감언이설 언행일치 유언비어 이구동성 동문서답 횡설수설 우이독경 일구이언 자화자찬 적반하장 조삼모사 용두사미 속수무책 주객전도 표리부동 타산지석 칠전팔기 온고지신 일취월장 개과천선 군계일학 남녀노소 일심동체 애지중지 희로애락 자포자기 자신만만 박장대소 포복절도 생로병사 춘하추동 동서고금 백전백승 승승장구 오합지졸 산전수전 천차만별 유명무실 전광석화 무궁무진 백발백중 십중팔구 이열치열 함흥차사 좌충우돌 우왕좌왕 자초지종 청산유수 일사천리 일망타진 인산인해 속전속결 신출귀몰 자급자족 기상천외 어불성설 팔방미인 자수성가'.split(' ');
const ALL = IDIOMS.flatMap(([, , l]) => l);
for (const w of EASY) if (!ALL.some((x) => x[0] === w)) throw new Error('쉬운 사자성어가 목록에 없음: ' + w);
export const IQ_DATA = ALL.map(([w, h, m]) => [w, h, m, EASY.includes(w) ? 1 : 0]);
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div></fieldset>`;
export function idiomQuizPage({ url, abs, esc, publisher }) {
  const P = '/idiom-quiz/', title = `사자성어 퀴즈 — 앞 두 글자 보고 맞히기, 문제지 인쇄`, description = `사자성어 ${ALL.length}개로 하는 퀴즈예요. 앞 두 글자 이어 말하기, 초성 퀴즈, 뜻 보고 맞히기를 골라서 해요. 초시계도 있고, 정답이 붙은 문제지로 인쇄할 수도 있어요.`;
  const ex = ['고진감래', '동문서답', '설상가상', '작심삼일', '막상막하', '적반하장', '구사일생', '용두사미', '어부지리', '일망타진', '산전수전', '함흥차사', '자초지종', '군계일학', '십시일반', '청산유수', '역지사지', '새옹지마', '오합지졸', '과유불급'].map((w) => ALL.find((x) => x[0] === w));
  const faq = [
    ['여럿이 할 때는 어떻게 하나요?', '한 사람이 화면을 들고 문제를 보여 주고, 차례가 된 사람이 시간 안에 나머지 두 글자를 말합니다. 3초로 두면 아는 말도 잘 안 나와서 더 재미있습니다.'],
    ['아이들과 하기에 알맞은 난이도는요?', '‘쉬운 것’을 고르고 시간 제한을 끄세요. 뜻 보고 맞히기부터 하면 공부도 됩니다.'],
    ['문제지는 어떻게 뽑나요?', '아래 문제지에서 문제 바꾸기를 누르면 새 문제 20개가 나옵니다. 인쇄하면 첫 장은 문제, 둘째 장은 정답입니다.'],
  ];
  const body = `<article class="phrs iq"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>사자성어 퀴즈</p><h1 class="title">사자성어 퀴즈</h1>
<p class="lead">앞 두 글자를 보고 나머지를 말해 보세요. 여럿이 할 때는 화면을 보여 주면 돼요.</p>
<div class="card kq-box" id="iq"><div class="iq-start">${seg('mode', '방식', [['front', '앞 두 글자'], ['cho', '초성'], ['mean', '뜻']])}${seg('lv', '난이도', [['easy', '쉬운 것'], ['all', '전부']])}${seg('sec', '시간', [['0', '없음'], ['3', '3초'], ['5', '5초'], ['10', '10초']])}<button type="button" class="btn iq-go">시작하기</button></div>
<div class="iq-play" hidden><p class="kq-bar"><span class="iq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="iq-t" aria-hidden="true"><i></i></p><p class="iq-q" aria-live="polite"></p><p class="iq-m"></p><p class="kq-btns"><button type="button" class="btn iq-show">정답 보기</button><span class="iq-j" hidden><button type="button" class="btn ghost" data-r="0">틀렸어요</button> <button type="button" class="btn" data-r="1">맞혔어요</button></span></p></div><div class="iq-end" hidden></div></div>
<section class="iq-sheet"><h2 id="sheet">인쇄용 문제지</h2><p class="iq-tool"><button type="button" class="btn ghost" id="iq-new">문제 바꾸기</button> <button type="button" class="btn" id="iq-print">인쇄하기</button></p>
<div class="iq-p"><p class="iq-ph"><b>사자성어 퀴즈</b><span>이름</span></p><ol id="iq-l">${ex.map(([w, , m]) => `<li><b>${w.slice(0, 2)}<i></i><i></i></b><span>${esc(m)}</span></li>`).join('')}</ol></div>
<details class="iq-d"><summary>정답 보기</summary><ol id="iq-a">${ex.map(([w, h]) => `<li>${w} <span>${h}</span></li>`).join('')}</ol></details></section>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/idioms/')}">사자성어 ${ALL.length}개 뜻 보기</a></li><li><a href="${url('/proverbs/')}">속담 뒷말 잇기 퀴즈</a></li><li><a href="${url('/hanja/')}">8급·7급 한자 퀴즈</a></li><li><a href="${url('/year-end-greetings/')}">송년회 인사말과 건배사</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
