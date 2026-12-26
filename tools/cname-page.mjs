/* 한글 이름 중국어로 (/chinese-name/) — 한자·병음 표는 src/cname.js */
import '../src/cname.js';
const C = globalThis.CName;
const TOP = '김 이 박 최 정 강 조 윤 장 임 한 오 서 신 권 황 안 송 유 홍 전 고 문 양 손 배 백 허 남 노 심 하 곽 성 차 주 우 구 민 류 나 진'.split(' ');
export function cnamePage({ url, abs, esc, publisher }) {
  const P = '/chinese-name/', ex = C.make(C.split('김민수'), []);
  const faq = [
    ['중국어 이름은 왜 한자를 알아야 하나요?', '중국에서는 한국 이름을 소리로 옮기지 않고, 이름의 한자를 중국어로 읽습니다. 같은 지민이라도 한자가 다르면 중국어 이름과 소리가 달라져요.'],
    ['하늘, 아름처럼 한자가 없는 이름은요?', '정해진 답이 없어서 본인이 고릅니다. 뜻이 같은 글자를 쓰거나(하늘 → 天), 소리가 비슷한 글자를 골라 써요. 명함이나 서류에 쓸 이름이라면 중국 사람에게 뜻이 괜찮은지 한 번 물어보세요.'],
    ['내 이름 한자를 모르겠어요.', '가족관계증명서에 한자 이름이 함께 적혀 있어요. 한자를 신고하지 않은 이름은 한글만 나옵니다.'],
    ['간체와 번체 가운데 무엇을 쓰나요?', '중국 본토와 싱가포르는 간체, 대만과 홍콩은 번체를 씁니다. 위 결과에서 크게 나온 글자가 간체예요.'],
  ];
  const body = `<article class="chart cn"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>이름 바꾸기</p><h1 class="title">내 이름을 중국어로</h1>
<p class="lead chart-intro">한글 이름을 넣고 한자를 고르면 중국어 이름과 소리가 나와요.</p>
<div class="card jcard"><label for="cn">이름</label><input id="cn" type="text" autocomplete="off" maxlength="8" value="김민수">
<p class="err" role="alert" hidden></p>
<div class="jr"><p class="jk" lang="zh-CN">${ex.sim}</p><p class="cpy" lang="zh-Latn">${ex.py}</p><p class="jh"><b>${ex.ko}</b> 하고 읽어요</p><p class="tr"></p>
<div class="acts"><button type="button" class="play tts" data-say="${ex.sim}" data-lang="zh-CN">듣기</button><button type="button" class="btn ghost" data-copy>복사</button></div></div>
<div class="pk" hidden></div>
<p class="note">넣은 이름은 저장하지 않아요.</p></div>
<div class="card jcard intro"><h2>이렇게 소개해요</h2><p class="jk2" lang="zh-CN">你好，我叫<span data-n>${ex.sim}</span>。</p><p class="jh"><span lang="zh-Latn">Nǐ hǎo, wǒ jiào <span data-np>${ex.py}</span>.</span><br>안녕하세요, 저는 <span data-o>김민수라고</span> 합니다.</p><button type="button" class="play tts" data-intro data-say="你好，我叫${ex.sim}。" data-lang="zh-CN">문장 듣기</button></div>
<h2>성씨는 이렇게 읽어요</h2>
<div class="tw"><table class="cmp jt"><thead><tr><th>성</th><th>중국어</th><th>소리</th></tr></thead><tbody>${TOP.map((k) => { const x = C.S[k][0]; const p = x.p[0].toUpperCase() + x.p.slice(1); return `<tr><th>${k} <small>${x.h}</small></th><td><b lang="zh-CN">${x.s}</b><button type="button" class="play say tts" data-say="${x.s}" data-lang="zh-CN" aria-label="${k} 듣기"></button></td><td>${p} <small>${C.ko(x.p)}</small></td></tr>`; }).join('')}</tbody></table></div>
<p class="note">성이 같아도 한자가 다르면 소리가 달라요. 한글 소리는 외래어 표기법을 따랐어요.</p>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/self-introduction/')}">중국어 자기소개 만들기</a></li><li><a href="${url('/english-name/')}">여권 영문 이름 쓰기</a></li><li><a href="${url('/japanese-name/')}">내 이름을 일본어로</a></li><li><a href="${url('/pinyin/')}">병음·성조표</a></li><li><a href="${url('/numbers/')}">중국어·일본어 숫자 읽기</a></li></ul></article>`;
  const title = '한글 이름 중국어로 변환 — 내 이름 한자와 병음, 발음';
  const description = '한글 이름을 넣고 한자를 고르면 중국어 이름(간체), 병음, 한글 발음이 나와요. 김·이·박 등 성씨 40개를 중국어로 읽는 법과 자기소개 문장도 있어요.';
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
