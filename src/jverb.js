/* 일본어 동사 활용 (2026-12-27) — 브라우저와 시험(node tools/jverb-test.mjs)이 같이 쓴다.
 * JVerb.conj('食べる') → { g: 1|2|3, name, rows: [[이름, 뜻풀이, 활용형]] } · 못 알아보면 null */
(function (g) {
  var U = 'うくぐすつぬぶむる', A = 'わかがさたなばまら', I = 'いきぎしちにびみり', E = 'えけげせてねべめれ', O = 'おこごそとのぼもろ';
  var TE = { 'う': 'って', 'つ': 'って', 'る': 'って', 'む': 'んで', 'ぶ': 'んで', 'ぬ': 'んで', 'く': 'いて', 'ぐ': 'いで', 'す': 'して' };
  /* る 로 끝나고 앞이 い·え 소리지만 1그룹인 말 */
  var G1 = '帰る かえる 入る はいる 知る しる 走る はしる 切る きる 要る 減る へる 喋る しゃべる 滑る すべる 限る かぎる 握る にぎる 散る ちる 参る まいる 焦る あせる 蹴る ける 茂る しげる 遮る さえぎる 裏切る うらぎる 横切る よこぎる 締め切る しめきる 照る てる 練る 湿る 煎る 炒る 覆る くつがえる 甦る 蘇る よみがえる 気に入る きにいる 気にいる 嘲る あざける 罵る ののしる 遡る さかのぼる 捻る ひねる 齧る かじる 弄る いじる 混じる まじる 交じる'.split(' ');
  /* 한자 한 글자 + る 인 2그룹(앞소리가 글자에 안 보인다) */
  var G2 = '見る 寝る 着る 似る 煮る 出る 得る 経る 居る 射る 干る 診る 観る 看る 視る 出来る'.split(' ');
  /* 가나로 쓰면 두 뜻으로 갈리는 말 — 한자로 넣어 달라고 알린다 */
  var AMB = { 'かえる': ['帰る(돌아가다)', '変える(바꾸다)'], 'きる': ['切る(자르다)', '着る(입다)'], 'いる': ['いる(있다)', '要る(필요하다)'], 'ねる': ['寝る(자다)', '練る(반죽하다)'], 'へる': ['減る(줄다)', '経る(지나다)'], 'しめる': ['閉める(닫다)', '湿る(축축해지다)'] };
  var SPECIAL = { 'ある': 1, '有る': 1, 'くださる': 1, '下さる': 1, 'なさる': 1, 'いらっしゃる': 1, 'おっしゃる': 1, 'ござる': 1 };
  function row(s) { return U.indexOf(s); }
  function make(stem, k, c) {   /* k: 사전형 v: 어간들 */
    return [['정중형', '~합니다', c.i + 'ます'], ['정중 부정', '~하지 않습니다', c.i + 'ません'], ['정중 과거', '~했습니다', c.i + 'ました'], ['て형', '~하고, ~해서', c.te], ['た형', '~했다', c.te.slice(0, -1) + (c.te.slice(-1) === 'で' ? 'だ' : 'た')], ['ない형', '~하지 않다', c.nai || c.a + 'ない'], ['과거 부정', '~하지 않았다', (c.nai || c.a + 'ない').slice(0, -1) + 'かった'], ['가능형', '~할 수 있다', c.pot], ['수동형', '~되다, ~당하다', c.pas], ['사역형', '~하게 하다', c.cau], ['의지형', '~하자', c.vol], ['가정형', '~하면', c.ba], ['명령형', '~해라', c.imp], ['금지', '~하지 마', k + 'な'], ['희망', '~하고 싶다', c.i + 'たい'], ['진행', '~하고 있다', c.te + 'いる'], ['부탁', '~해 주세요', c.te + 'ください']];
  }
  function group(w) {
    if (w === '出来る') return 2;
    var l = w.slice(-1), p = w.slice(-2, -1);
    if (/(^|[^\u3040-\u309f])(来る)$/.test(w) || w === 'くる' || /(て|で)くる$/.test(w)) return 3;
    if (/する$/.test(w)) return 3;
    if (row(l) < 0) return 0;
    if (l !== 'る') return 1;
    if (G2.indexOf(w) >= 0) return 2;
    if (G1.some(function (x) { return w === x || (/[\u3400-\u9fff]/.test(x) && w.length > x.length && w.slice(-x.length) === x); })) return 1;
    if ('いきぎしじちにひびぴみりえけげせぜてでねへべぺめれ'.indexOf(p) >= 0) return 2;
    return 1;
  }
  function conj(w, force) {   /* force: 그룹을 알 때(가나로 적은 읽기) */
    w = String(w || '').trim();
    if (w.length < 2 || !/^[\u3041-\u3096\u30a1-\u30fcー\u3400-\u9fff々]+$/.test(w)) return null;
    if (/ます$/.test(w) && !/^(済|覚|冷|励|澄|悩)ます$/.test(w)) return null;
    var G = group(w); if (!G) return null; if (force) G = force;
    var s, c, u = row(w.slice(-1));
    if (w === '愛する') { s = '愛'; c = { i: '愛し', a: '愛さ', te: '愛して', pot: '愛せる', pas: '愛される', cau: '愛させる', vol: '愛そう', ba: '愛すれば', imp: '愛せ' }; }
    else if (G === 3 && /する$/.test(w)) { s = w.slice(0, -2); c = { i: s + 'し', a: s + 'し', te: s + 'して', pot: s + 'できる', pas: s + 'される', cau: s + 'させる', vol: s + 'しよう', ba: s + 'すれば', imp: s + 'しろ' }; }
    else if (G === 3) { s = w.slice(0, -2); var k = w.slice(-2, -1) === '来', K = function (x) { return s + (k ? '来' : x); }; c = { i: K('き'), a: K('こ'), te: K('き') + 'て', pot: K('こ') + 'られる', pas: K('こ') + 'られる', cau: K('こ') + 'させる', vol: K('こ') + 'よう', ba: s + (k ? '来れば' : 'くれば'), imp: K('こ') + 'い' }; }
    else if (G === 2) { s = w.slice(0, -1); c = { i: s, a: s, te: s + 'て', pot: s + 'られる', pas: s + 'られる', cau: s + 'させる', vol: s + 'よう', ba: s + 'れば', imp: s + (/^(くれる|呉れる)$/.test(w) ? '' : 'ろ') }; }
    else {
      s = w.slice(0, -1); var iku = /(行く|逝く)$/.test(w) || /^(いく|ゆく)$/.test(w) || /(て|で)いく$/.test(w), keigo = /(くださる|下さる|なさる|いらっしゃる|おっしゃる|ござる)$/.test(w), aru = w === 'ある' || w === '有る';
      c = { i: s + (keigo ? 'い' : I[u]), a: s + A[u], te: s + (/^(問う|請う|乞う|とう|こう)$/.test(w) ? 'うて' : iku ? 'って' : TE[U[u]]), pot: s + E[u] + 'る', pas: s + A[u] + 'れる', cau: s + A[u] + 'せる', vol: s + O[u] + 'う', ba: s + E[u] + 'ば', imp: s + (keigo ? 'い' : E[u]), nai: aru ? 'ない' : '' };
      if (aru) { var R = make(s, w, c), keep = { '정중형': 1, '정중 부정': 1, '정중 과거': 1, 'て형': 1, 'た형': 1, 'ない형': 1, '과거 부정': 1, '가정형': 1 }; return { g: 1, name: '1그룹', note: 'ある의 부정은 ない예요. 가능형·수동형은 쓰지 않아요.', rows: R.filter(function (r) { return keep[r[0]]; }) }; }
    }
    var note = G === 3 && c.te.slice(-3) === '来て' ? '来る는 활용에 따라 한자 소리가 바뀌어요. 来ます(きます), 来ない(こない), 来い(こい).' : go(w) ? '行く는 て형이 行いて가 아니라 行って예요.' : G === 1 && G1.some(function (x) { return w.slice(-x.length) === x; }) ? '2그룹처럼 보이지만 1그룹이에요.' : '';
    var list = make(s, w, c); if (/^(分かる|わかる|できる|出来る)$/.test(w)) { list = list.filter(function (r) { return r[0] !== '가능형' && r[0] !== '수동형'; }); note = '말 자체에 할 수 있다는 뜻이 있어 가능형은 쓰지 않아요.'; }
    return { g: G, name: G + '그룹', note: note, amb: AMB[w] || null, rows: list };
  }
  function go(w) { return /(行く|逝く)$/.test(w) || w === 'いく' || w === 'ゆく'; }
  g.JVerb = { conj: conj, group: group, AMB: AMB };
})(typeof window !== 'undefined' ? window : globalThis);
