import '../src/pytone.js'; const c = globalThis.PyTone.conv; let bad = 0;
for (const [a, b] of [['ni3 hao3', 'nǐ hǎo'], ['ni3hao3', 'nǐhǎo'], ['zhong1guo2', 'zhōngguó'], ['nv3', 'nǚ'], ['lu:4', 'lǜ'], ['xie4xie5', 'xièxie'], ['gui4', 'guì'], ['jiu3', 'jiǔ'], ['shou3', 'shǒu'], ['xue2', 'xué'], ['Bei3jing1', 'Běijīng'], ['A1', 'Ā'], ['er2', 'ér'], ['hello', 'hello'], ['123', '123'], ['', ''], ['lüe4', 'lüè'], ['duo1', 'duō'], ['xiong2', 'xióng']]) if (c(a) !== b) { bad++; console.log(a, c(a), '≠', b); }
console.log(bad ? `틀림 ${bad}` : '성조 붙이기 모두 맞음'); process.exit(bad ? 1 : 0);
