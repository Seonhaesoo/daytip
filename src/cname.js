/* 한글 이름 → 중국어 이름 (2026-12-26). 브라우저와 시험(node tools/cname-test.mjs)이 같이 쓴다.
 * 성(S)·이름 글자(N): 소리: 한자[간체]뜻 병음. 병음 순서와 간체는 시험에서 ICU·윈도우 변환표와 대조한다 */
(function (g) {
  var S = '김:金쇠 jīn|이:李오얏 lǐ|박:朴성씨 piáo|최:崔높을 cuī|정:鄭[郑]나라 zhèng,丁고무래 dīng,程법 chéng|강:姜성씨 jiāng,康편안 kāng|조:趙[赵]나라 zhào,曺[曹]성씨 cáo|윤:尹다스릴 yǐn|장:張[张]베풀 zhāng,蔣[蒋]성씨 jiǎng|임:林수풀 lín,任맡길 rén|한:韓[韩]나라 hán|오:吳[吴]나라 wú|서:徐천천할 xú|신:申펼 shēn,辛매울 xīn,愼[慎]삼갈 shèn|권:權[权]권세 quán|황:黃[黄]누를 huáng|안:安편안 ān|송:宋나라 sòng|전:全온전 quán,田밭 tián,錢[钱]돈 qián|홍:洪넓을 hóng|유:柳버들 liǔ,劉[刘]성씨 liú,兪[俞]성씨 yú|류:柳버들 liǔ,劉[刘]성씨 liú|고:高높을 gāo|문:文글월 wén|양:梁들보 liáng,楊[杨]버들 yáng|손:孫[孙]손자 sūn|배:裵[裴]성씨 péi|백:白흰 bái|허:許[许]허락 xǔ|남:南남녘 nán|심:沈성씨 shěn|노:盧[卢]성씨 lú,魯[鲁]나라 lǔ|하:河물 hé|곽:郭둘레 guō|성:成이룰 chéng|차:車[车]수레 chē|주:朱붉을 zhū,周두루 zhōu|우:禹임금 yǔ|구:具갖출 jù|민:閔[闵]성씨 mǐn|나:羅[罗]벌일 luó|진:陳[陈]늘어놓을 chén,秦나라 qín|지:池못 chí|엄:嚴[严]엄할 yán|채:蔡성씨 cài|원:元으뜸 yuán|천:千일천 qiān|방:方모 fāng,房방 fáng|공:孔구멍 kǒng|현:玄검을 xuán|함:咸다 xián|변:邊[边]가 biān,卞성씨 biàn|염:廉청렴할 lián|여:呂[吕]성씨 lǚ|추:秋가을 qiū|도:都도읍 dū|소:蘇[苏]깨어날 sū|석:石돌 shí|선:宣베풀 xuān|설:薛성씨 xuē|마:馬[马]말 mǎ|길:吉길할 jí|연:延늘일 yán|위:魏나라 wèi|표:表겉 biǎo|명:明밝을 míng|기:奇기이할 qí|반:潘성씨 pān|왕:王임금 wáng|금:琴거문고 qín|옥:玉구슬 yù|육:陸[陆]뭍 lù|인:印도장 yìn|맹:孟맏 mèng|은:殷성할 yīn|탁:卓높을 zhuó|국:鞠성씨 jū|남궁:南宮[南宫]성씨 nángōng|황보:皇甫성씨 huángfǔ|제갈:諸葛[诸葛]성씨 zhūgě|선우:鮮于[鲜于]성씨 xiānyú|사공:司空성씨 sīkōng|독고:獨孤[独孤]성씨 dúgū|서문:西門[西门]성씨 xīmén';
  var N = '가:佳아름다울 jiā,嘉아름다울 jiā,家집 jiā|강:康편안 kāng,江강 jiāng,剛[刚]굳셀 gāng|건:建세울 jiàn,健굳셀 jiàn,乾하늘 qián|겸:謙[谦]겸손할 qiān|경:京서울 jīng,慶[庆]경사 qìng,敬공경 jìng,景볕 jǐng,瓊[琼]구슬 qióng|계:桂계수나무 guì|관:寬[宽]너그러울 kuān|광:光빛 guāng,廣[广]넓을 guǎng|교:敎[教]가르칠 jiào|구:求구할 qiú,九아홉 jiǔ|국:國[国]나라 guó|권:權[权]권세 quán|규:圭홀 guī,奎별 kuí|균:均고를 jūn,鈞[钧]서른 근 jūn|근:根뿌리 gēn,槿무궁화 jǐn|기:基터 jī,起일어날 qǐ,琪옥 qí,奇기이할 qí|나:娜아름다울 nà,羅[罗]비단 luó|남:南남녘 nán,男사내 nán|다:多많을 duō,茶차 chá|단:丹붉을 dān,端바를 duān|담:潭못 tán|대:大큰 dà|덕:德덕 dé|도:道길 dào,度법도 dù,島[岛]섬 dǎo|동:東[东]동녘 dōng,棟[栋]마룻대 dòng,桐오동 tóng|라:羅[罗]비단 luó|란:蘭[兰]난초 lán|람:藍[蓝]쪽 lán|랑:郞[郎]사내 láng,朗밝을 lǎng|래:來[来]올 lái|려:麗[丽]고울 lì|련:蓮[莲]연꽃 lián|령:玲옥소리 líng|로:路길 lù|리:利이로울 lì,梨배 lí,理다스릴 lǐ,莉말리 lì|린:璘옥빛 lín,麟기린 lín|림:林수풀 lín|만:萬[万]일만 wàn|명:明밝을 míng|모:模본뜰 mó|무:武굳셀 wǔ,茂무성할 mào|문:文글월 wén|미:美아름다울 měi,薇장미 wēi|민:民백성 mín,敏민첩할 mǐn,旻하늘 mín,珉옥돌 mín|범:範[范]법 fàn,凡무릇 fán|병:炳밝을 bǐng,秉잡을 bǐng|보:寶[宝]보배 bǎo,甫클 fǔ|복:福복 fú|봉:鳳[凤]봉새 fèng,峰봉우리 fēng|빈:彬빛날 bīn,斌빛날 bīn,賓[宾]손님 bīn|빛나:|사:思생각 sī|상:相서로 xiāng,尙[尚]오히려 shàng,祥상서로울 xiáng|서:瑞상서로울 ruì,書[书]글 shū,序차례 xù,曙새벽 shǔ|석:錫[锡]주석 xī,碩[硕]클 shuò,奭클 shì|선:善착할 shàn,宣베풀 xuān,仙신선 xiān|설:雪눈 xuě|섭:燮불꽃 xiè|성:成이룰 chéng,星별 xīng,聖[圣]성인 shèng,誠[诚]정성 chéng|세:世인간 shì,洗씻을 xǐ|소:素흴 sù,昭밝을 zhāo,笑웃음 xiào|솔:率거느릴 shuài|송:松소나무 sōng|수:秀빼어날 xiù,洙물가 zhū,壽[寿]목숨 shòu,守지킬 shǒu,水물 shuǐ|숙:淑맑을 shū|순:順[顺]순할 shùn,淳순박할 chún|승:勝[胜]이길 shèng,承이을 chéng,昇오를 shēng|시:時[时]때 shí,詩[诗]시 shī,始비로소 shǐ|식:植심을 zhí|신:信믿을 xìn,新새 xīn|아:雅맑을 yǎ,娥예쁠 é,兒[儿]아이 ér|안:安편안 ān|애:愛[爱]사랑 ài|양:陽[阳]볕 yáng|연:姸[妍]고울 yán,娟예쁠 juān,蓮[莲]연꽃 lián,淵[渊]못 yuān|열:烈매울 liè,悅[悦]기쁠 yuè|영:英꽃부리 yīng,永길 yǒng,榮[荣]영화 róng,映비칠 yìng|예:藝[艺]재주 yì,禮[礼]예도 lǐ,睿슬기 ruì,叡[睿]밝을 ruì|오:吾나 wú|옥:玉구슬 yù|완:完완전할 wán|왕:旺왕성할 wàng|용:龍[龙]용 lóng,勇날랠 yǒng,容얼굴 róng|우:宇집 yǔ,佑도울 yòu,雨비 yǔ,祐복 yòu|욱:旭아침해 xù,昱빛날 yù|운:雲[云]구름 yún,運[运]옮길 yùn|웅:雄수컷 xióng|원:源근원 yuán,元으뜸 yuán,媛예쁠 yuàn,遠[远]멀 yuǎn|월:月달 yuè|유:裕넉넉할 yù,有있을 yǒu,柔부드러울 róu,由말미암을 yóu|윤:潤[润]윤택할 rùn,允맏 yǔn|율:律법칙 lǜ,栗밤 lì|은:恩은혜 ēn,銀[银]은 yín,垠지경 yín|을:乙새 yǐ|의:義[义]옳을 yì,宜마땅할 yí|이:利이로울 lì,怡기쁠 yí,伊저 yī|익:翼날개 yì,益더할 yì|인:仁어질 rén,寅범 yín,人사람 rén|일:一한 yī,日날 rì|임:林수풀 lín|자:子아들 zǐ,慈사랑 cí|재:宰재상 zǎi,在있을 zài,才재주 cái,載[载]실을 zài|정:廷조정 tíng,貞[贞]곧을 zhēn,正바를 zhèng,靜[静]고요할 jìng,婷예쁠 tíng|제:濟[济]건널 jì,帝임금 dì|조:祚복 zuò|종:鍾[钟]쇠북 zhōng,宗마루 zōng|주:珠구슬 zhū,周두루 zhōu,柱기둥 zhù,宙집 zhòu|준:俊준걸 jùn,準[准]준할 zhǔn,峻높을 jùn,浚깊을 jùn|중:中가운데 zhōng,重무거울 zhòng|지:智지혜 zhì,志뜻 zhì,知알 zhī,芝지초 zhī,枝가지 zhī|진:眞[真]참 zhēn,珍보배 zhēn,鎭[镇]진압할 zhèn,辰별 chén,振떨칠 zhèn|찬:燦[灿]빛날 càn,贊[赞]도울 zàn|창:昌창성할 chāng|채:彩채색 cǎi,采캘 cǎi|철:哲밝을 zhé,喆밝을 zhé,鐵[铁]쇠 tiě|청:淸[清]맑을 qīng|초:草풀 cǎo|춘:春봄 chūn|충:忠충성 zhōng|태:泰클 tài,太클 tài|택:澤[泽]못 zé|하:夏여름 xià,河물 hé,荷연꽃 hé,霞노을 xiá|한:漢[汉]한수 hàn,翰편지 hàn|해:海바다 hǎi|향:香향기 xiāng|혁:赫빛날 hè,革가죽 gé|현:賢[贤]어질 xián,賢:|형:亨형통할 hēng,炯빛날 jiǒng|혜:惠은혜 huì,慧슬기 huì|호:浩넓을 hào,鎬[镐]호경 hào,虎범 hǔ,昊하늘 hào|홍:弘클 hóng,紅[红]붉을 hóng|화:花꽃 huā,和화할 hé,華[华]빛날 huá|환:煥[焕]빛날 huàn,桓굳셀 huán|효:孝효도 xiào,曉[晓]새벽 xiǎo|후:厚두터울 hòu|훈:勳[勋]공 xūn,薰향초 xūn,訓[训]가르칠 xùn|휘:輝[辉]빛날 huī,徽아름다울 huī|희:喜기쁠 xǐ,熙빛날 xī,姬[姬]계집 jī,希바랄 xī'
    .replace('|빛나:|', '|').replace(',賢:|', ',玄검을 xuán,鉉[铉]솥귀 xuàn,炫밝을 xuàn|').replace('姬[姬]계집', '姬여자 이름');
  function parse(t) { var o = {}; t.split('|').forEach(function (r) { var i = r.indexOf(':'); o[r.slice(0, i)] = r.slice(i + 1).split(',').map(function (x) { var m = x.match(/^([^가-힣\[ ]+)(?:\[([^\]]+)\])?([가-힣 ]+) (\S+)$/); return { h: m[1], s: m[2] || m[1], m: m[3], p: m[4] }; }); }); return o; }
  S = parse(S); N = parse(N);
  /* 병음 → 한글 (외래어 표기법 중국어 표) */
  var I = { b: 'ㅂ', p: 'ㅍ', m: 'ㅁ', f: 'ㅍ', d: 'ㄷ', t: 'ㅌ', n: 'ㄴ', l: 'ㄹ', g: 'ㄱ', k: 'ㅋ', h: 'ㅎ', j: 'ㅈ', q: 'ㅊ', x: 'ㅅ', zh: 'ㅈ', ch: 'ㅊ', sh: 'ㅅ', r: 'ㄹ', z: 'ㅉ', c: 'ㅊ', s: 'ㅆ', '': 'ㅇ' };
  var F = { a: '아', o: '오', e: '어', i: '이', u: '우', v: '위', ai: '아이', ei: '에이', ao: '아오', ou: '어우', an: '안', en: '언', ang: '앙', eng: '엉', er: '얼', ia: '야', ie: '예', iao: '야오', iu: '유', ian: '옌', 'in': '인', iang: '양', ing: '잉', ua: '와', uo: '워', uai: '와이', ui: '우이', uan: '완', un: '운', uang: '왕', ong: '웅', ve: '웨', van: '위안', vn: '윈', iong: '융' };
  var Z = { yi: 'i', ya: 'ia', ye: 'ie', yao: 'iao', you: 'iu', yan: 'ian', yin: 'in', yang: 'iang', ying: 'ing', wu: 'u', wa: 'ua', wo: 'uo', wai: 'uai', wan: 'uan', wang: 'uang', yu: 'v', yue: 've', yuan: 'van', yun: 'vn', yong: 'iong' };
  var CH = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  function plain(p) { return p.normalize('NFD').replace(/u\u0308/g, 'v').replace(/[\u0300-\u036f]/g, ''); }
  function ko1(p) {
    p = plain(p); var m = p.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcs]?)(.*)$/), c = m[1], f = m[2], t;
    if (!c) { if (p === 'wei') return '웨이'; if (p === 'wen') return '원'; f = Z[p] || p; }
    else if (/^[jqx]$/.test(c) && f[0] === 'u') f = 'v' + f.slice(1);
    if (f === 'i' && /^(zh|ch|sh|r|z|c|s)$/.test(c)) t = '으'; else t = F[f];
    if (!t) return '';
    var x = t.charCodeAt(0) - 0xac00, v = Math.floor(x / 28) % 21, k = x % 28;
    if (/[ㅈㅉㅊ]/.test(I[c])) v = { 2: 0, 6: 4, 7: 5, 12: 8, 17: 13 }[v] === undefined ? v : { 2: 0, 6: 4, 7: 5, 12: 8, 17: 13 }[v];
    return String.fromCharCode(0xac00 + (CH.indexOf(I[c]) * 21 + v) * 28 + k) + t.slice(1);
  }
  var TWO = { 'nángōng': 'nán gōng', 'huángfǔ': 'huáng fǔ', 'zhūgě': 'zhū gě', 'xiānyú': 'xiān yú', 'sīkōng': 'sī kōng', 'dúgū': 'dú gū', 'xīmén': 'xī mén' };
  function ko(p) { return (TWO[p] || p).split(' ').map(ko1).join(''); }
  function cap(p) { return p.charAt(0).toUpperCase() + p.slice(1); }
  /* 이름을 성과 글자로 나눈다. 넣을 수 없으면 null */
  function split(v) {
    v = v.trim(); if (!/^[가-힣]+(\s+[가-힣]+)*$/.test(v)) return null;
    var a = v.split(/\s+/), s, n; if (a.length > 1) { s = a[0]; n = a.slice(1).join(''); } else { s = S[v.slice(0, 2)] && v.length > 2 && v.slice(0, 2).length === 2 ? v.slice(0, 2) : v[0]; n = v.slice(s.length); }
    return n && n.length <= 3 ? { s: s, n: n.split('') } : null;
  }
  /* pick: 자리마다 고른 번호 */
  function make(sp, pick) {
    var parts = [{ k: sp.s, list: S[sp.s] || [] }].concat(sp.n.map(function (k) { return { k: k, list: N[k] || [] }; }));
    var miss = parts.filter(function (x) { return !x.list.length; }).map(function (x) { return x.k; });
    if (miss.length) return { parts: parts, miss: miss };
    var c = parts.map(function (x, i) { return x.list[pick[i] || 0]; });
    /* 뒤 글자가 a·o·e 로 시작하면 ' 로 나눈다(xī'ān) */
    var given = c.slice(1).map(function (x, i) { return (i && /^[aoe]/.test(plain(x.p)) ? '’' : '') + x.p; }).join('');
    return { parts: parts, miss: miss, han: c.map(function (x) { return x.h; }).join(''), sim: c.map(function (x) { return x.s; }).join(''), py: cap(c[0].p) + ' ' + cap(given), ko: c.map(function (x) { return ko(x.p); }).join('') };
  }
  g.CName = { S: S, N: N, split: split, make: make, ko: ko, plain: plain };
})(typeof window !== 'undefined' ? window : globalThis);
