import '../src/numbers.js';
const N = globalThis.DayNum; let ok = 0, bad = 0;
const t = (got, want) => { if (got === want) ok++; else { bad++; console.log('다름', got, '≠', want); } };
const J = (k, n, w) => t(N.ja(k, n).r.replace(/ /g, ''), w), C = (k, n, w, p) => { t(N.zh(k, n).t, w); if (p) t(N.zh(k, n).r, p); };
J('num', 300, 'さんびゃく'); J('num', 600, 'ろっぴゃく'); J('num', 800, 'はっぴゃく'); J('num', 1000, 'せん'); J('num', 3000, 'さんぜん'); J('num', 8000, 'はっせん'); J('num', 10000, 'いちまん'); J('num', 100000, 'じゅうまん'); J('num', 10000000, 'いっせんまん'); J('num', 100000000, 'いちおく'); J('num', 1e12, 'いっちょう'); J('num', 8e12, 'はっちょう'); J('num', 1980, 'せんきゅうひゃくはちじゅう'); J('num', 12345, 'いちまんにせんさんびゃくよんじゅうご'); J('num', 0, 'ゼロ');
J('money', 4, 'よえん'); J('money', 1004, 'せんよえん'); J('money', 500, 'ごひゃくえん'); J('money', 10000, 'いちまんえん');
J('hour', 4, 'よじ'); J('hour', 7, 'しちじ'); J('hour', 9, 'くじ'); J('hour', 14, 'じゅうよじ'); J('hour', 19, 'じゅうくじ'); J('hour', 20, 'にじゅうじ');
J('minute', 1, 'いっぷん'); J('minute', 5, 'ごふん'); J('minute', 10, 'じゅっぷん'); J('minute', 15, 'じゅうごふん'); J('minute', 30, 'さんじゅっぷん'); J('minute', 26, 'にじゅうろっぷん'); J('minute', 13, 'じゅうさんぷん');
J('month', 4, 'しがつ'); J('month', 9, 'くがつ'); J('month', 12, 'じゅうにがつ'); J('day', 1, 'ついたち'); J('day', 20, 'はつか'); J('day', 24, 'にじゅうよっか'); J('day', 31, 'さんじゅういちにち'); J('day', 11, 'じゅういちにち');
J('age', 20, 'はたち'); J('age', 1, 'いっさい'); J('age', 38, 'さんじゅうはっさい'); J('age', 40, 'よんじゅっさい'); J('age', 100, 'ひゃくさい'); J('people', 1, 'ひとり'); J('people', 4, 'よにん'); J('people', 14, 'じゅうよにん'); J('people', 10, 'じゅうにん');
J('item', 3, 'みっつ'); J('item', 10, 'とお'); J('item', 11, 'じゅういっこ'); J('item', 20, 'にじゅっこ'); J('item', 100, 'ひゃっこ'); J('item', 300, 'さんびゃっこ'); J('item', 1000, 'せんこ');
C('num', 10, '十', 'shí'); C('num', 15, '十五'); C('num', 110, '一百一十', 'yì bǎi yī shí'); C('num', 105, '一百零五'); C('num', 200, '二百'); C('num', 2000, '两千', 'liǎng qiān'); C('num', 2222, '两千二百二十二'); C('num', 10000, '一万', 'yí wàn'); C('num', 20000, '两万'); C('num', 100000, '十万', 'shí wàn'); C('num', 10005, '一万零五'); C('num', 10500, '一万零五百'); C('num', 100000000, '一亿'); C('num', 100010000, '一亿零一万'); C('num', 1002000, '一百万零两千' === '' ? '' : '一百万两千'); C('num', 1010, '一千零一十'); C('num', 120000, '十二万'); C('num', 0, '零'); C('num', 32000, '三万两千');
C('money', 2, '两块'); C('money', 1, '一块', 'yí kuài'); C('money', 12, '十二块'); C('hour', 2, '两点'); C('hour', 12, '十二点'); C('minute', 5, '零五分'); C('minute', 30, '三十分'); C('day', 2, '二号'); C('month', 2, '二月'); C('age', 2, '两岁'); C('people', 1, '一个人', 'yí gè rén'); C('item', 22, '二十二个');
for (const [k, , lo, hi] of N.KINDS) for (const n of [lo, hi, Math.min(hi, 7), Math.min(hi, 12)]) for (const x of [N.ja(k, n), N.zh(k, n)]) if (/undefined|NaN/.test(JSON.stringify(x)) || !x.r) { bad++; console.log(k, n, x); }
console.log(`숫자 읽기 ${ok} 맞음, ${bad} 틀림`); process.exit(bad ? 1 : 0);
