/* 주제별 기초 단어 (/japanese-words/ · /chinese-words/) — 2026-12-27
 * 일본어: 뜻=말=가나  /  중국어: 뜻=말=병음(음절은 - 로 나눈다). 한글 소리는 규칙으로 뽑는다
 * (일본어 src/kanaread.js, 중국어 아래 pyHangul = 외래어 표기법 중국어 표) */
import '../src/kanakey.js';
import '../src/numbers.js';
import '../src/kanaread.js';

/* ---------- 병음 → 한글 ---------- */
const FIN = { a: 'ㅏ', o: 'ㅗ', e: 'ㅓ', i: 'ㅣ', u: 'ㅜ', v: 'ㅟ', ai: 'ㅏ 이', ei: 'ㅔ 이', ao: 'ㅏ 오', ou: 'ㅓ 우', an: 'ㅏㄴ', en: 'ㅓㄴ', ang: 'ㅏㅇ', eng: 'ㅓㅇ', er: 'ㅓㄹ', ia: 'ㅑ', ie: 'ㅖ', iao: 'ㅑ 오', iu: 'ㅠ', ian: 'ㅖㄴ', in: 'ㅣㄴ', iang: 'ㅑㅇ', ing: 'ㅣㅇ', ua: 'ㅘ', uo: 'ㅝ', uai: 'ㅘ 이', ui: 'ㅜ 이', uan: 'ㅘㄴ', un: 'ㅜㄴ', uang: 'ㅘㅇ', ong: 'ㅜㅇ', ve: 'ㅞ', van: 'ㅟ 안', vn: 'ㅟㄴ', iong: 'ㅠㅇ', ei2: 'ㅞ 이', en2: 'ㅝㄴ', eng2: 'ㅝㅇ' };
const INI = { zh: 'ㅈ', ch: 'ㅊ', sh: 'ㅅ', b: 'ㅂ', p: 'ㅍ', m: 'ㅁ', f: 'ㅍ', d: 'ㄷ', t: 'ㅌ', n: 'ㄴ', l: 'ㄹ', g: 'ㄱ', k: 'ㅋ', h: 'ㅎ', j: 'ㅈ', q: 'ㅊ', x: 'ㅅ', r: 'ㄹ', z: 'ㅉ', c: 'ㅊ', s: 'ㅆ', '': 'ㅇ' };
const CHO = [...'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'], JUNG = [...'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'], JONG = { '': 0, 'ㄴ': 4, 'ㄹ': 8, 'ㅇ': 21 };
export const plain = (s) => s.normalize('NFD').replace(/u\u0308/g, 'v').replace(/[\u0300-\u036f]/g, '').toLowerCase();
export function pyHangul(syl) {
  let s = plain(syl), i = '', f;
  const Y = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iu', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wei: 'ei2', wan: 'uan', wen: 'en2', wang: 'uang', weng: 'eng2', yu: 'v', yue: 've', yuan: 'van', yun: 'vn', yong: 'iong' };
  if (Y[s]) f = Y[s];
  else { i = (/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs])/.exec(s) || [''])[0]; f = s.slice(i.length); if (/^[jqx]$/.test(i) && f[0] === 'u') f = 'v' + f.slice(1); }
  if (/^(zh|ch|sh|r|z|c|s)$/.test(i) && f === 'i') return { zh: '즈', ch: '츠', sh: '스', r: '르', z: '쯔', c: '츠', s: '쓰' }[i];
  const p = FIN[f]; if (!p || INI[i] === undefined) throw new Error('병음 모름: ' + syl);
  const [head, tail = ''] = p.split(' '); let v = head[0]; const c = INI[i];
  if ('ㅈㅉㅊ'.includes(c)) v = { 'ㅑ': 'ㅏ', 'ㅖ': 'ㅔ', 'ㅛ': 'ㅗ', 'ㅠ': 'ㅜ' }[v] || v;
  return String.fromCharCode(0xac00 + (CHO.indexOf(c) * 21 + JUNG.indexOf(v)) * 28 + JONG[head[1] || '']) + tail;
}
export const pyRead = (s) => s.split(' ').map((w) => w.split('-').map((x, i) => (i && /^[aoe]/.test(plain(x)) ? "'" : '') + x).join('')).join(' ');
export const pySay = (s) => s.split(' ').map((w) => w.split('-').map(pyHangul).join('')).join(' ');

