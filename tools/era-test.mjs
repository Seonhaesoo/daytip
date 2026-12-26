/* node tools/era-test.mjs — 날마다 ICU 일본 달력과 대조 */
import '../src/era.js'; const J = globalThis.JEra; let ok = 0, bad = 0;
const f = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', { era: 'long', year: 'numeric', timeZone: 'UTC' });
for (let t = Date.UTC(1873, 0, 1); t <= Date.UTC(2060, 11, 31); t += 864e5) { const d = new Date(t), r = J.ofDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()); if (f.format(d).replace('元', '1') === r.ja.replace('元', '1')) ok++; else { bad++; if (bad < 5) console.log(d.toISOString(), f.format(d), r.ja); } }
for (const [k, n, w] of [['S', 64, 1989], ['S', 65, null], ['H', 1, 1989], ['H', 31, 2019], ['H', 32, null], ['R', 1, 2019], ['R', 9, 2027], ['T', 15, 1926], ['T', 16, null], ['M', 45, 1912], ['M', 5, null], ['R', 0, null]]) if (J.toYear(k, n) === w) ok++; else { bad++; console.log(k, n, J.toYear(k, n), w); }
if (J.ofYear(2019).map((x) => x.ab).join() !== 'H31,R1' || J.ofYear(2027).map((x) => x.ab).join() !== 'R9' || J.ofYear(1872).length) { bad++; console.log('해'); }
console.log(`연호 ${ok} 맞음, ${bad} 틀림`); process.exit(bad ? 1 : 0);
