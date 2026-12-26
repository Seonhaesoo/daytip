/* 가타카나 전용 쪽 (/katakana/) — 2026-12-27. 글자표는 build.mjs 의 오십음도를 받는다(grid 함수). 낱말은 [가타카나, 뜻] */
import { jaSay } from './words-page.mjs';
export const KATA_WORDS = [
  ['food', '먹을 것', [['コーヒー', '커피'], ['ビール', '맥주'], ['ジュース', '주스'], ['ワイン', '와인'], ['ミルク', '우유'], ['パン', '빵'], ['ケーキ', '케이크'], ['アイスクリーム', '아이스크림'], ['チョコレート', '초콜릿'], ['チーズ', '치즈'], ['バター', '버터'], ['サラダ', '샐러드'], ['スープ', '수프'], ['カレー', '카레'], ['ラーメン', '라멘'], ['ステーキ', '스테이크'], ['ハンバーガー', '햄버거'], ['ピザ', '피자'], ['バナナ', '바나나'], ['トマト', '토마토']]],
  ['shop', '가게와 메뉴판', [['メニュー', '메뉴'], ['セット', '세트'], ['サイズ', '사이즈'], ['サービス', '서비스'], ['レジ', '계산대'], ['レシート', '영수증'], ['カード', '카드'], ['テイクアウト', '포장'], ['セール', '세일'], ['スーパー', '슈퍼마켓'], ['コンビニ', '편의점'], ['デパート', '백화점'], ['レストラン', '레스토랑'], ['バイキング', '뷔페']]],
  ['trip', '길과 숙소', [['ホテル', '호텔'], ['タクシー', '택시'], ['バス', '버스'], ['トイレ', '화장실'], ['エレベーター', '엘리베이터'], ['エスカレーター', '에스컬레이터'], ['チェックイン', '체크인'], ['フロント', '프런트'], ['タオル', '수건'], ['シャワー', '샤워'], ['コンセント', '콘센트'], ['チケット', '표'], ['パスポート', '여권'], ['ビル', '빌딩']]],
  ['life', '생활', [['テレビ', '텔레비전'], ['スマホ', '스마트폰'], ['パソコン', '컴퓨터'], ['カメラ', '카메라'], ['ゲーム', '게임'], ['アニメ', '애니메이션'], ['ニュース', '뉴스'], ['シャツ', '셔츠'], ['ズボン', '바지'], ['ネクタイ', '넥타이'], ['アルバイト', '아르바이트'], ['マンション', '아파트'], ['エアコン', '에어컨'], ['ドア', '문']]],
  ['name', '나라와 도시', [['アメリカ', '미국'], ['イギリス', '영국'], ['フランス', '프랑스'], ['ドイツ', '독일'], ['イタリア', '이탈리아'], ['スペイン', '스페인'], ['ロシア', '러시아'], ['タイ', '태국'], ['ベトナム', '베트남'], ['ソウル', '서울'], ['パリ', '파리'], ['ロンドン', '런던']]],
];
export const KATA_QUIZ = KATA_WORDS.flatMap(([k, , l]) => l.map(([w, ko]) => [w, '', ko, k]));
const SP = [['ファ', 'fa', '파', 'ソファー', '소파'], ['フィ', 'fi', '피', 'フィルム', '필름'], ['フェ', 'fe', '페', 'カフェ', '카페'], ['フォ', 'fo', '포', 'フォーク', '포크'], ['ティ', 'ti', '티', 'パーティー', '파티'], ['ディ', 'di', '디', 'ディズニー', '디즈니'], ['ウィ', 'wi', '위', 'ウィンドウ', '창'], ['ウェ', 'we', '웨', 'ウェブ', '웹'], ['シェ', 'she', '셰', 'シェフ', '셰프'], ['チェ', 'che', '체', 'チェック', '체크'], ['ジェ', 'je', '제', 'ジェラート', '젤라토'], ['ヴ', 'vu', '부', 'ルイ・ヴィトン', '루이 비통']];
const PAIR = [['シ', '시', 'ツ', '츠', '짧은 점이 シ는 왼쪽에 위아래로, ツ는 위쪽에 나란히. 긴 획은 シ가 아래에서 위로, ツ가 위에서 아래로'], ['ソ', '소', 'ン', '응', 'ソ는 위에서 아래로, ン은 아래에서 위로 그어요'], ['ク', '쿠', 'タ', '타', 'ク 안에 짧은 획이 하나 더 있으면 タ'], ['ク', '쿠', 'ワ', '와', 'ク는 왼쪽 위가 삐쳐 나오고, ワ는 네모나게 막혀요'], ['ウ', '우', 'ワ', '와', '위에 꼭지가 있으면 ウ'], ['コ', '코', 'ユ', '유', 'ユ는 아랫줄이 오른쪽으로 삐져나와요'], ['ス', '스', 'ヌ', '누', 'ヌ는 두 획이 서로 가로질러요'], ['チ', '치', 'テ', '테', 'チ는 세로획이 가로줄을 뚫고 올라가요'], ['ナ', '나', 'メ', '메', 'ナ는 가로줄, メ는 비스듬한 가위표'], ['ラ', '라', 'フ', '후', 'ラ는 위에 짧은 줄이 하나 더 있어요']];
const say = (s) => `data-say="${s}" data-lang="ja-JP"`;
const seg = (name, label, opts) => `<fieldset class="kq-set"><legend>${label}</legend><div class="seg" role="group">${opts.map(([v, t], i) => `<button type="button" data-o="${name}" data-v="${v}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div></fieldset>`;
export function katakanaPage({ url, abs, esc, publisher, grids }) {
  const P = '/katakana/', n = KATA_QUIZ.length, title = '가타카나 표 — 발음 듣기, 외우는 법, 메뉴판 단어 읽기', description = `가타카나 46자와 탁음, 요음을 한글 발음과 함께 표로 정리했어요. 누르면 소리가 나요. シ와 ツ처럼 헷갈리는 글자, ファ·ティ 같은 소리, 메뉴판에서 만나는 단어 ${n}개와 퀴즈도 있어요.`;
  const faq = [
    ['가타카나는 언제 쓰나요?', '커피(コーヒー)처럼 외국에서 들어온 말, 외국 사람 이름과 나라 이름, 의성어, 눈에 띄게 하고 싶은 말에 씁니다. 한국 사람 이름도 가타카나로 적습니다.'],
    ['가타카나는 모두 몇 글자인가요?', '기본 글자는 46자입니다. 점과 동그라미를 붙인 글자가 25자, 작은 ャ·ュ·ョ를 붙인 소리가 33개 있습니다. 새로 외울 모양은 46자입니다.'],
    ['ー는 무엇인가요?', '앞소리를 한 박자 길게 끌라는 표시입니다. ビル는 건물, ビール는 맥주라서 길이를 지켜야 뜻이 통합니다. 세로로 쓸 때는 세로로 긋습니다.'],
    ['히라가나부터 외워야 하나요?', '문장에는 히라가나가 더 많이 나오니 보통 히라가나부터 외웁니다. 여행만 갈 생각이라면 메뉴판과 간판에 많은 가타카나부터 시작해도 괜찮습니다.'],
  ];
  const body = `<article class="chart phrs idm kt"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>가타카나</p><h1 class="title">가타카나 표</h1>
<p class="lead">글자를 누르면 소리가 나요.</p><p class="tts-note" hidden></p>
<nav class="ph-nav" aria-label="바로 가기"><a href="#base">기본 46자</a><a href="#pair">헷갈리는 글자</a><a href="#special">ファ·ティ</a><a href="#word">단어 ${n}개</a><a href="#quiz">퀴즈</a></nav>
<h2 id="base">기본 46자</h2>${grids[0]}
<h2 id="daku">점과 동그라미가 붙은 글자</h2>${grids[1]}
<h2 id="yoon">작은 ャ ュ ョ</h2>${grids[2]}
<h2 id="pair">헷갈리는 글자</h2><ul class="kt-p">${PAIR.map(([a, x, b, y, t]) => `<li><button type="button" ${say(a)}><b lang="ja">${a}</b><small>${x}</small></button><button type="button" ${say(b)}><b lang="ja">${b}</b><small>${y}</small></button><p>${t}</p></li>`).join('')}</ul>
<h2 id="special">작은 글자가 붙은 소리</h2><p>외국말 소리를 적으려고 만든 글자예요. 두 글자를 한 박자로 읽어요.</p><table class="cmp kt-s"><thead><tr><th>글자</th><th>소리</th><th>보기</th></tr></thead><tbody>${SP.map(([k, r, h, w, m]) => `<tr><th lang="ja">${k}</th><td>${r} · ${h}</td><td><button type="button" ${say(w)} lang="ja">${w}</button> ${m}</td></tr>`).join('')}</tbody></table>
<h2 id="word">가타카나 단어 ${n}개</h2><p>영어를 일본식으로 읽은 말이 많아요. 소리 내어 읽으면 뜻이 떠올라요.</p>
${KATA_WORDS.map(([, t, l]) => `<h3>${t}</h3><ul class="nm-g kt-w">${l.map(([w, ko]) => `<li><button type="button" ${say(w)}><b lang="ja">${w}</b><span>${jaSay(w, { long: true })}</span><small>${ko}</small></button></li>`).join('')}</ul>`).join('')}
<p class="note">뜻이 우리 생각과 다른 말도 있어요. <span lang="ja">マンション</span>은 저택이 아니라 우리식 아파트, <span lang="ja">バイキング</span>은 뷔페예요.</p>
<h2 id="quiz">가타카나 단어 퀴즈</h2>
<div class="card kq-box" id="kq"><div class="kq-start">${seg('set', '묶음', [['all', '모두'], ...KATA_WORDS.map(([k, t]) => [k, t])])}${seg('dir', '방식', [['read', '단어 보고 뜻'], ['pick', '뜻 보고 단어']])}${seg('n', '문제 수', [['10', '10개'], ['20', '20개']])}<button type="button" class="btn kq-go">시작하기</button></div>
<div class="kq-play" hidden><p class="kq-bar"><span class="kq-n"></span><button type="button" class="kq-quit">그만하기</button></p><p class="kq-q"></p><div class="kq-a"></div><p class="kq-say" role="status"></p></div><div class="kq-end" hidden></div></div>
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links"><li><a href="${url('/kana/')}">히라가나 표</a></li><li><a href="${url('/kana-quiz/')}">가타카나 한 글자 퀴즈</a></li><li><a href="${url('/kana-practice/')}">가타카나 쓰기 연습장 인쇄</a></li><li><a href="${url('/japanese-name/')}">내 이름을 가타카나로</a></li></ul></article>`;
  return { path: P, title, description, body, nav: '/kana/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
