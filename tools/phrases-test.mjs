/* 기본 회화 자료 검사 — 빠진 칸, 겹친 말, 이상한 글자, 병음과 한자 수 */
import { phraseData } from './phrases-page.mjs';
let bad = 0, n = 0; const no = (...a) => { bad++; console.log(...a); };
for (const l of ['ja', 'zh']) { const seen = new Set();
  for (const g of phraseData[l]) for (const x of g.list) { n++;
    if (!x.ko || !x.w || !x.han || !/^[가-힣 ,?!]+$/.test(x.han)) no('한글', x);
    if (seen.has(x.w)) no('겹침', x.w); seen.add(x.w);
    if (l === 'ja' && /[一-龥]/.test(x.w) && !/^[ぁ-んァ-ヶー ]+$/.test(x.read)) no('읽기', x);
    if (l === 'ja' && x.read) { const kana = x.w.replace(/[一-龥々]+/g, '(.+)').replace(/[、。]/g, ''); if (!new RegExp(`^${kana}$`).test(x.read.replace(/ /g, ''))) no('읽기가 말과 다름', x); }
    if (l === 'zh') { const c = (x.w.match(/[一-龥]/g) || []).length, v = x.read.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().match(/[aeiou]+/g) || [], h = x.han.replace(/[^가-힣]/g, '').length; if (v.length > c || h < c || /[^a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü' ,]/.test(x.read)) no('병음', x); }
  } }
console.log(`기본 회화 ${n}개, 잘못 ${bad}개`); process.exit(bad ? 1 : 0);
