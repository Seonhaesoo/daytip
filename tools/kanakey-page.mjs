/* 일본어 입력기 (/japanese-keyboard/) — 바꾸는 규칙은 src/kanakey.js */
export function kanakeyPage({ url, abs, esc, publisher }) {
  const P = '/japanese-keyboard/';
  const ROWS = ['あいうえお', 'かきくけこ', 'さしすせそ', 'たちつてと', 'なにぬねの', 'はひふへほ', 'まみむめも', 'や ゆ よ', 'らりるれろ', 'わをんー、'];
  const PH = [['ありがとう', '고마워'], ['こんにちは', '안녕하세요'], ['すみません', '실례합니다'], ['おねがいします', '부탁합니다'], ['いただきます', '잘 먹겠습니다'], ['おやすみなさい', '안녕히 주무세요'], ['だいすき', '정말 좋아해'], ['おめでとう', '축하해']];
  const RO = [['し', 'shi · si'], ['ち', 'chi · ti'], ['つ', 'tsu · tu'], ['ふ', 'fu · hu'], ['じ', 'ji · zi'], ['を', 'wo'], ['ん', 'n · nn'], ['っ', '자음 두 번 (gakkou)'], ['きゃ', 'kya'], ['しゃ', 'sha · sya'], ['ー', '- (빼기)'], ['ぁ ゃ', 'xa · xya']];
  const faq = [
    ['한자는 어떻게 쓰나요?', '여기서는 히라가나와 가타카나만 쓸 수 있습니다. 한자까지 쓰려면 컴퓨터나 휴대폰에 일본어 키보드를 추가하세요. 가나를 친 뒤 스페이스를 누르면 한자로 바뀝니다.'],
    ['윈도우에 일본어 키보드를 추가하려면요?', '설정 → 시간 및 언어 → 언어 및 지역 → 언어 추가에서 일본어를 고릅니다. 그다음 Windows 키와 스페이스를 함께 누르면 한국어와 일본어가 바뀝니다.'],
    ['아이폰·갤럭시에서는요?', '아이폰은 설정 → 일반 → 키보드 → 키보드 → 새로운 키보드 추가에서 일본어를 고릅니다. 갤럭시는 설정에서 「삼성 키보드」를 찾아 언어 관리에 일본어를 더합니다.'],
    ['ん이 안 나와요.', 'n을 두 번 누르세요. 뒤에 다른 자음이 오면 한 번만 눌러도 ん이 됩니다. きんえん처럼 모음이 이어지면 kin\'en처럼 n 뒤에 작은따옴표(\')를 넣습니다. kinnen으로 치면 きんねん이 돼요.'],
  ];
  const body = `<article class="chart kk"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span>일본어 입력</p><h1 class="title">일본어 키보드</h1>
<p class="lead chart-intro">설치 없이 바로 쳐서 복사하세요. 영문으로 <b>arigatou</b>를 치면 <b lang="ja">ありがとう</b>가 돼요.</p>
<div class="card kbox">
<div class="kmode" role="group" aria-label="글자"><button type="button" data-m="h" aria-pressed="true">히라가나</button><button type="button" data-m="k" aria-pressed="false">가타카나</button></div>
<textarea id="kt" lang="ja" rows="3" autocapitalize="none" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="arigatou" aria-label="일본어 쓰는 칸"></textarea>
<p class="krd" aria-live="polite"></p>
<div class="acts"><button type="button" class="btn" data-copy>복사</button><button type="button" class="play tts" data-say="" data-lang="ja-JP">듣기</button><button type="button" class="btn ghost" data-clear>모두 지우기</button></div>
<div class="keys" aria-label="가나 자판">${ROWS.map((r) => `<div>${[...r].map((c) => (c === ' ' ? '<i></i>' : `<button type="button" data-c="${c}" lang="ja">${c}</button>`)).join('')}</div>`).join('')}</div>
<div class="kfn"><button type="button" data-turn lang="ja">゛゜小</button><button type="button" data-c=" ">띄어쓰기</button><button type="button" data-c="。" lang="ja">。</button><button type="button" data-back>지우기</button></div>
<p class="note"><span lang="ja">゛゜小</span>는 방금 쓴 글자를 바꿔요. <span lang="ja">か→が, は→ば→ぱ, つ→っ, や→ゃ</span></p>
</div>
<h2>자주 쓰는 말</h2><div class="kph">${PH.map(([j, k]) => `<button type="button" data-w="${j}"><b lang="ja">${j}</b><small>${k}</small></button>`).join('')}</div>
<h2>헷갈리는 영문 자판</h2><div class="kro">${RO.map(([k, r]) => `<span><b lang="ja">${k}</b>${r}</span>`).join('')}</div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>같이 보면 좋아요</h2><ul class="chart-links"><li><a href="${url('/kana-reader/')}">일본어 발음 한글로 바꾸기</a></li><li><a href="${url('/kana/')}">히라가나·가타카나 표</a></li><li><a href="${url('/japanese-name/')}">한글 이름 일본어로 바꾸기</a></li><li><a href="${url('/numbers/')}">일본어·중국어 숫자 읽기</a></li></ul></article>`;
  const title = '일본어 키보드 — 설치 없이 히라가나·가타카나 입력하고 복사';
  const description = '영문 자판으로 치거나 가나 자판을 눌러 일본어를 써요. 히라가나와 가타카나를 바로 바꾸고, 읽는 소리를 듣고, 복사해서 붙여 넣으세요.';
  return { path: P, title, description, body, jsonld: [{ '@context': 'https://schema.org', '@type': 'WebApplication', name: '일본어 키보드', description, url: abs(P), inLanguage: 'ko', applicationCategory: 'UtilitiesApplication', operatingSystem: 'All', offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' }, publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
