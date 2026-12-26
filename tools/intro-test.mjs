/* 자기소개 — 모든 낱말 조합에서 빈칸·이상한 글자가 없는지, 두 병음 표(cname.js 와 words-page.mjs)가 같은 한글을 내는지 */
import './intro-page.mjs';
import { wordData, pyHangul } from './words-page.mjs';
const I = globalThis.Intro; let n = 0, bad = 0; const no = (...a) => { bad++; console.log(...a); };
for (const l of ['ja', 'zh']) for (let i = 0; i < 12; i++) for (const name of ['김민수', '이서연', '박지훈', '최은', '']) for (const age of [0, 1, 8, 20, 21, 44, 99]) {
  const o = { name, age, city: Math.min(i, 10), job: i, hob: 11 - i }, r = I.view(l, o);
  for (const x of r.lines) { n++; if (!x.ko || !x.w || !x.read || /undefined|NaN|null/.test(JSON.stringify(x)) || !/^[가-힣 ,!]+$/.test(x.han)) no(l, x); }
  if (r.miss) no('이름 못 바꿈', name); if (r.lines.length !== 2 + (name ? 1 : 0) + (age ? 1 : 0) + 3) no('줄 수', r.lines.length);
}
for (const g of wordData.zh) for (const x of g.list) for (const s of x.py.split(/[ -]/)) { n++; if (pyHangul(s) !== globalThis.CName.ko(s)) no('병음 한글 다름', s, pyHangul(s), globalThis.CName.ko(s)); }
console.log(`자기소개·병음 ${n}번, 잘못 ${bad}`); process.exit(bad ? 1 : 0);
