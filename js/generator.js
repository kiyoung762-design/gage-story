/* 가게스토리 — 6종 개업 문구 생성 엔진 (결정적 · 시드 조합형) */
(function () {
  'use strict';
  var GS = (window.GS = window.GS || {});

  var HL_FALLBACK = {
    ko: ['정성껏 준비한 한 상', '편안한 분위기'],
    en: ['a warm welcome', 'a cozy seat'],
    ja: ['心を込めた一皿', '落ち着く空間']
  };
  var SENT_END = { ko: '다', en: '', ja: '' };

  /* ---------- 조사 도우미 ---------- */
  function hasBatchim(word) {
    if (!word) return false;
    var c = word.charCodeAt(word.length - 1);
    if (c >= 0xAC00 && c <= 0xD7A3) return (c - 0xAC00) % 28 !== 0;
    if (c >= 0x3131 && c <= 0x318E) return true;        // 낱자 자음
    if (c >= 0x30 && c <= 0x39) return true;            // 숫자
    return false;                                        // 영문·기호
  }
  function josa(word, pair) {
    var w = String(word == null ? '' : word);
    if (!w) return w;
    var parts = pair.split('/');
    var first = parts[0], second = parts[1] != null ? parts[1] : parts[0];
    var last = w.charAt(w.length - 1);
    var has = hasBatchim(w);
    if (pair === '으로/로') {
      // ㄹ 받침 뒤에는 '로'
      var c = w.charCodeAt(w.length - 1);
      var isRieul = c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 === 8;
      return w + (has && !isRieul ? '으로' : '로');
    }
    if (first === '이' && (last === 'ㅇ')) return w;
    return w + (has ? first : second);
  }

  /* `{token}` / `{token:이/가}` 치환 */
  function fmt(tpl, ctx) {
    return String(tpl).replace(/\{(\w+)(?::([^}]+))?\}/g, function (m, k, j) {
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

  function hashStr(str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h * 33) ^ str.charCodeAt(i)) >>> 0;
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildCtx(profile, ind, lang, pack) {
    var p = profile || {};
    var hls = (p.highlights || []).map(function (s) { return String(s || '').trim(); }).filter(Boolean).slice(0, 3);
    var fb = HL_FALLBACK[lang] || HL_FALLBACK.ko;
    var hl1 = hls[0] || pack.defaults.hl;
    var hl2 = hls[1] || fb[0];
    var hl3 = hls[2] || (hls.length === 2 ? fb[1] : (hls.length === 1 ? fb[1] : fb[1]));
    var list = hls.length ? hls.join(lang === 'ja' ? '・' : ', ') : pack.defaults.hl;
    var kws = ind.keywords[lang];
    var ctx = {
      lang: lang,
      tone: p.tone || 'warm',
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
      kw1: kws[0], kw2: kws[1], kw3: kws[2],
      greet: ind.greeting[lang],
      hls: hls,
      hlList: hls.length ? hls : [hl1],
      hl1: hl1, hl2: hl2, hl3: hl3,
      list: list
    };
    return ctx;
  }

  /* ---------- ① 우리 가게 이야기 ---------- */
  function genStory(pack, ctx, spin) {
    var t = ctx.tone, st = pack.story;
    var title = fmt(P(st.titles[t], spin), ctx);
    var paras = [];
    paras.push(fmt(P(st.openings[t], spin), ctx));
    var sep = ctx.lang === 'ja' ? '' : ' ';
    if (ctx.story) paras.push(fmt(P(st.reasonLead[t], spin), ctx) + sep + ctx.story);
    else paras.push(fmt(P(st.noReason[t], spin), ctx));
    paras.push(fmt(P(st.whats[t], spin + 1), ctx));
    paras.push(fmt(P(st.neighbor[t], spin + 1), ctx));
    if (ctx.event) paras.push(fmt(P(st.eventLead[t], spin), ctx) + sep + fmt(P(st.eventTpl[t], spin), ctx));
    else paras.push(fmt(P(st.noEvent[t], spin), ctx));
    paras.push(fmt(P(st.closing[t], spin), ctx));
    var signoff = fmt(st.signoff, ctx);
    return {
      title: title,
      paragraphs: paras,
      signoff: signoff,
      full: title + '\n\n' + paras.join('\n\n') + '\n\n' + signoff
    };
  }

  /* ---------- ② 현수막 · 전단지 카피 ---------- */
  function hasEventTpl(tpl, ctx) { return tpl.indexOf('{event}') === -1 || !!ctx.event; }

  function genBanner(pack, ctx, spin) {
    var t = ctx.tone;
    var pool = pack.banner.headlines[t].filter(function (tpl) { return hasEventTpl(tpl, ctx); });
    var n = pool.length, out = [];
    var start = ((spin * 2) % n + n) % n;
    for (var i = 0; i < 5 && i < n; i++) out.push(fmt(pool[(start + i) % n], ctx));
    var subs = pack.banner.subs[t].filter(function (tpl) { return hasEventTpl(tpl, ctx); });
    var sub = fmt(P(subs, spin), ctx);
    return { headlines: out, sub: sub };
  }

  /* ---------- ③ 네이버 플레이스 소개글 ---------- */
  function genNaver(pack, ctx, spin, ind) {
    var t = ctx.tone, nv = pack.naver;
    var title = fmt(nv.title, ctx);
    var lines = [];
    lines.push(fmt(P(nv.intro[t], spin), ctx));
    lines.push('');
    if (ctx.story) { lines.push(ctx.story); lines.push(''); }
    lines.push('· ' + nv.labels.sig + ': ' + ctx.list);
    if (ctx.event) lines.push('· ' + nv.labels.event + ': ' + ctx.event);
    lines.push('· ' + nv.labels.loc + ': ' + ctx.area);
    lines.push('');
    lines.push(fmt(nv.findLine, Object.assign({}, ctx, { closing: P(nv.close[t], spin) })));
    lines.push('');
    lines.push(nv.hoursLine);
    lines.push(nv.phoneLine);

    // 검색 키워드 한 줄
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

    return {
      title: title,
      body: lines.join('\n'),
      keywords: kws,
      keywordLine: kws.join(' / '),
      full: title + '\n\n' + lines.join('\n')
    };
  }

  /* ---------- ④ 인스타그램 · 당근 동네생활 ---------- */
  function buildHashtags(ctx, ind, pack) {
    var pack_openTags = (pack && pack.openTags) || [];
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
    (pack_openTags || []).slice(0, 2).forEach(add);
    ctx.hls.slice(0, 2).forEach(function (h) { add(h); });
    return tags.slice(0, 15).join(' ');
  }

  function genSocial(pack, ctx, spin, ind) {
    var t = ctx.tone, sc = pack.social, st = pack.story;
    var banner = genBanner(pack, ctx, spin);
    var hook = banner.headlines[0];
    var intro = fmt(P(sc.instaIntro[t], spin), ctx);
    var lines = [];
    lines.push(hook);
    lines.push('');
    lines.push(intro);
    if (ctx.story) lines.push(ctx.story);
    lines.push('');
    ctx.hls.forEach(function (h) { lines.push('✔ ' + h); });
    if (ctx.event) { lines.push(''); lines.push('🎉 ' + ctx.event); }
    lines.push('');
    lines.push(fmt(P(sc.cta[t], spin), ctx));
    lines.push('');
    var hashtags = buildHashtags(ctx, ind, pack);
    lines.push(hashtags);
    var insta = lines.join('\n');

    // 당근 동네생활 — 해시태그 없이 이웃에게 말 걸듯
    var dgEventLine = ctx.event
      ? fmt(sc.danggeunEvent[t], ctx)
      : sc.danggeunNoEvent[t];
    var dgCtx = Object.assign({}, ctx, {
      story: ctx.story || fmt(P(st.noReason[t], spin), ctx),
      eventLine: dgEventLine
    });
    var dg = fmt(P(sc.danggeun[t], spin), dgCtx)
      .replace(/ {2,}/g, ' ')
      .replace(/^ +| +$/gm, '')
      .replace(/\n{3,}/g, '\n\n');

    return { insta: insta, danggeun: dg, hashtags: hashtags };
  }

  /* ---------- ⑤ 메뉴판 한 줄 스토리 & 손님 응대 ---------- */
  var STRENGTH_RE = /(까지|부터|주차|좌석|포장|배달|예약|반려견|와이파이|wifi|open|late|a\.m\.|until|深夜|まで|席|駐車|予約|テイクアウト)/i;
  function genMenu(pack, ctx, spin) {
    var t = ctx.tone, mn = pack.menu;
    var lines = ctx.hlList.map(function (hl, i) {
      if (mn.strength && STRENGTH_RE.test(hl)) {
        return fmt(P(mn.strength, spin + i), Object.assign({}, ctx, { hl: hl }));
      }
      var why = P(ctx.whys, spin + i);
      var tpl = P(mn.fmt[t], spin + i);
      return fmt(tpl, Object.assign({}, ctx, { hl: hl, why: why }));
    });
    var greetings = mn.greetings[t].map(function (tpl, i) {
      return { label: mn.greetLabels[i], text: fmt(tpl, ctx) };
    });
    return { lines: lines, greetings: greetings };
  }

  /* ---------- ⑥ 고유 시드 조합형 스토리 팩토리 ---------- */
  function genSeed(pack, ctx, spin, baseHash) {
    var seedNum = (baseHash + Math.imul(spin, 0x9E3779B1)) >>> 0;
    var code = '#' + ('00000' + (seedNum & 0xFFFFFF).toString(16).toUpperCase()).slice(-6);
    var rng = mulberry32(seedNum || 1);
    var s = pack.seed, t = ctx.tone;
    var moment = s.moments[Math.floor(rng() * s.moments.length)];
    var scene = s.scenes[Math.floor(rng() * s.scenes.length)];
    var promise = s.promises[Math.floor(rng() * s.promises.length)];
    var closing = s.closes[t][Math.floor(rng() * s.closes[t].length)];
    var eventLine = ctx.event ? fmt(s.eventLine, ctx) : fmt(s.noEventLine, ctx);
    var c = Object.assign({}, ctx, { moment: moment, scene: scene, promise: promise, closing: closing, eventLine: eventLine });
    var text = fmt(s.text, c);
    var parts = [
      { label: s.partLabels[0], text: moment },
      { label: s.partLabels[1], text: scene },
      { label: s.partLabels[2], text: promise },
      { label: s.partLabels[3], text: closing }
    ];
    return { code: code, text: text, parts: parts, full: text + '\n\n' + code };
  }

  GS.generate = function (profile, lang, spins) {
    lang = GS.PACKS[lang] ? lang : 'ko';
    var ind = GS.getIndustry(profile && profile.industry);
    var pack = GS.PACKS[lang];
    var ctx = buildCtx(profile, ind, lang, pack);
    var sp = spins || {};
    var base = hashStr([
      lang, ctx.name, ctx.area, ctx.tone, ctx.story, ctx.hls.join(','), ctx.event, ind.key
    ].join('|'));
    return {
      lang: lang,
      ctx: ctx,
      industry: ind,
      baseHash: base,
      story: genStory(pack, ctx, sp.story || 0),
      banner: genBanner(pack, ctx, sp.banner || 0),
      naver: genNaver(pack, ctx, sp.naver || 0, ind),
      social: genSocial(pack, ctx, sp.social || 0, ind),
      menu: genMenu(pack, ctx, sp.menu || 0),
      seed: genSeed(pack, ctx, sp.seed || 0, base)
    };
  };

  GS.fmt = fmt;
  GS.josa = josa;
  GS.hashStr = hashStr;
})();
