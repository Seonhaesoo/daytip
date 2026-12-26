/* node tools/ename-test.mjs — 외교부·국립국어원 보기와 대조 */
import '../src/ename.js'; const E = globalThis.EName; let ok = 0, bad = 0;
const eq = (k, a, b) => { if (a === b) ok++; else { bad++; console.log(k, a, '≠', b); } };
for (const [k, w] of [['홍길동', 'HONG GILDONG'], ['홍 길 동', 'HONG GILDONG'], ['김빛나', 'GIM BITNA'], ['한복남', 'HAN BOKNAM'], ['홍빛나', 'HONG BITNA'], ['민용하', 'MIN YONGHA'], ['송나리', 'SONG NARI'], ['김요셉', 'GIM YOSEP'], ['김다윗', 'GIM DAWIT'], ['남궁민', 'NAMGUNG MIN'], ['정 다은', 'JEONG DAEUN'], ['최희영', 'CHOE HUIYEONG'], ['설윤아', 'SEOL YUNA'], ['곽원빈', 'GWAK WONBIN'], ['여혜리', 'YEO HYERI'], ['하늘봄별', 'HA NEULBOMBYEOL']]) eq(k, E.make(E.split(k), [], '').pass, w);
for (const [k, w] of [['김민수', 'KIM MINSU'], ['이영희', 'LEE YEONGHUI'], ['박지성', 'PARK JISEONG'], ['정우성', 'JEONG USEONG']]) { const s = E.split(k); eq(k, E.make(s, E.start(s), '').pass, w); }
{ const s = E.split('홍길동'), r = E.make(s, [], '-'); eq('붙임표', r.pass, 'HONG GIL-DONG'); eq('서양', r.west, 'Gil-dong Hong'); eq('띄움', E.make(s, [], ' ').west, 'Gil Dong Hong'); eq('쉼표', E.make(s, [], '').comma, 'Hong, Gildong'); }
for (const x of ['', 'Kim', '김', '김1']) if (E.split(x)) { bad++; console.log('걸러야 함', x); }
for (let i = 0xac00; i <= 0xd7a3; i++) if (!/^[a-z]+$/.test(E.rom(String.fromCharCode(i)))) { bad++; console.log(String.fromCharCode(i)); break; }
for (const [n, T] of [['성', E.S], ['이름', E.N]]) for (const [k, l] of Object.entries(T)) if (l.some((x) => !/^[a-z]+$/.test(x))) { bad++; console.log(n, k); }
console.log(`영문 이름: ${ok} 맞음, ${bad} 틀림`); process.exit(bad ? 1 : 0);
