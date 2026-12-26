/* node tools/kanaread-test.mjs — 가나 | 들리는 대로 | 외래어 표기법 | 헵번식. 외래어 칸의 * 는 국립국어원이 든 보기(외래어 표기법 표 4·제3장 제6절, 「일본어의 외래어 표기」) */
import '../src/kanakey.js'; import '../src/numbers.js'; import '../src/kanaread.js'; import { JA } from './greetings.mjs'; import { kanaDic } from './kanaread-page.mjs';
import fs from 'node:fs'; import { parseLesson } from './lessons.mjs';
const posts = new URL('../data/posts/', import.meta.url), now = new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 19);
const DIC = kanaDic(fs.readdirSync(posts).map((f) => JSON.parse(fs.readFileSync(new URL(f, posts), 'utf8'))).filter((p) => p.categories.includes(25) && p.date <= now).flatMap((p) => parseLesson(p).words));
const { KanaRead: R, KanaKey: K } = globalThis; let ok = 0, bad = 0;
const t = (a, b, m) => { if (a === b) ok++; else { bad++; console.log(m, '→', a, '≠', b); } };
const W = `サッポロ|삽포로|*삿포로|sapporo
トットリ|톳토리|*돗토리|tottori
ヨッカイチ|욕카이치|*욧카이치|yokkaichi
キュウシュウ|큐-슈-|*규슈|kyūshū
ニイガタ|니이가타|*니가타|niigata
トウキョウ|토-쿄-|*도쿄|tōkyō
オオサカ|오-사카|*오사카|ōsaka
きょうと|쿄-토|*교토|kyōto
おきなわ|오키나와|*오키나와|okinawa
かごしま|카고시마|*가고시마|kagoshima
ほっかいどう|혹카이도-|*홋카이도|hokkaidō
ぐんま|굼마|*군마|gunma
きんかく|킹카쿠|*긴카쿠|kinkaku
いとう ひろぶみ|이토- 히로부미|*이토 히로부미|itō hirobumi
ありがとう|아리가토-|아리가토|arigatō
ありがとうございます|아리가토-고자이마스|아리가토고자이마스|arigatōgozaimasu
こんにちは|콘니치와|곤니치와|konnichiwa
こんばんは|콤방와|곤반와|konbanwa
おはようございます|오하요-고자이마스|오하요고자이마스|ohayōgozaimasu
さようなら|사요-나라|사요나라|sayōnara
すみません|스미마셍|스미마센|sumimasen
ごめんなさい|고멘나사이|고멘나사이|gomennasai
いただきます|이타다키마스|이타다키마스|itadakimasu
おやすみなさい|오야스미나사이|오야스미나사이|oyasuminasai
はじめまして|하지메마시테|하지메마시테|hajimemashite
がっこう|각코-|갓코|gakkō
きっぷ|킵푸|깃푸|kippu
きって|킷테|깃테|kitte
ざっし|잣시|잣시|zasshi
まっちゃ|맛차|맛차|matcha
いっぱい|입파이|잇파이|ippai
ちょっと|촛토|좃토|chotto
もっと|못토|못토|motto
しんぶん|심붕|신분|shinbun
さんぽ|삼포|산포|sanpo
てんぷら|템푸라|덴푸라|tenpura
げんき|겡키|겐키|genki
でんわ|뎅와|덴와|denwa
みんな|민나|민나|minna
おんせん|온셍|온센|onsen
ほんや|홍야|혼야|hon'ya
きんえん|킹엥|긴엔|kin'en
せんえん|셍엥|센엔|sen'en
せんせい|센세-|센세이|sensei
がくせい|가쿠세-|가쿠세이|gakusei
えいが|에-가|에이가|eiga
とけい|토케-|도케이|tokei
へいせい|헤-세-|헤이세이|heisei
ていねい|테-네-|데이네이|teinei
けいさつ|케-사츠|게이사쓰|keisatsu
けいい|케-이|게이이|keii
おとうさん|오토-상|오토산|otōsan
おかあさん|오카-상|오카산|okāsan
おにいさん|오니이상|오니산|oniisan
おねえさん|오네-상|오네산|onēsan
おばあさん|오바-상|오바산|obāsan
おじいさん|오지이상|오지산|ojiisan
おいしい|오이시이|오이시|oishii
おおきい|오-키이|오키|ōkii
とおい|토-이|도이|tōi
とおり|토-리|도리|tōri
こおり|코-리|고리|kōri
ほのお|호노-|호노|honō
とおか|토-카|도카|tōka
くうこう|쿠-코-|구코|kūkō
ゆうびんきょく|유-빙쿄쿠|유빈쿄쿠|yūbinkyoku
じゅうまい|주-마이|주마이|jūmai
みずうみ|미즈우미|미즈우미|mizuumi
ばあい|바아이|바아이|baai
おもう|오모우|오모우|omou
きょう|쿄-|교|kyō
りょこう|료코-|료코|ryokō
びょういん|뵤-잉|뵤인|byōin
ひゃく|햐쿠|햐쿠|hyaku
さんびゃく|삼뱌쿠|산뱌쿠|sanbyaku
ろっぴゃく|롭퍄쿠|롯퍄쿠|roppyaku
ぎゅうにゅう|규-뉴-|규뉴|gyūnyū
しゃしん|샤싱|샤신|shashin
じゃあね|자-네|자네|jāne
ちゃいろ|차이로|자이로|chairo
つなみ|츠나미|쓰나미|tsunami
つづく|츠즈쿠|쓰즈쿠|tsuzuku
はなぢ|하나지|하나지|hanaji
ふじさん|후지상|후지산|fujisan
すし|스시|스시|sushi
うどん|우동|우돈|udon
らーめん|라-멩|라멘|rāmen
ラーメン|라-멩|라멘|rāmen
コーヒー|코-히-|고히|kōhī
パーティー|파-티-|파티|pātī
ミルクティー|미루쿠티-|미루쿠티|mirukutī
ディズニーランド|디즈니-란도|디즈니란도|dizunīrando
ファミリーマート|화미리-마-토|화미리마토|famirīmāto
フォーク|훠-쿠|훠쿠|fōku
カフェ|카훼|가훼|kafe
フィルム|휘루무|휘루무|firumu
ウィンドウズ|윈도-즈|윈도즈|windōzu
ウェブ|웨부|웨부|webu
ヴァイオリン|바이오링|바이오린|vaiorin
チェック|첵쿠|젯쿠|chekku
シェフ|셰후|셰후|shefu
ジェットコースター|젯토코-스타-|젯토코스타|jettokōsutā
トゥモロー|투모로-|투모로|tumorō
デュエット|듀엣토|듀엣토|dyuetto
メニュー|메뉴-|메뉴|menyū
サッカー|삭카-|삿카|sakkā
マクドナルド|마쿠도나루도|마쿠도나루도|makudonarudo
クリスマス|쿠리스마스|구리스마스|kurisumasu
ソウル|소우루|소우루|souru
メイク|메이쿠|메이쿠|meiku
コンピューター|콤퓨-타-|곤퓨타|konpyūtā
わたしは がくせいです|와타시와 가쿠세-데스|와타시와 가쿠세이데스|watashi wa gakuseidesu
トイレは どこですか。|토이레와 도코데스카.|도이레와 도코데스카.|toire wa dokodesuka.
これはいくらですか？|코레와 이쿠라데스카?|고레와 이쿠라데스카?|kore wa ikuradesuka?
それいくらですか|소레이쿠라데스카|소레이쿠라데스카|soreikuradesuka
にほんへ いきます|니홍에 이키마스|니혼에 이키마스|nihon e ikimasu
がっこうへいきます|각코-에 이키마스|갓코에 이키마스|gakkō e ikimasu
みずを ください|미즈오 쿠다사이|미즈오 구다사이|mizu o kudasai
ここではありません|코코데와 아리마셍|고코데와 아리마센|kokode wa arimasen
ちちは せんせいです|치치와 센세-데스|지치와 센세이데스|chichi wa senseidesu
わたしは　がくせい|와타시와 가쿠세-|와타시와 가쿠세이|watashi wa gakusei
ほんをよみます|홍오 요미마스|혼오 요미마스|hon o yomimasu
えきへは|에키에와|에키에와|eki e wa
わたし は キム です|와타시 와 키무 데스|와타시 와 기무 데스|watashi wa kimu desu
そうします|소-시마스|소시마스|sōshimasu
おいしそう|오이시소-|오이시소|oishisō
きのううみへ いった|키노-우미에 잇타|기노우미에 잇타|kinōumi e itta
バスではたらく|바스데하타라쿠|바스데하타라쿠|basudehataraku
あさはコーヒーです|아사와 코-히-데스|아사와 고히데스|asa wa kōhīdesu
えきはどこですか|에키와 도코데스카|에키와 도코데스카|eki wa dokodesuka
レモンをください|레몽오 쿠다사이|레몬오 구다사이|remon o kudasai
コーン|코-ㅇ|곤|kōn
つくえのうえ|츠쿠에노우에|쓰쿠에노우에|tsukuenoue
たべています|타베테이마스|다베테이마스|tabeteimasu
いいとおもいます|이이토오모이마스|이토오모이마스|iitoomoimasu
まどがあります|마도가아리마스|마도가아리마스|madogaarimasu
これもおいしい|코레모오이시이|고레모오이시|koremooishii
がっこうにいく|각코-니이쿠|갓코니이쿠|gakkōniiku
おはよう|오하요-|오하요|ohayō
へや|헤야|헤야|heya
はな|하나|하나|hana
はは|하하|하하|haha
へいわ|헤-와|헤이와|heiwa
はい|하이|하이|hai
ﾗｰﾒﾝ|라-멩|라멘|rāmen
ｶﾞｯｺｳ|각코-|갓코|gakkō
ﾊﾟﾝﾀﾞ|판다|판다|panda`.split('\n').map((x) => x.split('|'));
for (const [k, e, l, r] of W) {
  const x = R.read(k);
  t(x.ear, e, k + ' 들리는 대로'); t(x.law, l.replace('*', ''), k + ' 외래어'); t(x.ro, r, k + ' 로마자');
  /* 자판으로 치면 다시 같은 가나 */
  t(K.hira(K.conv(x.key, true)).replace(/[ 　、,。.？?]/g, ''), x.hira.replace(/[ 　、,。.？?]/g, ''), k + ' 자판 ' + x.key);
}
/* 가나 바꾸기·떨어진 탁점·되풀이표·부호 */
t(R.read('ひらがな').kata, 'ヒラガナ', '가타카나로'); t(R.read('カタカナ').hira, 'かたかな', '히라가나로'); t(R.read('ヴァイオリン').hira, 'ゔぁいおりん', 'ヴ'); t(R.norm('か\u3099っこう'), 'がっこう', '떨어진 탁점'); t(R.norm('ｱﾘｶﾞﾄｳ｡'), 'アリガトウ。', '반각'); t(R.norm('いすゞ'), 'いすず', '되풀이표'); t(R.read('「はい」、いいえ。').ear, '‘하이’, 이이에.', '부호'); t(R.read('コ－ヒ〜').ear, '코－히-', '물결');
/* 로마자 → 가나 */
for (const [a, b] of [['arigatou', 'ありがとう'], ['Tōkyō', 'とうきょう'], ['Ōsaka', 'おおさか'], ['konnichiwa', 'こんにちは'], ['shimbun', 'しんぶん'], ['matcha', 'まっちゃ'], ["kin'en", 'きんえん'], ['watashi wa gakusei desu', 'わたし は がくせい です'], ['mizu o kudasai', 'みず を ください'], ['nihon e ikimasu', 'にほん へ いきます'], ['gakkou', 'がっこう'], ['ra-men', 'らーめん'], ['Shinjuku', 'しんじゅく']]) t(R.read(a).hira, b, a);
t(R.read('watashi wa gakusei desu').ear, '와타시 와 가쿠세- 데스', '로마자 문장');
/* 한자: 데이팁 낱말·숫자·괄호 읽기, 모르는 한자는 그대로 */
const D = (s, w) => t(R.read(s, DIC).hira, w, s);
D('先生', 'せんせい'); D('日本人です', 'にほんじんです'); D('家族は四人です', 'かぞくは四人です'); D('500円', 'ごひゃくえん'); D('1,500円です', 'せんごひゃくえんです'); D('4時30分', 'よじさんじゅっぷん'); D('4月1日', 'しがつついたち'); D('3時間', 'さんじかん'); D('2027年', 'にせんにじゅうななねん'); D('2人', 'ふたり'); D('漢字(かんじ)', 'かんじ'); D('日本人形', '日本人形'); D('三ヶ月', '三か月'); D('母は会社員です', 'はははかいしゃいんです'); D('母さん', '母さん'); D('3日目', '3日目');
t(R.read('母は会社員です', DIC).ear, '하하와 카이샤인데스', '母は'); t(R.read('東京へ行く', DIC).left.join(), '東京,行', '남은 한자'); t(R.read('東京へ行く', DIC).ear, '東京에 行쿠', '한자는 그대로');
for (const [w, r] of JA) t(R.read(w, DIC).hira.replace(/[。！]/g, ''), r.replace(/[。！]/g, ''), '인사말 ' + w);
/* 읽을 것이 없을 때·이상한 값 */
for (const s of ['', '   ', '안녕', '123', '!!', 'bcd', null]) t(R.read(s), null, '빈 값 ' + s);
for (const s of ['ん', 'っ', 'ー', 'ーーー', 'っっっ', 'ぁぃぅ', 'ゃ', '😀あ', '漢字', 'あ\nい', 'ン゛', '<b>あ</b>', 'あ'.repeat(5000)]) { const x = R.read(s, DIC); t(!!x && !/undefined|NaN|null/.test([x.ear, x.law, x.ro, x.key].join()), true, '이상한 값 ' + s.slice(0, 9)); }
console.log(`가나 읽기 ${W.length}낱말 — ${ok} 맞음, ${bad} 틀림`); process.exit(bad ? 1 : 0);
