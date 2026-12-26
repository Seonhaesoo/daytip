/* node tools/cname-test.mjs — 병음은 ICU 병음 순서로, 간체는 윈도우 변환표로 대조(윈도우에서만) */
import '../src/cname.js'; import { execFileSync } from 'node:child_process';
const C = globalThis.CName; let bad = 0, ok = 0; const no = (...a) => { bad++; console.log(...a); };
const all = [...Object.values(C.S).flat(), ...Object.values(C.N).flat()].filter((x) => [...x.h].length === 1);
/* 1) 간체를 병음 차례로 세웠을 때 적어 둔 병음도 가나다처럼 차례대로여야 한다. 여러 소리로 읽는 글자는 뺀다 */
const POLY = new Set(['朴', '沈', '任', '車', '秘', '都', '乾', '洗', '華', '兒', '俞', '兪', '率', '媛', '重', '和', '鎬', '廣', '茶', '度', '藏', '洙', '石', '載', '宿', '仙', '相', '陸', '賢', '正', '盧', '燕', '曾', '葛', '奇', '眞', '寬', '濟', '輝', '中']);
const tone = (p) => { const m = p.normalize('NFD').match(/[\u0304\u0301\u030c\u0300]/); return m ? '\u0304\u0301\u030c\u0300'.indexOf(m[0]) + 1 : 5; };
const key = (p) => C.plain(p).replace(/v/g, 'u9') + tone(p); const col = new Intl.Collator('zh-u-co-pinyin');
const L = [...new Map(all.map((x) => [x.s, x])).values()].filter((x) => !POLY.has(x.h)).sort((a, b) => col.compare(a.s, b.s));
/* 가장 긴 차례를 벗어난 글자만 골라 낸다 */
{ const best = L.map(() => 1), prev = L.map(() => -1); let e = 0; for (let i = 0; i < L.length; i++) { for (let j = 0; j < i; j++) if (key(L[j].p) <= key(L[i].p) && best[j] + 1 > best[i]) { best[i] = best[j] + 1; prev[i] = j; } if (best[i] > best[e]) e = i; } const keep = new Set(); for (let i = e; i >= 0; i = prev[i]) keep.add(i); L.forEach((x, i) => { if (keep.has(i)) ok++; else no('병음 차례가 다름', x.h, x.s, x.p, '앞뒤', L[i - 1]?.s, L[i - 1]?.p, L[i + 1]?.s, L[i + 1]?.p); }); }
/* 2) 간체 */
if (process.platform === 'win32') { const hs = all.map((x) => x.h).join(''); const ps = `[Console]::OutputEncoding=[Text.Encoding]::UTF8; Add-Type -AssemblyName Microsoft.VisualBasic; $s=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('${Buffer.from(hs).toString('base64')}')); [Microsoft.VisualBasic.Strings]::StrConv($s,[Microsoft.VisualBasic.VbStrConv]::SimplifiedChinese,2052)`; const r = [...execFileSync('powershell', ['-NoProfile', '-Command', ps]).toString('utf8').trim()]; if (r.length !== all.length) no('길이', r.length, all.length); all.forEach((x, i) => { if (r[i] === x.s) ok++; else console.log('간체 확인', x.h, '적음', x.s, '윈도우', r[i]); }); }
/* 3) 한글 소리 — 외래어 표기법 보기 */
for (const [p, k] of [['xí', '시'], ['zhāng', '장'], ['jiāng', '장'], ['zhèng', '정'], ['quán', '취안'], ['jùn', '쥔'], ['xù', '쉬'], ['xiù', '슈'], ['yán', '옌'], ['liǔ', '류'], ['jiǔ', '주'], ['chén', '천'], ['shì', '스'], ['zhì', '즈'], ['zǐ', '쯔'], ['rì', '르'], ['wáng', '왕'], ['wén', '원'], ['yǔ', '위'], ['yuán', '위안'], ['yún', '윈'], ['xióng', '슝'], ['lǚ', '뤼'], ['xuě', '쉐'], ['huì', '후이'], ['guó', '궈'], ['ér', '얼'], ['nángōng', '난궁'], ['jīn', '진'], ['qián', '첸'], ['xiáng', '샹'], ['sī', '쓰'], ['cāo', '차오'], ['wèi', '웨이'], ['jié', '제'], ['yǒng', '융']]) if (C.ko(p) === k) ok++; else no('소리', p, C.ko(p), '≠', k);
for (const x of all) if (!C.ko(x.p)) no('소리 없음', x.p);
for (const [k, w] of [['김민수', '金民秀|Jīn Mínxiù|진민슈'], ['이영애', '李英愛|Lǐ Yīng’ài|리잉아이'], ['남궁민', '南宮民|Nángōng Mín|난궁민'], ['박 지', '朴智|Piáo Zhì|퍄오즈'], ['김 민 수', '金民秀|Jīn Mínxiù|진민슈']]) { const r = C.make(C.split(k), []); const s = [r.han, r.py, r.ko].join('|'); if (s === w) ok++; else no(k, s, '≠', w); }
for (const x of ['', 'Kim', '김', '김 민수아야', '김1']) if (C.split(x)) no('걸러야 함', x);
for (const [k, l] of [...Object.entries(C.S), ...Object.entries(C.N)]) if (new Set(l.map((x) => x.h)).size !== l.length) no('겹침', k);
console.log(`중국어 이름: 글자 ${all.length}, ${ok} 맞음, ${bad} 틀림`); process.exit(bad ? 1 : 0);
