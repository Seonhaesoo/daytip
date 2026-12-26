import { decode } from './lessons.mjs';
/* 2027 단계별 과정 — /chinese-2027/ · /japanese-2027/ 목차와 분류(data/categories.json 30~36, 40~46)가 함께 쓰는 자료.
 * 새 수업 글: categories 에 그 단계 분류 id, slug 는 chinese-2027-<단계>-<번호>-… (japanese-2027-…). 예: chinese-2027-1-01-four-tones
 * 그러면 목차의 그 자리에 저절로 링크가 붙고, 예약 글이면 공개 날짜가 보인다. 2026 과정(분류 24·25, N일차)과는 섞이지 않는다. */
export const COURSE27 = {
  zh: {
    path: '/chinese-2027/', cat: 30, name: '중국어', old: '/chinese-course/', html: 'zh-Hans',
    title: '2027 중국어 단계별 과정', sub: '성조부터 HSK 맛보기까지 여섯 단계', days: '월·수·금',
    stages: [
      { cat: 31, name: '성조와 발음', count: 12, goal: '병음을 보고 소리 낼 수 있어요', topics: [],
        lessons: ['성조 4개, 손으로 그리며 따라 하기', '1성과 4성, 높게 쭉 그리고 뚝', '2성과 3성, 올리기와 누르기', '힘 빼고 짧게, 경성', '3성이 이어질 때 你好 읽는 법', '입술과 혀끝 소리 b p m f d t n l', 'g k h 와 j q x', '혀를 말아 올리는 zh ch sh r', 'z c s 와 zh ch sh 구별하기', '모음 a o e i u ü', '-n 과 -ng 받침', '병음만 보고 읽어 보기'] },
      { cat: 32, name: '왕초보 문장', count: 36, goal: '인사하고, 나를 소개하고, 간단히 묻고 답해요', topics: ['인사', '이름·나라', '숫자·나이', '가족', '시간·요일', '가격', '좋아하는 것', '부탁하기'] },
      { cat: 33, name: '기초 문법', count: 30, goal: '어순을 알고 문장을 스스로 만들어요', topics: ['어순', '是·有·在', '不와 没', '了', '的', '양사', '会·能·可以', '비교하기'] },
      { cat: 34, name: '여행·생활 회화', count: 30, goal: '공항부터 식당까지 필요한 말을 해요', topics: ['공항', '택시·지하철', '호텔', '식당 주문', '쇼핑', '길 묻기', '아플 때', '전화'] },
      { cat: 35, name: '패턴 말하기', count: 30, goal: '틀 하나로 여러 문장을 말해요', topics: ['我想…', '我觉得…', '因为…所以…', '虽然…但是…', '一边…一边…', '越来越…'] },
      { cat: 36, name: 'HSK 맛보기', count: 18, goal: '시험 문제 꼴에 익숙해져요', topics: ['듣기', '읽기', '쓰기', '자주 나오는 낱말'] },
    ],
  },
  ja: {
    path: '/japanese-2027/', cat: 40, name: '일본어', old: '/japanese-course/', html: 'ja',
    title: '2027 일본어 단계별 과정', sub: '히라가나부터 JLPT 맛보기까지 여섯 단계', days: '화·목·토',
    stages: [
      { cat: 41, name: '히라가나·가타카나', count: 18, goal: '글자를 보고 소리 내어 읽어요', topics: [],
        lessons: ['あいうえお 다섯 글자', 'か행과 さ행', 'た행과 な행', 'は행과 ま행', 'や행·ら행과 わ を ん', '히라가나 섞어 읽기', '점과 동그라미, が행부터 ぱ행까지', '작은 ゃ ゅ ょ', '작은 っ와 길게 읽는 소리', '히라가나로 낱말 읽기', 'ア행과 カ행', 'サ행과 タ행', 'ナ행과 ハ행', 'マ행·ヤ행·ラ행과 ワ ン', 'シ와 ツ, ソ와 ン 구별하기', '길게 읽는 ー와 작은 ッ', '간판과 메뉴 읽기', '두 글자 함께 읽어 보기'] },
      { cat: 42, name: '왕초보 문장', count: 36, goal: '인사하고, 나를 소개하고, 간단히 묻고 답해요', topics: ['인사', '이름·나라', '숫자·나이', '가족', '시간·요일', '가격', '좋아하는 것', '부탁하기'] },
      { cat: 43, name: '기초 문법', count: 36, goal: '조사와 동사 활용으로 문장을 만들어요', topics: ['は·が·を', 'に·で·へ', 'ます형', 'て형', 'ない형', 'た형', 'い형용사', 'な형용사'] },
      { cat: 44, name: '여행·생활 회화', count: 30, goal: '공항부터 식당까지 필요한 말을 해요', topics: ['공항', '전철·버스', '호텔', '식당 주문', '편의점', '쇼핑', '길 묻기', '아플 때'] },
      { cat: 45, name: '패턴 말하기', count: 24, goal: '틀 하나로 여러 문장을 말해요', topics: ['〜たいです', '〜てください', '〜てもいいですか', '〜と思います', '〜ことができます', '〜たことがあります'] },
      { cat: 46, name: 'JLPT 맛보기', count: 12, goal: '시험 문제 꼴에 익숙해져요', topics: ['글자·어휘', '문법', '읽기', '듣기'] },
    ],
  },
};
/* 글 → { lang, stage(1~6), no } 또는 null */
export function lesson27(post) {
  const m = String(post.slug).match(/^(chinese|japanese)-2027-([1-6])-(\d{1,2})(?:-|$)/);
  if (!m) return null;
  const lang = m[1] === 'chinese' ? 'zh' : 'ja', stage = +m[2], no = +m[3];
  return post.categories.includes(COURSE27[lang].stages[stage - 1].cat) ? { lang, stage, no } : null;
}
/* 글 본문의 낱말 카드(.c27-i) → 단어장·홈에 쓸 낱말. 꼴은 집 서버 app/study/course27.py 의 site_html 이 만든다 */
export function parse27(post) {
  const plain = (h) => decode(String(h || '').replace(/<[^>]+>/g, '')).trim();
  const rel = (u) => u && decodeURIComponent(decode(u).replace(/^https?:\/\/daytip\.kr/, '').split('?')[0]);
  return String(post.content).split('<div class="c27-i">').slice(1).map((x) => {
    const [card, ex = ''] = x.split('</div><h2>')[0].split('<div class="ex">');
    const get = (h, cls) => plain((h.match(new RegExp(`<p class="${cls}"[^>]*>([\\s\\S]*?)</p>`)) || [])[1]);
    const src = (h) => rel((h.match(/data-src="([^"]+)"/) || [])[1]);
    const word = get(card, 'w');
    return { word, reading: get(card, 'rd') || word, meaning: get(card, 'ko'), audio: src(card), example: plain((ex.match(/<p>([\s\S]*?)<\/p>/) || [])[1]), exampleKo: get(ex, 'ko'), exampleAudio: src(ex) };
  }).filter((w) => w.word);
}