/* 가나 → 흔히 적는 한글: えい는 '에이', おお는 '오오', 끝의 ん 은 ㄴ(~さん 만 '상') */
export function jaSay(kana, { n = true, long = false } = {}) {   /* long: 긴 소리를 - 로 남긴다 */
  let h = globalThis.KanaRead.read(kana, {}).ear;
  if (/[えけせてねへめれげぜでべぺ]い/.test(kana)) h = h.replace(/([가-힣])-/g, (m, c) => (JUNG[Math.floor((c.charCodeAt(0) - 0xac00) % 588 / 28)] === 'ㅔ' ? c + '이' : m));
  if (/おお/.test(kana)) h = h.replace('오-', '오오');
  if (!long) h = h.replace(/-/g, '');
  if (n) h = h.replace(/[가-힣](?=$| |[아-잏하-힣])/g, (c) => { const k = c.charCodeAt(0) - 0xac00; return k % 28 === 21 && !(c === '상' && /さん/.test(kana)) ? String.fromCharCode(0xac00 + k - 21 + 4) : c; });
  return h;
}

/* ---------- 낱말 ---------- */
const JA = [
  ['요일과 때', 'time', '월요일=月曜日=げつようび,화요일=火曜日=かようび,수요일=水曜日=すいようび,목요일=木曜日=もくようび,금요일=金曜日=きんようび,토요일=土曜日=どようび,일요일=日曜日=にちようび,오늘=今日=きょう,내일=明日=あした,어제=昨日=きのう,모레=あさって=,아침=朝=あさ,낮=昼=ひる,밤=夜=よる,지금=今=いま,주말=週末=しゅうまつ,이번 주=今週=こんしゅう,다음 주=来週=らいしゅう,올해=今年=ことし,내년=来年=らいねん'],
  ['가족과 사람', 'family', '가족=家族=かぞく,아버지(남에게 말할 때)=父=ちち,어머니(남에게 말할 때)=母=はは,아버지(부를 때)=お父さん=おとうさん,어머니(부를 때)=お母さん=おかあさん,할아버지=おじいさん=,할머니=おばあさん=,형·오빠=お兄さん=おにいさん,누나·언니=お姉さん=おねえさん,남동생=弟=おとうと,여동생=妹=いもうと,아이=子ども=こども,남자=男の人=おとこのひと,여자=女の人=おんなのひと,친구=友達=ともだち,남자친구=彼氏=かれし,여자친구=彼女=かのじょ'],
  ['색깔', 'color', '빨강=赤=あか,파랑=青=あお,노랑=黄色=きいろ,초록=緑=みどり,하양=白=しろ,검정=黒=くろ,분홍=ピンク=,보라=紫=むらさき,주황=オレンジ=,갈색=茶色=ちゃいろ,회색=灰色=はいいろ,금색=金色=きんいろ'],
  ['음식', 'food', '밥=ご飯=ごはん,빵=パン=,고기=肉=にく,생선=魚=さかな,달걀=卵=たまご,채소=野菜=やさい,과일=果物=くだもの,국·된장국=みそ汁=みそしる,라면=ラーメン=,초밥=お寿司=おすし,물=水=みず,차=お茶=おちゃ,커피=コーヒー=,맥주=ビール=,술=お酒=おさけ,우유=牛乳=ぎゅうにゅう,사과=りんご=,귤=みかん=,딸기=いちご=,복숭아=桃=もも,소금=塩=しお,설탕=砂糖=さとう'],
  ['동물', 'animal', '개=犬=いぬ,고양이=猫=ねこ,새=鳥=とり,말=馬=うま,소=牛=うし,돼지=豚=ぶた,토끼=うさぎ=,양=羊=ひつじ,곰=熊=くま,호랑이=虎=とら,원숭이=猿=さる,뱀=蛇=へび,나비=蝶=ちょう'],
  ['몸', 'body', '머리=頭=あたま,얼굴=顔=かお,눈=目=め,코=鼻=はな,입=口=くち,귀=耳=みみ,이=歯=は,목=首=くび,손=手=て,발=足=あし,배=お腹=おなか,허리=腰=こし,등=背中=せなか,머리카락=髪=かみ'],
  ['날씨와 계절', 'weather', '날씨=天気=てんき,맑음=晴れ=はれ,흐림=曇り=くもり,비=雨=あめ,눈=雪=ゆき,바람=風=かぜ,우산=傘=かさ,봄=春=はる,여름=夏=なつ,가을=秋=あき,겨울=冬=ふゆ,하늘=空=そら,해=太陽=たいよう,달=月=つき,별=星=ほし,바다=海=うみ,산=山=やま,꽃=花=はな'],
  ['장소', 'place', '집=家=いえ,학교=学校=がっこう,회사=会社=かいしゃ,병원=病院=びょういん,약국=薬局=やっきょく,은행=銀行=ぎんこう,편의점=コンビニ=,슈퍼마켓=スーパー=,식당=食堂=しょくどう,도서관=図書館=としょかん,우체국=郵便局=ゆうびんきょく,공원=公園=こうえん,화장실=トイレ=,역=駅=えき,공항=空港=くうこう,호텔=ホテル=,파출소=交番=こうばん'],
  ['교통과 방향', 'move', '전철=電車=でんしゃ,지하철=地下鉄=ちかてつ,버스=バス=,택시=タクシー=,자동차=車=くるま,자전거=自転車=じてんしゃ,비행기=飛行機=ひこうき,배=船=ふね,표=切符=きっぷ,입구=入口=いりぐち,출구=出口=でぐち,오른쪽=右=みぎ,왼쪽=左=ひだり,위=上=うえ,아래=下=した,앞=前=まえ,뒤=後ろ=うしろ,옆=隣=となり'],
  ['물건', 'thing', '책=本=ほん,연필=鉛筆=えんぴつ,가방=かばん=,지갑=財布=さいふ,열쇠=鍵=かぎ,시계=時計=とけい,안경=眼鏡=めがね,휴대폰=携帯=けいたい,컴퓨터=パソコン=,텔레비전=テレビ=,사진=写真=しゃしん,돈=お金=おかね,옷=服=ふく,신발=靴=くつ,모자=帽子=ぼうし,책상=机=つくえ,의자=椅子=いす,문=ドア=,창문=窓=まど,방=部屋=へや'],
  ['자주 쓰는 동사', 'verb', '가다=行く=いく,오다=来る=くる,돌아가다=帰る=かえる,먹다=食べる=たべる,마시다=飲む=のむ,보다=見る=みる,듣다=聞く=きく,말하다=話す=はなす,읽다=読む=よむ,쓰다=書く=かく,사다=買う=かう,하다=する=,만나다=会う=あう,기다리다=待つ=まつ,자다=寝る=ねる,일어나다=起きる=おきる,타다=乗る=のる,내리다=降りる=おりる,놀다=遊ぶ=あそぶ,일하다=働く=はたらく,배우다=習う=ならう,알다=分かる=わかる'],
  ['자주 쓰는 형용사', 'adj', '크다=大きい=おおきい,작다=小さい=ちいさい,많다=多い=おおい,적다=少ない=すくない,비싸다·높다=高い=たかい,싸다=安い=やすい,좋다=いい=,나쁘다=悪い=わるい,새롭다=新しい=あたらしい,오래되다=古い=ふるい,덥다=暑い=あつい,춥다=寒い=さむい,뜨겁다=熱い=あつい,차갑다=冷たい=つめたい,맛있다=おいしい=,맵다=辛い=からい,달다=甘い=あまい,즐겁다=楽しい=たのしい,바쁘다=忙しい=いそがしい,어렵다=難しい=むずかしい,쉽다=簡単だ=かんたんだ,조용하다=静かだ=しずかだ,좋아하다=好きだ=すきだ,싫어하다=嫌いだ=きらいだ'],
  ['묻는 말', 'ask', '무엇=何=なに,누구=誰=だれ,언제=いつ=,어디=どこ=,왜=なぜ=,어떻게=どう=,얼마=いくら=,몇 개=いくつ=,어느 것=どれ=,이것=これ=,그것=それ=,저것=あれ=,여기=ここ=,거기=そこ=,저기=あそこ='],
];
const ZH = [
  ['요일과 때', 'time', '월요일=星期一=xīng-qī-yī,화요일=星期二=xīng-qī-èr,수요일=星期三=xīng-qī-sān,목요일=星期四=xīng-qī-sì,금요일=星期五=xīng-qī-wǔ,토요일=星期六=xīng-qī-liù,일요일=星期天=xīng-qī-tiān,오늘=今天=jīn-tiān,내일=明天=míng-tiān,어제=昨天=zuó-tiān,모레=后天=hòu-tiān,아침=早上=zǎo-shang,점심=中午=zhōng-wǔ,저녁=晚上=wǎn-shang,지금=现在=xiàn-zài,주말=周末=zhōu-mò,올해=今年=jīn-nián,내년=明年=míng-nián,시간=时间=shí-jiān'],
  ['가족과 사람', 'family', '가족=家人=jiā-rén,아빠=爸爸=bà-ba,엄마=妈妈=mā-ma,할아버지=爷爷=yé-ye,할머니=奶奶=nǎi-nai,형·오빠=哥哥=gē-ge,누나·언니=姐姐=jiě-jie,남동생=弟弟=dì-di,여동생=妹妹=mèi-mei,아들=儿子=ér-zi,딸=女儿=nǚ-ér,남편=老公=lǎo-gōng,아내=老婆=lǎo-pó,아이=孩子=hái-zi,친구=朋友=péng-you,남자친구=男朋友=nán péng-you,여자친구=女朋友=nǚ péng-you,선생님=老师=lǎo-shī,학생=学生=xué-sheng'],
  ['색깔', 'color', '빨강=红色=hóng-sè,파랑=蓝色=lán-sè,노랑=黄色=huáng-sè,초록=绿色=lǜ-sè,하양=白色=bái-sè,검정=黑色=hēi-sè,분홍=粉色=fěn-sè,보라=紫色=zǐ-sè,주황=橙色=chéng-sè,갈색=棕色=zōng-sè,회색=灰色=huī-sè,금색=金色=jīn-sè'],
  ['음식', 'food', '밥=米饭=mǐ-fàn,빵=面包=miàn-bāo,국수=面条=miàn-tiáo,만두(교자)=饺子=jiǎo-zi,고기=肉=ròu,소고기=牛肉=niú-ròu,돼지고기=猪肉=zhū-ròu,닭고기=鸡肉=jī-ròu,생선=鱼=yú,달걀=鸡蛋=jī-dàn,채소=蔬菜=shū-cài,과일=水果=shuǐ-guǒ,물=水=shuǐ,차=茶=chá,커피=咖啡=kā-fēi,맥주=啤酒=pí-jiǔ,우유=牛奶=niú-nǎi,사과=苹果=píng-guǒ,바나나=香蕉=xiāng-jiāo,수박=西瓜=xī-guā,소금=盐=yán,설탕=糖=táng'],
  ['동물', 'animal', '개=狗=gǒu,고양이=猫=māo,새=鸟=niǎo,말=马=mǎ,소=牛=niú,돼지=猪=zhū,토끼=兔子=tù-zi,양=羊=yáng,판다=熊猫=xióng-māo,호랑이=老虎=lǎo-hǔ,원숭이=猴子=hóu-zi,뱀=蛇=shé,용=龙=lóng,닭=鸡=jī'],
  ['몸', 'body', '머리=头=tóu,얼굴=脸=liǎn,눈=眼睛=yǎn-jing,코=鼻子=bí-zi,입=嘴=zuǐ,귀=耳朵=ěr-duo,이=牙=yá,목=脖子=bó-zi,손=手=shǒu,발=脚=jiǎo,다리=腿=tuǐ,배=肚子=dù-zi,허리=腰=yāo,머리카락=头发=tóu-fa'],
  ['날씨와 계절', 'weather', '날씨=天气=tiān-qì,맑은 날=晴天=qíng-tiān,흐린 날=阴天=yīn-tiān,비가 오다=下雨=xià-yǔ,눈이 오다=下雪=xià-xuě,바람=风=fēng,우산=雨伞=yǔ-sǎn,봄=春天=chūn-tiān,여름=夏天=xià-tiān,가을=秋天=qiū-tiān,겨울=冬天=dōng-tiān,해=太阳=tài-yáng,달=月亮=yuè-liang,별=星星=xīng-xing,바다=大海=dà-hǎi,산=山=shān,꽃=花=huā'],
  ['장소', 'place', '집=家=jiā,학교=学校=xué-xiào,회사=公司=gōng-sī,병원=医院=yī-yuàn,약국=药店=yào-diàn,은행=银行=yín-háng,편의점=便利店=biàn-lì-diàn,슈퍼마켓=超市=chāo-shì,식당=餐厅=cān-tīng,가게=商店=shāng-diàn,도서관=图书馆=tú-shū-guǎn,우체국=邮局=yóu-jú,공원=公园=gōng-yuán,화장실=洗手间=xǐ-shǒu-jiān,기차역=火车站=huǒ-chē-zhàn,공항=机场=jī-chǎng,호텔=酒店=jiǔ-diàn'],
  ['교통과 방향', 'move', '지하철=地铁=dì-tiě,버스=公交车=gōng-jiāo-chē,택시=出租车=chū-zū-chē,자동차=汽车=qì-chē,자전거=自行车=zì-xíng-chē,비행기=飞机=fēi-jī,배=船=chuán,고속철=高铁=gāo-tiě,표=票=piào,입구=入口=rù-kǒu,출구=出口=chū-kǒu,오른쪽=右边=yòu-bian,왼쪽=左边=zuǒ-bian,위=上面=shàng-miàn,아래=下面=xià-miàn,앞=前面=qián-miàn,뒤=后面=hòu-miàn,옆=旁边=páng-biān'],
  ['물건', 'thing', '책=书=shū,연필=铅笔=qiān-bǐ,가방=包=bāo,지갑=钱包=qián-bāo,열쇠=钥匙=yào-shi,손목시계=手表=shǒu-biǎo,안경=眼镜=yǎn-jìng,휴대폰=手机=shǒu-jī,컴퓨터=电脑=diàn-nǎo,텔레비전=电视=diàn-shì,사진=照片=zhào-piàn,돈=钱=qián,옷=衣服=yī-fu,바지=裤子=kù-zi,신발=鞋子=xié-zi,모자=帽子=mào-zi,책상=桌子=zhuō-zi,의자=椅子=yǐ-zi,문=门=mén,방=房间=fáng-jiān'],
  ['자주 쓰는 동사', 'verb', '가다=去=qù,오다=来=lái,돌아가다=回=huí,먹다=吃=chī,마시다=喝=hē,보다=看=kàn,듣다=听=tīng,말하다=说=shuō,읽다=读=dú,쓰다=写=xiě,사다=买=mǎi,팔다=卖=mài,하다=做=zuò,자다=睡觉=shuì-jiào,일어나다=起床=qǐ-chuáng,일하다=工作=gōng-zuò,공부하다=学习=xué-xí,앉다·타다=坐=zuò,기다리다=等=děng,좋아하다=喜欢=xǐ-huan,알다=知道=zhī-dào,원하다=要=yào'],
  ['자주 쓰는 형용사', 'adj', '크다=大=dà,작다=小=xiǎo,많다=多=duō,적다=少=shǎo,비싸다=贵=guì,싸다=便宜=pián-yi,좋다=好=hǎo,나쁘다=坏=huài,새롭다=新=xīn,오래되다=旧=jiù,덥다=热=rè,춥다=冷=lěng,길다=长=cháng,짧다=短=duǎn,빠르다=快=kuài,느리다=慢=màn,맛있다=好吃=hǎo-chī,맵다=辣=là,달다=甜=tián,예쁘다=漂亮=piào-liang,기쁘다=高兴=gāo-xìng,바쁘다=忙=máng,피곤하다=累=lèi,어렵다=难=nán'],
  ['묻는 말', 'ask', '무엇=什么=shén-me,누구=谁=shéi,언제=什么时候=shén-me shí-hou,어디=哪里=nǎ-lǐ,왜=为什么=wèi shén-me,어떻게=怎么=zěn-me,얼마나=多少=duō-shao,몇=几=jǐ,이것=这个=zhè-ge,저것=那个=nà-ge,여기=这里=zhè-lǐ,저기=那里=nà-lǐ,나=我=wǒ,너=你=nǐ,그=他=tā,그녀=她=tā,우리=我们=wǒ-men'],
];
export const wordData = {
  ja: JA.map(([name, id, t]) => ({ name, id, list: t.split(',').map((x) => { const [ko, w, kana] = x.split('='); return { ko, w, read: kana && kana !== w ? kana : '', han: jaSay(kana || w) }; }) })),
  zh: ZH.map(([name, id, t]) => ({ name, id, list: t.split(',').map((x) => { const [ko, w, py] = x.split('='); return { ko, w, read: pyRead(py), han: pySay(py), py }; }) })),
};
const PAGE = {
  ja: { path: '/japanese-words/', name: '일본어', h: 'ja', sp: 'ja-JP', topics: '요일·색깔·가족·음식·동물',
    faq: [['처음에 단어를 몇 개쯤 외우면 되나요?', '하루 10개씩 한 주제를 끝내고 다음으로 넘어가세요. 요일과 때, 묻는 말, 자주 쓰는 동사부터 보면 문장을 만들기 쉽습니다.'], ['父와 お父さん은 어떻게 다른가요?', '남에게 내 아버지를 말할 때는 父(치치), 아버지를 직접 부르거나 남의 아버지를 말할 때는 お父さん(오토상)을 씁니다. 어머니도 母와 お母さん으로 같습니다.'], ['한자를 꼭 외워야 하나요?', '처음에는 가나 읽기와 뜻만 외워도 됩니다. 한자는 자주 보는 것부터 눈에 익히세요.']],
    more: [['/japanese-phrases/', '일본어 기본 회화'], ['/japanese-verbs/', '일본어 동사 활용표'], ['/numbers/', '일본어 숫자 읽기'], ['/kana/', '히라가나·가타카나 표'], ['/vocabulary/japanese/', '수업에 나온 일본어 단어장'], ['/chinese-words/', '중국어 기초 단어']] },
  zh: { path: '/chinese-words/', name: '중국어', h: 'zh-CN', sp: 'zh-CN', topics: '요일·색깔·가족·음식·동물',
    faq: [['처음에 단어를 몇 개쯤 외우면 되나요?', '하루 10개씩 한 주제를 끝내고 다음으로 넘어가세요. 글자보다 병음과 성조를 먼저 소리 내어 읽는 편이 빨리 남습니다.'], ['월요일은 星期一와 周一 중 무엇을 쓰나요?', '둘 다 씁니다. 星期一는 교과서에서 먼저 배우는 말이고 周一는 짧아서 말할 때와 일정표에서 자주 씁니다.'], ['끝 글자에 성조가 없는 것은 왜 그런가요?', '妈妈(māma)의 둘째 글자처럼 가볍고 짧게 읽는 소리입니다. 경성이라고 합니다.']],
    more: [['/chinese-phrases/', '중국어 기본 회화'], ['/pinyin/', '병음·성조표'], ['/numbers/', '중국어 숫자 읽기'], ['/chinese-name/', '내 이름 중국어로'], ['/vocabulary/chinese/', '수업에 나온 중국어 단어장'], ['/japanese-words/', '일본어 기초 단어']] },
};
export function wordsPage(lang, { url, abs, esc, publisher }) {
  const P = PAGE[lang], G = wordData[lang], n = G.reduce((a, g) => a + g.list.length, 0);
  const li = (x) => `<li data-q="${esc(`${x.ko} ${x.w} ${x.read} ${x.han}`.replace(/\s/g, '').toLowerCase())}"><p class="w" lang="${P.h}">${esc(x.w)}</p><p class="rd">${x.read ? `<span lang="${lang === 'zh' ? 'zh-Latn' : 'ja'}">${esc(x.read)}</span>` : ''}<b>${esc(x.han)}</b></p><p class="ko">${esc(x.ko)}</p><button type="button" class="play tts" data-say="${esc(x.w)}" data-lang="${P.sp}" aria-label="${esc(x.ko)} 듣기"></button></li>`;
  const title = `${P.name} 기초 단어 ${n}개 — ${P.topics} 주제별, 발음 듣기`, description = `${P.name} 기초 단어 ${n}개를 요일, 색깔, 가족, 음식, 동물, 몸, 날씨 같은 주제로 나눠 ${lang === 'zh' ? '병음' : '읽는 법'}과 한글 발음까지 적었어요. 눌러서 듣고, 뜻을 가리고 외워 보세요.`;
  const body = `<article class="phrs wds"><p class="crumb"><a href="${url('/')}">홈</a><span>›</span><a href="${url('/tools/')}">도구</a><span>›</span>${P.name} 기초 단어</p><h1 class="title">${P.name} 기초 단어 ${n}개</h1>
<p class="lead">주제를 고르고, 눌러서 들어 보세요.</p>
<label class="ph-find js-only" hidden><span class="visually-hidden">단어 찾기</span><input type="search" id="ph-q" placeholder="예: 고양이, 월요일, 빨강" autocomplete="off"></label>
<nav class="ph-nav" aria-label="주제">${G.map((g) => `<a href="#${g.id}">${g.name}</a>`).join('')}</nav>
<p class="wd-hide js-only" hidden><button type="button" class="btn ghost sm" data-hide="ko" aria-pressed="false">뜻 가리기</button><button type="button" class="btn ghost sm" data-hide="rd" aria-pressed="false">읽기 가리기</button></p>
<p class="tts-note" hidden></p><p class="note" id="ph-none" hidden>찾는 단어가 없어요. 짧게 줄여서 찾아보세요.</p>
${G.map((g) => `<section id="${g.id}"><h2>${g.name}<small>${g.list.length}개</small></h2><ul class="wd">${g.list.map(li).join('')}</ul></section>`).join('\n')}
<h2 id="faq">자주 묻는 것</h2><dl class="faq">${P.faq.map(([q, a]) => `<dt>${esc(q)}</dt><dd>${esc(a)}</dd>`).join('')}</dl>
<h2>이어서 보기</h2><ul class="chart-links">${P.more.map(([p, t]) => `<li><a href="${url(p)}">${t}</a></li>`).join('')}</ul></article>`;
  return { path: P.path, title, description, body, nav: '/tools/', jsonld: [{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, description, url: abs(P.path), inLanguage: 'ko', publisher }, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: P.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] };
}
