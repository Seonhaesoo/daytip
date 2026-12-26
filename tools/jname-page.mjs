/* 한글 이름 일본어로 (/japanese-name/) — 바꾸는 규칙은 src/jname.js, 성씨 표의 한자·병음은 여기 */
import '../src/jname.js';
const J = globalThis.JName;
/* 우리나라에 많은 성 — 한자는 가장 흔한 것 하나, 병음은 성으로 읽을 때 소리 */
const SEI = [['김', '金', 'Jīn'], ['이', '李', 'Lǐ'], ['박', '朴', 'Piáo'], ['최', '崔', 'Cuī'], ['정', '鄭', 'Zhèng', '郑'], ['강', '姜', 'Jiāng'], ['조', '趙', 'Zhào', '赵'], ['윤', '尹', 'Yǐn'], ['장', '張', 'Zhāng', '张'], ['임', '林', 'Lín'], ['한', '韓', 'Hán', '韩'], ['오', '吳', 'Wú', '吴'], ['서', '徐', 'Xú'], ['신', '申', 'Shēn'], ['권', '權', 'Quán', '权'], ['황', '黃', 'Huáng', '黄'], ['안', '安', 'Ān'], ['송', '宋', 'Sòng'], ['전', '全', 'Quán'], ['홍', '洪', 'Hóng'], ['유', '柳', 'Liǔ'], ['고', '高', 'Gāo'], ['문', '文', 'Wén'], ['양', '梁', 'Liáng'], ['손', '孫', 'Sūn', '孙'], ['배', '裵', 'Péi', '裴'], ['백', '白', 'Bái'], ['허', '許', 'Xǔ', '许'], ['남', '南', 'Nán'], ['노', '盧', 'Lú', '卢']];
export function jnamePage({ url, abs, esc, publisher }) {
  const P = '/japanese-name/', ex = J.name('김민수');
  const say = (t, lang) => `<button type="button" class="play say tts" data-say="${esc(t)}" data-lang="${lang}" aria-label="듣기"></button>`;
  const faq = [
    ['이름을 가타카나로 쓰나요, 히라가나로 쓰나요?', '일본에서는 외국 사람 이름을 가타카나로 적습니다. 성과 이름 사이에는 가운뎃점(・)을 넣거나 한 칸 띄웁니다.'],
    ['받침 있는 이름은 왜 길어지나요?', '일본어에는 받침이 거의 없어서 ㄱ은 ク, ㅁ은 ム, ㄹ은 ル처럼 한 글자를 더 붙입니다. 그래서 김은 キム, 박은 パク가 됩니다.'],
    ['지은은 チウン인가요, ジウン인가요?', '이름 첫소리의 ㄱ·ㄷ·ㅂ·ㅈ은 ジ처럼 흐린 소리로, 성의 첫소리는 チ처럼 맑은 소리로 적는 경우가 많습니다. 사람마다 다르게 쓰기도 해서 마음에 드는 쪽을 골라도 됩니다.'],
    ['여권이나 비자 서류에도 이대로 쓰면 되나요?', '이미 쓰던 가타카나 표기가 있다면 그대로 쓰세요. 은행이나 구청에 다르게 적으면 같은 사람인지 다시 확인해야 할 수 있습니다.'],
  ];
  const body = `<article class="chart jn"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>이름 바꾸기</p><h1 class="title">내 이름을 일본어로</h1>
<p class="lead chart-intro">한글 이름을 넣으면 가타카나로 바꿔 드려요.</p>
<div class="card jcard"><label for="jn">이름</label><input id="jn" type="text" autocomplete="off" maxlength="8" value="김민수">
<p class="err" role="alert" hidden></p>
<div class="jr"><p class="jk" lang="ja">${ex.kana}</p><p class="jh">일본 사람은 <b>${J.read(ex.kana)}</b> 하고 읽어요</p>
<button type="button" class="only" data-only>성 없이 이름만 넣었다면 누르세요</button>
<div class="acts"><button type="button" class="play tts" data-say="${ex.kana}" data-lang="ja-JP">듣기</button><button type="button" class="btn ghost" data-copy>복사</button></div>
<ol class="ks" aria-label="한 글자씩"></ol></div>
<p class="note">성과 이름이 잘못 나뉘면 사이를 띄어 주세요. 넣은 이름은 저장하지 않아요.</p></div>
<div class="card jcard intro"><h2>이렇게 소개해요</h2><p class="jk2" lang="ja"><span data-n>${ex.kana}</span>と申します。</p><p class="jh"><span data-h>${J.read(ex.kana)}</span>토 모-시마스 · <span data-o>김민수라고</span> 합니다</p><button type="button" class="play tts" data-intro data-say="${ex.kana}と申します。" data-lang="ja-JP">듣기</button></div>
<h2>성씨는 이렇게 적어요</h2>
<div class="tw"><table class="cmp jt"><thead><tr><th>성</th><th>일본어</th><th>중국어</th></tr></thead><tbody>${SEI.map(([k, h, p, s]) => { const a = J.name(`${k} 민`).a; return `<tr><th>${k} <small>${h}</small></th><td><b lang="ja">${a}</b>${say(a, 'ja-JP')}</td><td><b lang="zh-CN">${s || h}</b>${say(s || h, 'zh-CN')}<small>${p}</small></td></tr>`; }).join('')}</tbody></table></div>
<p class="note">한자가 다른 성도 있어요. 중국어 이름은 소리가 아니라 <b>내 이름의 한자</b>를 중국어로 읽어요. 그래서 한자를 알아야 바꿀 수 있어요. <a href="${url('/chinese-name/')}">내 이름 중국어로 바꾸기</a></p>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/japanese-names/')}">일본 이름 모음과 이름 뽑기</a></li><li><a href="${url('/kana-reader/')}">일본어 발음 한글로 바꾸기</a></li><li><a href="${url('/english-name/')}">여권 영문 이름 쓰기</a></li><li><a href="${url('/kana/')}">히라가나·가타카나 표</a></li><li><a href="${url('/japanese-day-29-watashi-wa-desu/')}">나는 ~입니다, 일본어로 말하기</a></li><li><a href="${url('/numbers/')}">일본어·중국어 숫자 읽기</a></li></ul></article>`;
  const title = '한글 이름 일본어로 변환 — 가타카나 이름 쓰기와 발음';
  const description = '한글 이름을 넣으면 가타카나로 바꿔 드려요. 일본 사람이 읽는 소리를 듣고, 자기소개 문장까지 바로 복사하세요. 많은 성씨 30개의 일본어·중국어 표기도 있어요.';
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
