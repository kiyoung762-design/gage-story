/* 가게스토리 v2 — 능청스런 스토리 생성 엔진 (결정적 · 시드 조합형)
 * 6종 출력: ① 간판·선언 한 줄 ② 탄생 비화 ③ 벽보·메뉴판 한 줄 ④ 손님께 드리는 약속 ⑤ 인스타/SNS 캡션 ⑥ 당근·배달앱 소개글 */
(function () {
  'use strict';
  var GS = (window.GS = window.GS || {});

  var HL_FALLBACK = {
    ko: ['정성껏 준비한 한 상', '편안한 분위기'],
    en: ['a warm welcome', 'a cozy seat'],
    ja: ['心を込めた一皿', '落ち着く空間']
  };

  /* ---------- 조사 도우미 ---------- */
  function hasBatchim(word) {
    if (!word) return false;
    var c = word.charCodeAt(word.length - 1);
    if (c >= 0xAC00 && c <= 0xD7A3) return (c - 0xAC00) % 28 !== 0;
    if (c >= 0x3131 && c <= 0x318E) return true;
    if (c >= 0x30 && c <= 0x39) return true;
    return false;
  }
  function josa(word, pair) {
    var w = String(word == null ? '' : word);
    if (!w) return w;
    var parts = pair.split('/');
    var first = parts[0], second = parts[1] != null ? parts[1] : parts[0];
    var last = w.charAt(w.length - 1);
    var has = hasBatchim(w);
    if (pair === '으로/로') {
      var c = w.charCodeAt(w.length - 1);
      var isRieul = c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 === 8;
      return w + (has && !isRieul ? '으로' : '로');
    }
    if (first === '이' && last === 'ㅇ') return w;
    return w + (has ? first : second);
  }

  /* `{token}` / `{token:이/가}` 치환 */
  function fmt(tpl, ctx) {
    return String(tpl == null ? '' : tpl).replace(/\{(\w+)(?::([^}]+))?\}/g, function (m, k, j) {
      var v = ctx[k];
      if (v == null) v = '';
      v = String(v);
      return j ? josa(v, j) : v;
    });
  }

  function P(arr, i) {
    if (!arr || !arr.length) return '';
    var n = arr.length;
    return arr[((i % n) + n) % n];
  }

  function ensureEnding(s, lang) {
    var t = String(s || '').trim();
    if (!t) return '';
    if (/[.!?。！？…]$/.test(t)) return t;
    return t + (lang === 'ja' ? '。' : '.');
  }

  function countSentences(s) {
    var m = String(s || '').match(/[.!?。！？]/g);
    return m ? m.length : 0;
  }

  function splitSentences(s) {
    var m = String(s || '').match(/[^.!?。！？]+[.!?。！？]+|[^.!?。！？]+$/g);
    return m ? m.map(function (x) { return x.trim(); }).filter(Boolean) : [String(s || '').trim()].filter(Boolean);
  }

  function hashStr(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return h >>> 0;
  }

  /* 템플릿이 지금 입력값으로 채울 수 있는지 */
  function eligible(tpl, ctx) {
    if (tpl.indexOf('{career') !== -1 && !ctx.career) return false;
    if (tpl.indexOf('{yearStamp}') !== -1 && !ctx.yearStamp) return false;
    if (tpl.indexOf('{event') !== -1 && !ctx.event) return false;
    return true;
  }

  /* 템플릿 배열 → 치환·중복제거된 문장 풀 */
  function fillPool(arr, ctx) {
    var out = [];
    (arr || []).forEach(function (tpl) {
      if (!tpl || !eligible(tpl, ctx)) return;
      var s = fmt(tpl, ctx).replace(/\s+/g, ' ').trim();
      if (s && out.indexOf(s) === -1) out.push(s);
    });
    return out;
  }

  /* ---------- 경력 문자열 파싱: "식자재 사장님 30년" → who / 30년 ---------- */
  var CAREER_RE = /^(.*?)\s*(\d+)\s*(년째|년|개월|대째|개|年目|年|か月|ヶ月|代目|代)\s*$/;
  var CAREER_EN_RE = /^(.*?)[,\s]+(\d+)\s*(years?|yrs?|months?|generations?|gen\.?)\s*$/i;
  var YEARLIKE_RE = /^(년|개월|年|年目|か月|ヶ月)$/;
  var GENLIKE_RE = /^(대째|년째|代目|代)$/;

  function shortWho(w) {
    return String(w || '').replace(/\s+/g, ' ').replace(/(사장님|사장|대표님|대표|이모님|이모|아저씨|할머니|할아버지|경력|출신)$/u, '').trim();
  }

  function parseCareer(raw, lang) {
    var r = { who: '', num: '', unit: '', numOnly: '' };
    var s = String(raw || '').trim();
    if (!s) return r;
    var m = s.match(CAREER_RE);
    if (!m && lang === 'en') m = s.match(CAREER_EN_RE);
    if (!m) {
      // 언어와 무관하게 영문 패턴 한 번 더
      m = s.match(CAREER_EN_RE);
    }
    if (m) {
      r.who = String(m[1] || '').trim();
      r.numOnly = m[2];
      r.unit = m[3];
      r.num = /^[A-Za-z]/.test(m[3]) ? (m[2] + ' ' + m[3]) : (m[2] + m[3]);
    }
    return r;
  }

  function buildCtx(profile, ind, lang, pack) {
    var p = profile || {};
    var hls = (p.highlights || []).map(function (s) { return String(s || '').trim(); }).filter(Boolean).slice(0, 3);
    var fb = HL_FALLBACK[lang] || HL_FALLBACK.ko;
    var hl1 = hls[0] || pack.defaults.hl;
    var hl2 = hls[1] || fb[0];
    var hl3 = hls[2] || fb[1];
    var list = hls.length ? hls.join(lang === 'ja' ? '・' : ', ') : pack.defaults.hl;
    var kws = ind.keywords[lang];

    var tone = GS.TONES.indexOf(p.tone) !== -1 ? p.tone : 'naughty';

    var yearRaw = String(p.year || '').trim().slice(0, 40);
    var year = yearRaw || pack.defaults.year;
    var ym = yearRaw.match(/(19|20)\d{2}/);
    var yearNum = ym ? ym[0] : '';
    var yearStamp = yearNum ? ((/since/i.test(yearRaw) ? 'SINCE ' : 'EST. ') + yearNum) : '';
    // 조사(부터/から/since)가 붙는 자리에 쓰는 연도: "Since 1994" → "1994년" / "1994年" / "1994"
    var yearFrom = yearNum ? (lang === 'ko' ? yearNum + '년' : (lang === 'ja' ? yearNum + '年' : yearNum)) : (yearRaw || pack.defaults.year);

    var careerRaw = String(p.career || '').trim().slice(0, 40);
    var cp = parseCareer(careerRaw, lang);
    var careerWho = cp.who, careerNum = cp.num, careerUnit = cp.unit;

    var careerBadge = '';
    if (careerRaw) {
      if (careerWho && careerNum) {
        if (lang === 'ko' && YEARLIKE_RE.test(careerUnit)) {
          var sw = shortWho(careerWho);
          careerBadge = (sw ? sw + ' ' : '') + careerNum + ' 내공';
        } else if (lang === 'ko') {
          careerBadge = (shortWho(careerWho) || careerWho) + ' ' + careerNum;
        } else {
          careerBadge = (shortWho(careerWho) || careerWho) + ' ' + careerNum;
        }
      } else {
        careerBadge = careerRaw;
      }
    }

    var careerPunch = '';
    if (careerRaw) {
      if (lang === 'ko') {
        if (careerWho && careerNum && (YEARLIKE_RE.test(careerUnit) || !GENLIKE_RE.test(careerUnit))) {
          if (GENLIKE_RE.test(careerNum)) {
            careerPunch = '우리 집은 오늘 오픈이지만, 우리 ' + josa(careerWho, '은/는') + ' ' + careerNum + '입니다.';
          } else {
            careerPunch = '우리 집은 오늘 오픈이지만, 우리 ' + josa(careerWho, '은/는') + ' ' + careerNum + ' 되었습니다.';
          }
        } else if (careerWho && careerNum) {
          careerPunch = '우리 집은 오늘 오픈이지만, 우리 ' + josa(careerWho, '은/는') + ' ' + careerNum + '입니다.';
        } else {
          careerPunch = '우리 집은 오늘 오픈이지만, ' + josa(careerRaw, '은/는') + ' 어제 생긴 게 아닙니다.';
        }
      } else if (lang === 'en') {
        if (careerWho && careerNum) {
          careerPunch = 'Our doors open today, but ' + careerWho + ' has ' + careerNum + ' behind them.';
        } else {
          careerPunch = 'Our doors open today, but ' + careerRaw + ' is no rookie.';
        }
      } else {
        if (careerWho && careerNum) {
          careerPunch = 'うちは今日オープンですが、' + careerWho + 'は' + careerNum + 'の腕利きです。';
        } else {
          careerPunch = 'うちは今日オープンですが、' + careerRaw + 'は伊達ではありません。';
        }
      }
    }

    return {
      lang: lang,
      tone: tone,
      name: String(p.name || '').trim() || pack.defaults.name,
      area: String(p.area || '').trim() || pack.defaults.area,
      story: ensureEnding(p.story, lang),
      event: String(p.event || '').trim(),
      noun: ind.noun[lang],
      label: ind.label[lang],
      emoji: ind.emoji,
      vibe1: ind.vibes[lang][0],
      vibes: ind.vibes[lang],
      whys: ind.whys[lang],
      keywords: kws,
      kw1: kws[0] || '', kw2: kws[1] || '', kw3: kws[2] || '',
      greet: ind.greeting[lang],
      hls: hls,
      hlList: hls.length ? hls : [hl1],
      hl1: hl1, hl2: hl2, hl3: hl3,
      list: list,
      year: year, yearFrom: yearFrom, yearRaw: yearRaw, yearNum: yearNum, yearStamp: yearStamp,
      career: careerRaw, careerWho: careerWho, careerNum: careerNum, careerUnit: careerUnit,
      careerBadge: careerBadge, careerPunch: careerPunch,
      signMain: '', careerLine: ''
    };
  }

  /* ---------- ① 간판 · 선언 한 줄 ---------- */
  function signPool(ctx, ind, pack) {
    var t = ctx.tone;
    var indSigns = (ind.signs && ind.signs[ctx.lang] && ind.signs[ctx.lang][t]) || [];
    var raw = indSigns.concat((pack.sign.items && pack.sign.items[t]) || []);
    return fillPool(raw, ctx);
  }

  function genSign(pack, ctx, spin, ind) {
    var pool = signPool(ctx, ind, pack);
    var n = pool.length || 1;
    var start = ((spin % n) + n) % n;
    var main = pool[start] || pack.defaults.hl;
    var alts = [];
    for (var i = 1; i < n && alts.length < 4; i++) alts.push(pool[(start + i) % n]);
    var indSubs = (ind.subs && ind.subs[ctx.lang] && ind.subs[ctx.lang][ctx.tone]) || [];
    var subPool = fillPool([ctx.careerPunch].concat(indSubs, (pack.sign.subs && pack.sign.subs[ctx.tone]) || []), ctx);
    var sub = subPool.length ? subPool[((spin % subPool.length) + subPool.length) % subPool.length] : '';
    return { main: main, alts: alts, sub: sub, stampYear: ctx.yearStamp, stampCareer: ctx.careerBadge };
  }

  /* ---------- ② 탄생 비화 (3~5문장) ---------- */
  function genStory(pack, ctx, spin) {
    var t = ctx.tone, st = pack.story;
    var title = fmt(P(st.titles[t], spin), ctx);
    var opening = fmt(P(st.openings[t], spin), ctx);
    var storyPart = ctx.story || fmt(P(st.noReason[t], spin), ctx);
    var careerPool;
    if (ctx.career) {
      careerPool = fillPool([ctx.careerPunch].concat(st.career[t] || []), ctx);
    } else {
      careerPool = fillPool(st.noCareer[t] || [], ctx);
    }
    var careerLine = careerPool.length ? P(careerPool, spin) : '';
    var closing = '';

    function assemble() {
      var arr = [opening, storyPart];
      if (careerLine) arr.push(careerLine);
      if (closing) arr.push(closing);
      return arr.filter(Boolean);
    }

    var baseCount = countSentences([opening, storyPart, careerLine].filter(Boolean).join(' '));
    if (baseCount <= 4) {
      var c = fmt(P(st.closings[t], spin), ctx);
      if (c && baseCount + countSentences(c) <= 5) closing = c;
    }
    var paragraphs = assemble();
    // 3~5문장 보장: 템플릿 문장이 길어지면 경력 한 줄(careerPunch)로 바꾸고, 사연이 생성 문장이면 다듬는다
    if (countSentences(paragraphs.join(' ')) > 5 && ctx.career && careerLine !== ctx.careerPunch) {
      careerLine = ctx.careerPunch;
      paragraphs = assemble();
    }
    if (countSentences(paragraphs.join(' ')) > 5 && !ctx.story) {
      var otherCount = countSentences([opening, careerLine, closing].filter(Boolean).join(' '));
      var room = 5 - otherCount;
      if (room >= 1) storyPart = splitSentences(storyPart).slice(0, room).join(' ');
      paragraphs = assemble();
      if (countSentences(paragraphs.join(' ')) > 5) { closing = ''; paragraphs = assemble(); }
    }
    var signoff = fmt(st.signoff, ctx);
    return {
      title: title,
      paragraphs: paragraphs,
      signoff: signoff,
      sentenceCount: countSentences(paragraphs.join(' ')),
      full: title + '\n\n' + paragraphs.join('\n\n') + '\n\n' + signoff
    };
  }

  /* ---------- ③ 벽보 · 메뉴판 한 줄 ---------- */
  var STRENGTH_RE = /(까지|부터|주차|좌석|포장|배달|예약|반려견|와이파이|wifi|open|late|a\.m\.|until|深夜|まで|席|駐車|予約|テイクアウト)/i;

  function genBoard(pack, ctx, spin) {
    var t = ctx.tone, bd = pack.board;
    var wallPool = fillPool(bd.wall[t] || [], ctx);
    var wall = wallPool.length ? P(wallPool, spin) : '';
    var lines = ctx.hlList.map(function (hl, i) {
      if (STRENGTH_RE.test(hl)) {
        return fmt(P(bd.strength, spin + i), Object.assign({}, ctx, { hl: hl }));
      }
      var why = P(ctx.whys, spin + i);
      var tpl = P(bd.menuFmt[t], spin + i);
      return fmt(tpl, Object.assign({}, ctx, { hl: hl, why: why }));
    });
    return { wall: wall, lines: lines };
  }

  /* ---------- ④ 손님께 드리는 약속 ---------- */
  function genPromise(pack, ctx, spin, ind) {
    var t = ctx.tone, pr = pack.promise;
    var title = fmt(P(pr.title[t], spin), ctx);
    var indP = (ind.promise && ind.promise[ctx.lang]) || [];
    var pool = fillPool(indP.concat(pr.items[t] || []), ctx);
    var n = pool.length;
    var items = [];
    if (n) {
      var count = Math.min(5, n);
      var start = ((spin % n) + n) % n;
      for (var i = 0; i < count; i++) items.push(pool[(start + i) % n]);
    }
    return { title: title, items: items, greeting: ctx.greet, greetLabel: pr.greetLabel };
  }

  /* ---------- ⑤ 인스타그램 · SNS 캡션 ---------- */
  function buildHashtags(ctx, ind, pack) {
    var openTags = (pack && pack.openTags) || [];
    var tags = [];
    function add(s) {
      s = String(s || '').replace(/[\s#·.,!?'"“”()\[\]{}:;\/\\\-]/g, '');
      if (!s || s.length > 20) return;
      var tag = '#' + s;
      if (tags.indexOf(tag) === -1) tags.push(tag);
    }
    add(ctx.name);
    var areaTag;
    if (ctx.lang === 'en') areaTag = ctx.area.split(/[\s,]+/)[0];
    else areaTag = ctx.area.replace(/\s+/g, '');
    if (areaTag && areaTag.length > 14) areaTag = areaTag.slice(0, 14);
    add(areaTag);
    ind.hashtags[ctx.lang].slice(0, 6).forEach(add);
    openTags.slice(0, 2).forEach(add);
    ctx.hls.slice(0, 2).forEach(function (h) { add(h); });
    return tags.slice(0, 15).join(' ');
  }

  function genInsta(pack, ctx, spin, ind) {
    var t = ctx.tone, ins = pack.insta;
    var hook = ctx.signMain || '';
    var intro = fmt(P(ins.intro[t], spin), ctx);
    var lines = [hook, '', intro];
    if (ctx.story) lines.push(ctx.story);
    if (ctx.careerPunch) lines.push(ctx.careerPunch);
    lines.push('');
    ctx.hlList.forEach(function (h) { lines.push('✔ ' + h); });
    lines.push('');
    var meta = [];
    if (ctx.year) meta.push('📅 ' + ctx.year);
    meta.push('📍 ' + ctx.area);
    lines.push(meta.join('  '));
    if (ctx.event) lines.push('🎉 ' + ctx.event);
    lines.push('');
    lines.push(fmt(P(ins.cta[t], spin), ctx));
    lines.push('');
    var hashtags = buildHashtags(ctx, ind, pack);
    lines.push(hashtags);
    var caption = lines.join('\n').replace(/\n{3,}/g, '\n\n');
    return {
      kicker: fmt((ins.kicker && ins.kicker[t]) || '', ctx),
      caption: caption,
      hashtags: hashtags,
      full: caption
    };
  }

  /* ---------- ⑥ 당근 · 배달앱 소개글 ---------- */
  function genLocal(pack, ctx, spin, ind) {
    var t = ctx.tone, lo = pack.local;
    var eventLine = ctx.event
      ? fmt(lo.danggeunEvent[t] || '', ctx)
      : (lo.danggeunNoEvent[t] || '');
    var storyForDg = ctx.story || fmt(P(pack.story.noReason[t], spin), ctx);
    var careerLine = ctx.careerLine || ctx.careerPunch || '';
    var dgCtx = Object.assign({}, ctx, {
      story: storyForDg, careerLine: careerLine, eventLine: eventLine, signMain: ctx.signMain
    });
    var danggeun = fmt(P(lo.danggeun[t], spin), dgCtx)
      .replace(/ {2,}/g, ' ')
      .replace(/^ +| +$/gm, '')
      .replace(/\n{3,}/g, '\n\n');

    var L = lo.labels;
    var dl = [];
    var deliveryTitle = fmt(lo.deliveryTitle, ctx);
    dl.push(deliveryTitle);
    dl.push('');
    dl.push('· ' + L.line + ': ' + ctx.signMain);
    dl.push('· ' + L.intro + ': ' + fmt(P(lo.deliveryIntro[t], spin), ctx));
    dl.push('· ' + L.sig + ': ' + ctx.list);
    if (ctx.event) dl.push('· ' + L.event + ': ' + ctx.event);
    dl.push('· ' + L.loc + ': ' + ctx.area);
    dl.push('· ' + L.hours + ': [__:__ – __:__]');
    dl.push('· ' + L.phone + ': [___-____-____]');
    dl.push('');
    dl.push(fmt(P(lo.deliveryClose, spin), ctx));
    var delivery = dl.join('\n');

    // 검색 키워드
    var kws = [];
    function addKw(s) {
      s = String(s || '').trim();
      if (s && kws.indexOf(s) === -1) kws.push(s);
    }
    addKw(ctx.area); addKw(ctx.name);
    ctx.keywords.slice(0, 4).forEach(addKw);
    addKw(ctx.label);
    ctx.hls.forEach(addKw);
    kws = kws.slice(0, 10);
    var keywordLine = kws.join(' / ');

    return {
      danggeun: danggeun,
      deliveryTitle: deliveryTitle,
      delivery: delivery,
      keywords: kws,
      keywordLine: keywordLine,
      full: danggeun + '\n\n---\n\n' + delivery + '\n\n' + keywordLine
    };
  }

  GS.generate = function (profile, lang, spins) {
    lang = GS.PACKS[lang] ? lang : 'ko';
    var ind = GS.getIndustry(profile && profile.industry);
    var pack = GS.PACKS[lang];
    var ctx = buildCtx(profile, ind, lang, pack);
    ctx.careerLine = ctx.careerPunch || fmt(P(pack.story.noCareer[ctx.tone], 0), ctx);

    var sp = spins || {};
    var base = hashStr([
      lang, ctx.name, ctx.area, ctx.tone, ctx.story, ctx.hls.join(','), ctx.event, ctx.year, ctx.career, ind.key
    ].join('|'));

    var sign = genSign(pack, ctx, sp.sign || 0, ind);
    ctx.signMain = sign.main;
    var story = genStory(pack, ctx, sp.story || 0);
    var board = genBoard(pack, ctx, sp.board || 0);
    var promise = genPromise(pack, ctx, sp.promise || 0, ind);
    var insta = genInsta(pack, ctx, sp.insta || 0, ind);
    var local = genLocal(pack, ctx, sp.local || 0, ind);

    return {
      lang: lang, ctx: ctx, industry: ind, baseHash: base,
      sign: sign, story: story, board: board, promise: promise, insta: insta, local: local
    };
  };

  /* 업종 × 톤별 조합 수 통계 (검증·보고용) */
  GS.combos = function (lang) {
    lang = GS.PACKS[lang] ? lang : 'ko';
    var pack = GS.PACKS[lang];
    var rows = [];
    GS.INDUSTRIES.forEach(function (ind) {
      GS.TONES.forEach(function (tone) {
        var sampleCtx = {
          lang: lang, tone: tone, name: 'x', area: 'y', noun: ind.noun[lang], label: ind.label[lang],
          hl1: 'h', hl2: 'h2', hl3: 'h3', hls: ['h', 'h2', 'h3'], hlList: ['h', 'h2', 'h3'], list: 'h, h2',
          kw1: 'k1', kw2: 'k2', kw3: 'k3', keywords: ind.keywords[lang], whys: ind.whys[lang],
          story: '', event: 'e', career: 'a 30년', careerWho: 'a', careerNum: '30년', careerUnit: '년',
          careerBadge: 'a 30년 내공', careerPunch: 'p', careerLine: 'p', signMain: 's',
          year: pack.defaults.year, yearFrom: '2026년', yearRaw: '2026년', yearNum: '2026', yearStamp: 'EST. 2026'
        };
        var signN = signPool(sampleCtx, ind, pack).length;
        var openings = (pack.story.openings[tone] || []).length;
        var noReason = (pack.story.noReason[tone] || []).length;
        var careerExtra = 1 + (pack.story.career[tone] || []).length;
        var closings = (pack.story.closings[tone] || []).length;
        var wallN = fillPool(pack.board.wall[tone] || [], sampleCtx).length;
        var menuFmt = (pack.board.menuFmt[tone] || []).length;
        var whys = ind.whys[lang].length;
        var promPool = ((ind.promise && ind.promise[lang]) || []).length + (pack.promise.items[tone] || []).length;
        var storyVars = openings * (1 + noReason) * careerExtra * closings;
        var boardVars = Math.max(1, wallN) * Math.pow(menuFmt * whys, 3);
        var total = signN * storyVars * boardVars * Math.max(1, promPool);
        rows.push({ industry: ind.key, tone: tone, signPool: signN, storyVars: storyVars, boardVars: boardVars, promisePool: promPool, total: total });
      });
    });
    var minRow = rows.reduce(function (a, b) { return (b.total < a.total ? b : a); }, rows[0]);
    var totalSum = rows.reduce(function (s, r) { return s + r.total; }, 0);
    return { lang: lang, rows: rows, min: minRow, totalSum: totalSum };
  };

  GS.fmt = fmt;
  GS.josa = josa;
  GS.hashStr = hashStr;
})();
