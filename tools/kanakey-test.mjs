import '../src/kanakey.js'; import '../src/jname.js';
const K = globalThis.KanaKey, J = globalThis.JName; let ok = 0, bad = 0; const t = (a, b) => { if (a === b) ok++; else { bad++; console.log(a, '≠', b); } };
const W = { arigatou: 'ありがとう', konnichiha: 'こんにちは', konnnichiha: 'こんにちは', konna: 'こんな', sumimasen: 'すみません', gakkou: 'がっこう', shinbun: 'しんぶん', "kin'en": 'きんえん', kinen: 'きねん', toukyou: 'とうきょう', matcha: 'まっちゃ', maccha: 'まっちゃ', zasshi: 'ざっし', jya: 'じゃ', ja: 'じゃ', ryokou: 'りょこう', 'ra-men': 'らーめん', chotto: 'ちょっと' };
for (const [k, v] of Object.entries(W)) t(K.conv(k, true), v);
t(K.conv('pa-thi-', true), 'ぱーてぃー'); t(K.conv('kon'), 'こn'); t(K.conv('konn'), 'こnn'); t(K.conv('k'), 'k'); t(K.conv('さくr'), 'さくr'); t(K.conv('ARIGATOU', true), 'ありがとう'); t(K.conv('안녕', true), '안녕'); t(K.conv('', true), '');
/* 한 글자씩 칠 때도 같은 결과 */
for (const [k, v] of Object.entries(W)) { let s = ''; for (const c of k) s = K.conv(s + c); t(K.conv(s, true), v); }
t(K.turn('は'), 'ば'); t(K.turn('ば'), 'ぱ'); t(K.turn('ぱ'), 'は'); t(K.turn('ツ'), 'ッ'); t(K.turn('ん'), 'ん'); t(K.kata('らーめん'), 'ラーメン'); t(K.hira('ラーメン'), 'らーめん');
t(J.read(K.kata('ありがとう')), '아리가토우'); t(J.read(K.kata('ざっし')), '잣시'); t(J.read('ン'), '응'); t(J.read('ッ'), '');
console.log(`일본어 입력 ${ok} 맞음, ${bad} 틀림`); process.exit(bad ? 1 : 0);
