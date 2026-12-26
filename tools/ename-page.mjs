/* 한글 이름 영문으로 (/english-name/) — 규칙은 src/ename.js. 여권 규칙은 외교부 여권안내에서 확인(2026-12-26) */
import '../src/ename.js';
const E = globalThis.EName;
const TOP = '김 이 박 최 정 강 조 윤 장 임 한 오 서 신 권 황 안 송 유 홍 전 고 문 양 손 배 백 허 남 심 노 하 곽 성 차 주 우 구 민 류 나 진'.split(' ');
const PP = 'https://www.passport.go.kr/home/kor/contents.do?menuPos=';
export function enamePage({ url, abs, esc, publisher }) {
  const P = '/english-name/', sp = E.split('김민수'), ex = E.make(sp, E.start(sp), '');
  const faq = [
    ['여권 영문 이름은 어떻게 정하나요?', '가족관계등록부의 한글 이름을 국어의 로마자 표기법에 따라 한 음절씩 옮겨 적는 것이 기준입니다.'],
    ['이름 사이에 붙임표를 넣어도 되나요?', '붙여 쓰는 것이 원칙이고, 음절 사이에 붙임표(-)를 넣거나 띄어 쓰는 것도 됩니다. 이미 받은 비자가 있으면 띄어쓰기만 달라져도 쓰지 못할 수 있어서 창구에 먼저 말해야 해요.'],
    ['여권 영문 이름을 나중에 바꿀 수 있나요?', '거의 못 바꿉니다. 다시 발급받을 때도 예전과 똑같이 적는 것이 원칙이고, 발음이 뚜렷하게 다르거나 해외 취업·유학에서 다른 표기를 이미 쓴 경우처럼 정해진 사유만 받아 줍니다. 신용카드나 토익 이름과 다르다는 이유로는 안 돼요.'],
    ['가족과 성을 다르게 적었어요.', '함께 출국하면서 가족의 성을 맞춰야 할 때는 성만 바꿀 수 있습니다. 이름은 이 사유로 바꿀 수 없어요.'],
  ];
  const cp = (k) => `<button type="button" class="btn ghost" data-cp="${k}">복사</button>`;
  const body = `<article class="chart en"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>이름 바꾸기</p><h1 class="title">내 이름 영문으로</h1>
<p class="lead chart-intro">여권에 쓰는 방식 그대로 바꿔 드려요.</p>
<div class="card jcard"><label for="en">이름</label><input id="en" type="text" autocomplete="off" maxlength="8" value="김민수">
<p class="err" role="alert" hidden></p>
<div class="jr"><p class="jk" lang="en">${ex.pass}</p><p class="warn"></p></div>
<div class="pk" hidden></div>
<p class="note">넣은 이름은 저장하지 않아요.</p></div>
<div class="card jcard"><h2 style="margin:0 0 4px">서류마다 이렇게 써요</h2><dl class="forms"><dt>여권·항공권</dt><dd data-f="pass">${ex.pass}</dd>${cp('pass')}<dt>성 (Surname)</dt><dd data-f="sur">${ex.sur}</dd>${cp('sur')}<dt>이름 (Given)</dt><dd data-f="giv">${ex.giv}</dd>${cp('giv')}<dt>명함·이메일</dt><dd data-f="west">${ex.west}</dd>${cp('west')}<dt>영문 이력서</dt><dd data-f="comma">${ex.comma}</dd>${cp('comma')}</dl></div>
<div class="card" style="padding:14px 16px;margin:0 0 20px"><b>이미 여권이 있다면 여권과 똑같이 쓰세요.</b><p class="note" style="margin:4px 0 0">항공권 이름이 여권과 다르면 탑승이 안 될 수 있어요. 처음 만드는 여권이라면 가족의 성 표기부터 확인하세요.</p></div>
<h2>성씨 영문 표기</h2>
<div class="tw"><table class="cmp"><thead><tr><th>성</th><th>표기법대로</th><th>다르게도 써요</th></tr></thead><tbody>${TOP.map((k) => { const l = E.parts(E.split(k + '아'))[0].list; return `<tr><th>${k}</th><td>${l[0].toUpperCase()}</td><td>${l.slice(1).join(', ').toUpperCase() || '–'}</td></tr>`; }).join('')}</tbody></table></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<p class="note">확인한 곳: 외교부 여권안내 <a href="${PP}37" target="_blank" rel="noopener">로마자성명 표기 방법</a> · <a href="${PP}39" target="_blank" rel="noopener">변경 허용 요건</a>, 국립국어원 <a href="https://www.korean.go.kr/front/page/pageView.do?page_id=P000150&amp;mn_id=99" target="_blank" rel="noopener">로마자 표기법</a></p>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/japanese-name/')}">내 이름을 일본어로</a></li><li><a href="${url('/chinese-name/')}">내 이름을 중국어로</a></li><li><a href="https://filecheop.com/photo/">여권 사진 크기 맞추기</a></li></ul></article>`;
  const title = '영문 이름 변환기 — 여권 로마자 이름 쓰는 법';
  const description = '한글 이름을 넣으면 여권에 쓰는 영문 이름으로 바꿔 드려요. 김 KIM, 이 LEE처럼 성씨마다 쓰는 표기, 붙임표와 띄어쓰기, 나중에 바꿀 수 있는지까지 확인하세요.';
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
