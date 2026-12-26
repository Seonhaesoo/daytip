/* 자기소개 만들기 (/self-introduction/) — 2026-12-27. 빌드(보기 글)와 브라우저가 같이 쓴다.
 * 낱말: [한국어, 일본어, 가나, 중국어, 병음(음절 - 로 나눔)] */
(function (g) {
  var L = function (s) { return s.split('|').map(function (x) { return x.split('/'); }); };
  var CITY = L('서울/ソウル/ソウル/首尔/Shǒu-ěr|부산/プサン/プサン/釜山/Fǔ-shān|대구/テグ/テグ/大邱/Dà-qiū|인천/インチョン/インチョン/仁川/Rén-chuān|광주/クァンジュ/クァンジュ/光州/Guāng-zhōu|대전/テジョン/テジョン/大田/Dà-tián|울산/ウルサン/ウルサン/蔚山/Wèi-shān|세종/セジョン/セジョン/世宗/Shì-zōng|수원/スウォン/スウォン/水原/Shuǐ-yuán|창원/チャンウォン/チャンウォン/昌原/Chāng-yuán|제주/チェジュ/チェジュ/济州/Jì-zhōu');
  var JOB = L('대학생/大学生/だいがくせい/大学生/dà-xué-shēng|고등학생/高校生/こうこうせい/高中生/gāo-zhōng-shēng|중학생/中学生/ちゅうがくせい/初中生/chū-zhōng-shēng|회사원/会社員/かいしゃいん/公司职员/gōng-sī zhí-yuán|공무원/公務員/こうむいん/公务员/gōng-wù-yuán|교사/教師/きょうし/老师/lǎo-shī|간호사/看護師/かんごし/护士/hù-shi|자영업자/自営業/じえいぎょう/个体户/gè-tǐ-hù|주부/主婦/しゅふ/家庭主妇/jiā-tíng zhǔ-fù|개발자/エンジニア/エンジニア/程序员/chéng-xù-yuán|디자이너/デザイナー/デザイナー/设计师/shè-jì-shī|요리사/料理人/りょうりにん/厨师/chú-shī');
  var HOB = L('여행/旅行/りょこう/旅游/lǚ-yóu|음악 듣기/音楽を聴くこと/おんがくを きく こと/听音乐/tīng yīn-yuè|영화 보기/映画を見ること/えいがを みる こと/看电影/kàn diàn-yǐng|책 읽기/読書/どくしょ/看书/kàn shū|운동/運動/うんどう/运动/yùn-dòng|요리/料理/りょうり/做菜/zuò cài|게임/ゲーム/ゲーム/玩游戏/wán yóu-xì|등산/登山/とざん/爬山/pá shān|사진 찍기/写真を撮ること/しゃしんを とる こと/拍照/pāi zhào|그림 그리기/絵を描くこと/えを かく こと/画画/huà huà|노래 부르기/歌うこと/うたう こと/唱歌/chàng gē|축구/サッカー/サッカー/踢足球/tī zú-qiú');
  var bat = function (w) { var c = (w.charCodeAt(w.length - 1) - 0xac00) % 28; return c > 0; };
  /* o: { name, city, age, job, hob, pick } — 앞의 셋은 비워도 된다. 돌려줌: { lines: [[한국어, 말, 읽기]], miss } */
  function ja(o) {
    var r = [['처음 뵙겠습니다.', 'はじめまして。', 'はじめまして']], n = o.name ? g.JName.name(o.name, false) : null, c = CITY[o.city], j = JOB[o.job], h = HOB[o.hob];
    if (n) r.push([o.name + (bat(o.name) ? '이라고' : '라고') + ' 합니다.', n.kana + 'と申します。', n.kana.replace(/・/g, ' ') + 'と もうします']);
    if (c) r.push(['한국 ' + c[0] + '에서 왔습니다.', '韓国の' + c[1] + 'から来ました。', 'かんこくの ' + c[2] + 'から きました']);
    if (o.age) { var a = g.DayNum.ja('age', o.age); r.push([o.age + '살입니다.', a.t + 'です。', a.r.replace(/ /g, '') + 'です']); }
    if (j) r.push([j[0] + '입니다.', j[1] + 'です。', j[2] + 'です']);
    if (h) r.push(['취미는 ' + h[0] + '입니다.', '趣味は' + h[1] + 'です。', 'しゅみは ' + h[2] + 'です']);
    r.push(['잘 부탁드립니다.', 'よろしくお願いします。', 'よろしく おねがいします']);
    return { lines: r, miss: o.name && !n };
  }
  function zh(o) {
    var r = [['여러분 안녕하세요.', '大家好！', 'dà-jiā hǎo']], sp = o.name ? g.CName.split(o.name) : null, n = sp ? g.CName.make(sp, o.pick || []) : null, ok = n && !n.miss.length, c = CITY[o.city], j = JOB[o.job], h = HOB[o.hob];
    if (ok) r.push(['저는 ' + o.name + (bat(o.name) ? '이라고' : '라고') + ' 합니다.', '我叫' + n.sim + '。', 'wǒ jiào ' + n.py, '워 자오 ' + n.ko]);
    if (c) r.push(['저는 한국인이고 ' + c[0] + '에 삽니다.', '我是韩国人，住在' + c[3] + '。', 'wǒ shì Hán-guó-rén, zhù zài ' + c[4]]);
    if (o.age) { var a = g.DayNum.zh('age', o.age); r.push(['올해 ' + o.age + '살입니다.', '我今年' + a.t + '。', 'wǒ jīn-nián ' + a.r]); }
    if (j) r.push(['저는 ' + j[0] + '입니다.', '我是' + j[3] + '。', 'wǒ shì ' + j[4]]);
    if (h) r.push(['저는 ' + h[0] + (bat(h[0]) ? '을' : '를') + ' 좋아합니다.', '我喜欢' + h[3] + '。', 'wǒ xǐ-huan ' + h[4]]);
    r.push(['만나서 반갑습니다.', '很高兴认识大家。', 'hěn gāo-xìng rèn-shi dà-jiā']);
    return { lines: r, miss: !!(o.name && !ok), parts: ok ? n.parts : null };
  }
  var py = function (s) { return s.split(' ').map(function (w) { return w.split('-').map(function (x, i) { return (i && /^[aoeāáǎàēéěèōóǒò]/.test(x) ? '’' : '') + x; }).join(''); }).join(' '); };
  var han = function (s) { return s.split(' ').map(function (w) { return w.split('-').map(function (x) { var t = /,$/.test(x); return g.CName.ko(x.replace(/,$/, '').toLowerCase()) + (t ? ',' : ''); }).join(''); }).join(' '); };
  /* 화면에 낼 꼴: { ko, w, read, han } */
  function view(lang, o) {
    var r = lang === 'ja' ? ja(o) : zh(o);
    return { miss: r.miss, parts: r.parts, lines: r.lines.map(function (x) {
      if (lang === 'zh') return { ko: x[0], w: x[1], read: py(x[2]).replace(/^./, function (c) { return c.toUpperCase(); }), han: x[3] || han(x[2]) };
      return { ko: x[0], w: x[1], read: x[2], han: g.KanaRead.read(x[2], {}).ear.replace(/([게케세제테데네헤베페메레에])-/g, function (m, c) { return /[けせてねへめれげぜでべぺえ]い/.test(x[2]) ? c + '이' : c; }).replace(/-/g, '') };
    }) };
  }
  g.Intro = { CITY: CITY, JOB: JOB, HOB: HOB, view: view };
})(typeof window !== 'undefined' ? window : globalThis);
