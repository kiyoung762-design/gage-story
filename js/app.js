/* 가게스토리 v2 — 화면 동작 (입력 · 6종 렌더 · 복사 · 저장함 · 포스터 · 인쇄) */
(function () {
  'use strict';
  var GS = window.GS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var KEYS = {
    profile: 'gage-story.profile.v2',
    saved: 'gage-story.saved.v1',
    lang: 'gage-story.lang.v1',
    poster: 'gage-story.poster.v2'
  };
  var POSTER_TPL = ['retro', 'classic', 'dark', 'white'];
  var TPL_KEY = {
    retro: 'poster.tplRetro',
    classic: 'poster.tplClassic',
    dark: 'poster.tplDark',
    white: 'poster.tplWhite'
  };
  var TONE_MIGRATE = { fun: 'naughty', premium: 'fact' };
  var COPY_LABEL = { ko: '복사', en: 'Copy', ja: 'コピー' };
  var COPIED_LABEL = { ko: '✓ 복사됨', en: '✓ Copied', ja: '✓ コピー済' };
  var SPIN_KEYS = ['sign', 'story', 'board', 'promise', 'insta', 'local'];

  function zeroSpins() {
    return { sign: 0, story: 0, board: 0, promise: 0, insta: 0, local: 0 };
  }

  var state = {
    lang: 'ko',
    profile: null,
    spins: zeroSpins(),
    posterTpl: 'retro',
    saved: [],
    result: null,
    copyMap: {},
    flash: null
  };

  function lsGet(k, d) {
    try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); }
    catch (e) { return d; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function t(key) { return GS.t(state.lang, key); }

  function normalizeProfile(p, lang) {
    var s = GS.SAMPLES[lang] || GS.SAMPLES.ko;
    p = p || {};
    var ind = GS.getIndustry(p.industry || s.industry);
    var h = Array.isArray(p.highlights) ? p.highlights : [];
    var tone = p.tone;
    if (TONE_MIGRATE[tone]) tone = TONE_MIGRATE[tone];
    if (GS.TONES.indexOf(tone) === -1) tone = (GS.TONES.indexOf(s.tone) !== -1 ? s.tone : 'naughty');
    return {
      industry: ind.key,
      name: typeof p.name === 'string' ? p.name.slice(0, 24) : '',
      area: typeof p.area === 'string' ? p.area.slice(0, 30) : '',
      year: typeof p.year === 'string' ? p.year.slice(0, 30) : '',
      career: typeof p.career === 'string' ? p.career.slice(0, 30) : '',
      story: typeof p.story === 'string' ? p.story.slice(0, 240) : '',
      highlights: [
        String(h[0] || '').slice(0, 24),
        String(h[1] || '').slice(0, 24),
        String(h[2] || '').slice(0, 24)
      ],
      event: typeof p.event === 'string' ? p.event.slice(0, 40) : '',
      tone: tone
    };
  }
  function samplePresets(lang) { return GS.SAMPLE_PRESETS[lang] || GS.SAMPLE_PRESETS.ko; }
  function sampleProfile(lang, idx) {
    var arr = samplePresets(lang);
    var raw = arr[idx || 0] || GS.SAMPLES[lang] || GS.SAMPLES.ko;
    return normalizeProfile(raw, lang);
  }
  function profileKey(p, lang) { return JSON.stringify(normalizeProfile(p, lang)); }
  function findSampleIndex(p, lang) {
    var arr = samplePresets(lang);
    var k = profileKey(p, lang);
    for (var i = 0; i < arr.length; i++) {
      if (profileKey(arr[i], lang) === k) return i;
    }
    return -1;
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1800);
  }

  /* ---------- 복사 ---------- */
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text) {
    if (!text) return;
    var fail = function () { showToast(t('toast.copyFail')); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(t('res.copied')); }, function () {
        if (fallbackCopy(text)) showToast(t('res.copied')); else fail();
      });
    } else {
      if (fallbackCopy(text)) showToast(t('res.copied')); else fail();
    }
  }

  /* ---------- 폼 ---------- */
  function renderIndustries() {
    var grid = $('#industryGrid');
    if (!grid) return;
    grid.innerHTML = GS.INDUSTRIES.map(function (ind) {
      var on = ind.key === state.profile.industry;
      return '<button type="button" class="ind-chip' + (on ? ' on' : '') + '" data-ind="' + ind.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="ind-emoji" aria-hidden="true">' + ind.emoji + '</span>' +
        '<span class="ind-label">' + esc(ind.label[state.lang]) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderTones() {
    var row = $('#toneRow');
    if (!row) return;
    var meta = GS.TONE_META[state.lang] || GS.TONE_META.ko;
    row.innerHTML = GS.TONES.map(function (k) {
      var m = meta[k];
      var on = state.profile.tone === k;
      return '<button type="button" class="tone-chip' + (on ? ' on' : '') + '" data-tone="' + k + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="tone-emoji" aria-hidden="true">' + m.emoji + '</span>' +
        '<span class="tone-name">' + esc(m.name) + '</span>' +
        '<span class="tone-desc">' + esc(m.desc) + '</span>' +
        '</button>';
    }).join('');
  }

  function renderSampleChips() {
    var idx = findSampleIndex(state.profile, state.lang);
    $$('#sampleRow .sample-chip').forEach(function (b) {
      var i = parseInt(b.getAttribute('data-sample'), 10);
      var on = i === idx;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function syncForm() {
    var p = state.profile;
    var set = function (id, v) { var el = document.getElementById(id); if (el && el.value !== v) el.value = v; };
    set('fName', p.name);
    set('fArea', p.area);
    set('fYear', p.year);
    set('fCareer', p.career);
    set('fStory', p.story);
    set('fHl1', p.highlights[0]);
    set('fHl2', p.highlights[1]);
    set('fHl3', p.highlights[2]);
    set('fEvent', p.event);
    renderSampleChips();
  }

  function readFormIntoState() {
    state.profile = normalizeProfile({
      industry: state.profile.industry,
      name: $('#fName').value,
      area: $('#fArea').value,
      year: $('#fYear').value,
      career: $('#fCareer').value,
      story: $('#fStory').value,
      highlights: [$('#fHl1').value, $('#fHl2').value, $('#fHl3').value],
      event: $('#fEvent').value,
      tone: state.profile.tone
    }, state.lang);
    lsSet(KEYS.profile, state.profile);
    renderSampleChips();
  }

  var renderTimer = null;
  function scheduleRender() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(function () { renderAllResults(false); }, 160);
  }

  /* ---------- 결과 카드 ---------- */
  function copyBtn(key, label) {
    return '<button type="button" class="copy-btn" data-copy="' + key + '">' +
      '<span class="copy-ic" aria-hidden="true">⧉</span><span class="copy-tx">' + esc(label || COPY_LABEL[state.lang]) + '</span></button>';
  }

  function cardShell(key, num, bodyHtml) {
    var fl = state.flash;
    var flashCls = (fl === 'all' || fl === key) ? ' flash' : '';
    return '<article class="card' + flashCls + '" data-card="' + key + '" aria-labelledby="ct-' + key + '">' +
      '<header class="card-head">' +
        '<div class="card-title-wrap">' +
          '<span class="num" aria-hidden="true">' + num + '</span>' +
          '<div class="card-title-tx">' +
            '<h3 class="card-title" id="ct-' + key + '">' + esc(t('card' + num + '.title')) + '</h3>' +
            '<p class="card-sub">' + esc(t('card' + num + '.sub')) + '</p>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="regen-btn" data-regen="' + key + '" aria-label="' + esc(t('res.regen')) + '">' +
          '<span class="regen-ic" aria-hidden="true">↻</span><span class="regen-tx">' + esc(t('res.regen')) + '</span>' +
        '</button>' +
      '</header>' +
      bodyHtml +
    '</article>';
  }

  function subLabel(text, copyKey) {
    return '<div class="sub-label"><span>' + esc(text) + '</span>' + (copyKey ? copyBtn(copyKey) : '') + '</div>';
  }

  function cardsHtml(r) {
    var lang = state.lang;
    var ctx = r.ctx;
    var html = [];
    var tm = (GS.TONE_META[lang] || GS.TONE_META.ko)[ctx.tone] || GS.TONE_META.ko.naughty;

    /* ① 간판 · 선언 한 줄 */
    var sg = r.sign;
    state.copyMap.signMain = sg.main;
    state.copyMap.signSub = sg.sub;
    sg.alts.forEach(function (a, i) { state.copyMap['signAlt:' + i] = a; });
    var stampBits = '';
    if (sg.stampYear) stampBits += '<span class="stamp stamp-year">' + esc(sg.stampYear) + '</span>';
    if (sg.stampCareer) stampBits += '<span class="stamp stamp-career">' + esc(sg.stampCareer) + '</span>';
    var altRows = sg.alts.map(function (h, i) {
      return '<li class="headline-row">' +
        '<span class="hl-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="hl-tx">' + esc(h) + '</span>' +
        copyBtn('signAlt:' + i, COPY_LABEL[lang]) +
      '</li>';
    }).join('');
    var signBody =
      '<div class="sign-hero">' +
        '<div class="sign-top">' +
          '<span class="sign-tone">' + esc(tm.emoji + ' ' + tm.name) + '</span>' +
          (stampBits ? '<span class="sign-stamps">' + stampBits + '</span>' : '') +
        '</div>' +
        '<div class="sign-kicker">' + esc(t('card1.kicker')) + '</div>' +
        '<b class="sign-main">' + esc(sg.main) + '</b>' +
        '<p class="sign-sub">' + esc(sg.sub) + '</p>' +
        '<div class="sign-copy-row">' + copyBtn('signMain', t('card1.copyMain')) + copyBtn('signSub', t('card1.copySub')) + '</div>' +
      '</div>' +
      subLabel(t('card1.alts')) +
      '<ul class="headline-list">' + altRows + '</ul>';
    html.push(cardShell('sign', 1, signBody));

    /* ② 탄생 비화 */
    state.copyMap.story = r.story.full;
    var metaChips = '';
    if (ctx.year) metaChips += '<span class="meta-chip">📅 ' + esc(ctx.year) + '</span>';
    if (ctx.careerBadge) metaChips += '<span class="meta-chip">🏅 ' + esc(ctx.careerBadge) + '</span>';
    var storyBody =
      (metaChips ? '<div class="story-meta">' + metaChips + '</div>' : '') +
      '<div class="story-block">' +
        '<h4 class="story-title">' + esc(r.story.title) + '</h4>' +
        '<div class="story-text">' + r.story.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
        '<p class="story-sign">' + esc(r.story.signoff) + '</p>' +
      '</div>' +
      '<div class="card-foot">' +
        copyBtn('story') +
        '<button type="button" class="link-btn go-poster" data-goto="poster">' + esc(t('card2.poster')) + '</button>' +
      '</div>';
    html.push(cardShell('story', 2, storyBody));

    /* ③ 벽보 · 메뉴판 한 줄 */
    state.copyMap.boardWall = r.board.wall;
    r.board.lines.forEach(function (l, i) { state.copyMap['boardLine:' + i] = l; });
    var menuRows = r.board.lines.map(function (line, i) {
      return '<li class="menu-row">' +
        '<span class="menu-emoji" aria-hidden="true">' + r.industry.emoji + '</span>' +
        '<span class="menu-tx">' + esc(line) + '</span>' +
        copyBtn('boardLine:' + i, COPY_LABEL[lang]) +
      '</li>';
    }).join('');
    var boardBody =
      '<div class="board-wall">' +
        '<span class="bw-quote" aria-hidden="true">“</span>' +
        '<p class="bw-tx">' + esc(r.board.wall) + '</p>' +
        '<div class="bw-foot">' + copyBtn('boardWall', COPY_LABEL[lang]) + '</div>' +
      '</div>' +
      subLabel(t('card3.menu')) +
      '<ul class="menu-list">' + menuRows + '</ul>';
    html.push(cardShell('board', 3, boardBody));

    /* ④ 손님께 드리는 약속 */
    var pr = r.promise;
    state.copyMap.promiseGreet = pr.greeting;
    state.copyMap.promiseAll = pr.title + '\n' + pr.items.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n') + '\n\n' + pr.greeting;
    var promiseRows = pr.items.map(function (item, i) {
      return '<li class="promise-row">' +
        '<span class="pr-num" aria-hidden="true">✓</span>' +
        '<span class="pr-tx">' + esc(item) + '</span>' +
      '</li>';
    }).join('');
    var promiseBody =
      '<p class="promise-title">' + esc(pr.title) + '</p>' +
      '<ul class="promise-list">' + promiseRows + '</ul>' +
      subLabel(t('card4.greet'), 'promiseGreet') +
      '<div class="greet-box"><p class="greet-tx">' + esc(pr.greeting) + '</p></div>' +
      '<div class="card-foot">' + copyBtn('promiseAll') + '</div>';
    html.push(cardShell('promise', 4, promiseBody));

    /* ⑤ 인스타 · SNS 캡션 */
    var ins = r.insta;
    state.copyMap.insta = ins.caption;
    state.copyMap.hashtags = ins.hashtags;
    var instaBody =
      subLabel(t('card5.caption'), 'insta') +
      '<div class="plain-text plain-box">' + esc(ins.caption) + '</div>' +
      subLabel(t('card5.tags'), 'hashtags') +
      '<p class="tag-box">' + esc(ins.hashtags) + '</p>';
    html.push(cardShell('insta', 5, instaBody));

    /* ⑥ 당근 · 배달앱 소개글 */
    var lo = r.local;
    state.copyMap.danggeun = lo.danggeun;
    state.copyMap.delivery = lo.delivery;
    state.copyMap.localKw = lo.keywordLine;
    var kwChips = lo.keywords.map(function (k) { return '<span class="kw-chip">' + esc(k) + '</span>'; }).join('');
    var localBody =
      subLabel(t('card6.dg'), 'danggeun') +
      '<div class="plain-text plain-box">' + esc(lo.danggeun) + '</div>' +
      subLabel(t('card6.delivery'), 'delivery') +
      '<div class="plain-text plain-box">' + esc(lo.delivery) + '</div>' +
      subLabel(t('card6.kw'), 'localKw') +
      '<div class="kw-row">' + kwChips + '</div>';
    html.push(cardShell('local', 6, localBody));

    return html.join('');
  }

  function updateHeroDecl(r) {
    var ctx = r.ctx, sg = r.sign;
    var tm = (GS.TONE_META[state.lang] || GS.TONE_META.ko)[ctx.tone] || GS.TONE_META.ko.naughty;
    var toneEl = $('#heroDeclTone'), yEl = $('#heroDeclYear'), cEl = $('#heroDeclCareer'), mEl = $('#heroDeclMain'), sEl = $('#heroDeclSub');
    if (toneEl) toneEl.textContent = tm.emoji + ' ' + tm.name;
    if (yEl) { yEl.textContent = ctx.yearStamp || ctx.year || ''; yEl.style.display = (ctx.yearStamp || ctx.year) ? '' : 'none'; }
    if (cEl) { cEl.textContent = ctx.careerBadge || ''; cEl.style.display = ctx.careerBadge ? '' : 'none'; }
    if (mEl) mEl.textContent = sg.main || '';
    if (sEl) sEl.textContent = sg.sub || '';
  }

  function renderAllResults(initial) {
    state.result = GS.generate(state.profile, state.lang, state.spins);
    state.copyMap = {};
    var list = $('#resultsList');
    if (list) list.innerHTML = cardsHtml(state.result);
    updateHeroDecl(state.result);
    state.flash = null;
    if (!initial) {
      var fl = $$('.card.flash');
      fl.forEach(function (c) { c.classList.remove('flash'); });
    }
    renderPoster();
  }

  /* ---------- 포스터 ---------- */
  function renderTpl() {
    var row = $('#tplRow');
    if (!row) return;
    row.innerHTML = POSTER_TPL.map(function (tp) {
      var on = state.posterTpl === tp;
      return '<button type="button" class="tpl-chip' + (on ? ' on' : '') + '" data-tpl="' + tp + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="tpl-swatch sw-' + tp + '" aria-hidden="true"></span>' +
        '<span class="tpl-name">' + esc(t(TPL_KEY[tp])) + '</span>' +
        '</button>';
    }).join('');
  }

  function storyExcerpt(r, tpl) {
    var base = state.lang === 'ko' ? 430 : (state.lang === 'ja' ? 340 : 540);
    var limit = tpl === 'retro' ? Math.round(base * 0.72) : base;
    var text = r.story.paragraphs.join('\n');
    if (text.length > limit) {
      var cut = text.slice(0, limit);
      var m = cut.match(/^[\s\S]*[.!?。！？]/);
      if (m && m[0].length > 60) cut = m[0];
      text = cut.replace(/[\s,;:·]+$/, '') + (state.lang === 'ja' ? '…' : ' …');
    }
    return text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function charLen(s) {
    return Array.from ? Array.from(String(s || '')).length : String(s || '').length;
  }

  function posterHtml(r) {
    var ctx = r.ctx, sg = r.sign;
    var tpl = state.posterTpl;
    var paras = storyExcerpt(r, tpl);
    var hls = ctx.hls.slice(0, 3);
    var hlHtml = hls.length ? '<ul class="p-hl">' + hls.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '';
    var evHtml = ctx.event ? '<div class="p-event"><span>' + esc(t('poster.eventRibbon')) + '</span><b>' + esc(ctx.event) + '</b></div>' : '';
    var eyebrow = [ctx.area, ctx.label].filter(Boolean).join(' · ');
    var nmLen = charLen(ctx.name);
    var nmCls = nmLen > 12 ? ' p-name-xs' : (nmLen > 6 ? ' p-name-sm' : '');
    var declLen = charLen(sg.main);
    var declCls = declLen > 24 ? ' p-decl-xs' : (declLen > 15 ? ' p-decl-md' : (declLen > 9 ? ' p-decl-sm' : ''));

    var badges = '';
    if (ctx.yearStamp) badges += '<span class="p-badge p-badge-year">' + esc(ctx.yearStamp) + '</span>';
    if (ctx.careerBadge) badges += '<span class="p-badge p-badge-career">' + esc(ctx.careerBadge) + '</span>';

    return '<div class="poster tpl-' + tpl + '">' +
      '<div class="p-inner">' +
        '<div class="p-eyebrow">' + esc(eyebrow) + '</div>' +
        '<div class="p-name' + nmCls + '">' + esc(ctx.name) + '</div>' +
        (badges ? '<div class="p-badges">' + badges + '</div>' : '') +
        '<div class="p-rule" aria-hidden="true"><i></i><span>◆</span><i></i></div>' +
        '<div class="p-decl' + declCls + '">' + esc(sg.main) + '</div>' +
        (sg.sub ? '<div class="p-sub">' + esc(sg.sub) + '</div>' : '') +
        '<div class="p-story">' + paras.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
        hlHtml +
        evHtml +
        '<div class="p-foot"><span class="p-mark">GAGE STORY</span><span class="p-sign">' + esc(ctx.name) + ' · ' + esc(ctx.area) + '</span></div>' +
      '</div>' +
    '</div>';
  }

  function fitPoster() {
    var frame = $('#posterFrame');
    var canvas = $('#posterCanvas');
    if (!frame || !canvas) return;
    var w = frame.clientWidth;
    if (!w) return;
    var k = w / 794;
    canvas.style.transform = 'scale(' + k + ')';
    frame.style.height = Math.round(1123 * k) + 'px';
  }

  function renderPoster() {
    if (!state.result) return;
    var canvas = $('#posterCanvas');
    if (!canvas) return;
    canvas.innerHTML = posterHtml(state.result);
    fitPoster();
  }

  function clonePosterForPrint() {
    var canvas = $('#posterCanvas');
    var pp = $('#posterPrint');
    if (!canvas || !pp || !canvas.firstElementChild) return;
    pp.innerHTML = '';
    pp.appendChild(canvas.firstElementChild.cloneNode(true));
  }

  /* ---------- 저장함 ---------- */
  function renderSaved() {
    var list = $('#savedList');
    var count = $('#savedCount');
    if (count) count.textContent = String(state.saved.length);
    if (!list) return;
    var lang = state.lang;
    if (!state.saved.length) {
      list.innerHTML = '<p class="saved-empty">' + esc(t('saved.empty')) + '</p>';
      return;
    }
    list.innerHTML = state.saved.map(function (it, idx) {
      var ind = GS.getIndustry(it.industry);
      var toneKey = TONE_MIGRATE[it.tone] || it.tone;
      var meta = (GS.TONE_META[lang] || GS.TONE_META.ko)[toneKey] || GS.TONE_META[lang].naughty;
      var d = new Date(it.savedAt || Date.now());
      var dateStr = d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0');
      return '<div class="saved-item">' +
        '<div class="saved-info">' +
          '<span class="saved-emoji" aria-hidden="true">' + ind.emoji + '</span>' +
          '<div class="saved-tx">' +
            '<b>' + esc(it.name || '—') + '</b>' +
            '<span>' + esc(ind.label[lang]) + (it.area ? ' · ' + esc(it.area) : '') + '</span>' +
            '<small>' + esc(meta.name) + ' · ' + dateStr + '</small>' +
          '</div>' +
        '</div>' +
        '<div class="saved-btns">' +
          '<button type="button" class="btn btn-sm btn-primary" data-saved-load="' + idx + '">' + esc(t('saved.load')) + '</button>' +
          '<button type="button" class="btn btn-sm btn-ghost" data-saved-del="' + idx + '" aria-label="' + esc(t('saved.del')) + '" title="' + esc(t('saved.del')) + '">✕</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  function saveCurrent() {
    readFormIntoState();
    var p = normalizeProfile(state.profile, state.lang);
    var found = -1;
    for (var i = 0; i < state.saved.length; i++) {
      var it = state.saved[i];
      if (it.name === p.name && it.area === p.area && it.industry === p.industry) { found = i; break; }
    }
    var item = Object.assign({}, p, { posterTpl: state.posterTpl, savedAt: Date.now() });
    if (found >= 0) state.saved[found] = item; else state.saved.unshift(item);
    state.saved = state.saved.slice(0, 30);
    lsSet(KEYS.saved, state.saved);
    renderSaved();
    showToast(t('saved.saved'));
  }

  function loadSaved(idx) {
    var it = state.saved[idx];
    if (!it) return;
    state.profile = normalizeProfile(it, state.lang);
    if (POSTER_TPL.indexOf(it.posterTpl) !== -1) state.posterTpl = it.posterTpl;
    state.spins = zeroSpins();
    lsSet(KEYS.profile, state.profile);
    lsSet(KEYS.poster, state.posterTpl);
    syncForm(); renderIndustries(); renderTones(); renderTpl();
    state.flash = 'all';
    renderAllResults(false);
    showToast(t('saved.loaded'));
    var target = $('#resultsSection');
    if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function deleteSaved(idx) {
    if (!state.saved[idx]) return;
    state.saved.splice(idx, 1);
    lsSet(KEYS.saved, state.saved);
    renderSaved();
    showToast(t('saved.deleted'));
  }

  /* ---------- 언어 ---------- */
  function applyLang() {
    var lang = state.lang;
    document.documentElement.lang = lang;
    document.title = t('meta.title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('meta.desc'));
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    var lb = $('#langBtn');
    if (lb) lb.textContent = GS.LANG_LABEL[lang];
  }

  function cycleLang() {
    var prev = state.lang;
    var idx = GS.LANGS.indexOf(prev);
    var next = GS.LANGS[(idx + 1) % GS.LANGS.length];
    var sampleIdx = findSampleIndex(state.profile, prev);
    state.lang = next;
    lsSet(KEYS.lang, next);
    if (sampleIdx !== -1) state.profile = sampleProfile(next, sampleIdx);
    state.spins = zeroSpins();
    applyLang();
    renderIndustries();
    renderTones();
    syncForm();
    renderTpl();
    renderSaved();
    renderAllResults(false);
    lsSet(KEYS.profile, state.profile);
  }

  /* ---------- 이벤트 ---------- */
  function bindEvents() {
    ['fName', 'fArea', 'fYear', 'fCareer', 'fStory', 'fHl1', 'fHl2', 'fHl3', 'fEvent'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function () { readFormIntoState(); scheduleRender(); });
    });

    document.addEventListener('click', function (e) {
      var el = e.target;
      if (!el || !el.closest) return;

      var cb = el.closest('[data-copy]');
      if (cb) {
        copyText(state.copyMap[cb.getAttribute('data-copy')] || '');
        var tx = cb.querySelector('.copy-tx');
        if (tx) {
          var orig = tx.textContent;
          tx.textContent = COPIED_LABEL[state.lang];
          setTimeout(function () { if (tx) tx.textContent = orig; }, 1300);
        }
        return;
      }

      var rb = el.closest('[data-regen]');
      if (rb) {
        var k = rb.getAttribute('data-regen');
        state.spins[k] = (state.spins[k] || 0) + 1;
        state.flash = k;
        renderAllResults(false);
        return;
      }

      var sb2 = el.closest('[data-sample]');
      if (sb2) {
        var si = parseInt(sb2.getAttribute('data-sample'), 10) || 0;
        state.profile = sampleProfile(state.lang, si);
        state.spins = zeroSpins();
        lsSet(KEYS.profile, state.profile);
        syncForm(); renderIndustries(); renderTones();
        state.flash = 'all';
        renderAllResults(false);
        return;
      }

      var ib = el.closest('[data-ind]');
      if (ib) {
        state.profile.industry = GS.getIndustry(ib.getAttribute('data-ind')).key;
        lsSet(KEYS.profile, state.profile);
        renderIndustries();
        renderSampleChips();
        scheduleRender();
        return;
      }

      var tb = el.closest('[data-tone]');
      if (tb) {
        state.profile.tone = tb.getAttribute('data-tone');
        lsSet(KEYS.profile, state.profile);
        renderTones();
        renderSampleChips();
        state.flash = 'all';
        renderAllResults(false);
        return;
      }

      var gb = el.closest('[data-goto]');
      if (gb) {
        var target = gb.getAttribute('data-goto') === 'poster' ? $('#posterSection') : null;
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      var tp = el.closest('[data-tpl]');
      if (tp) {
        state.posterTpl = tp.getAttribute('data-tpl');
        lsSet(KEYS.poster, state.posterTpl);
        renderTpl();
        renderPoster();
        return;
      }

      var sl = el.closest('[data-saved-load]');
      if (sl) { loadSaved(parseInt(sl.getAttribute('data-saved-load'), 10)); return; }

      var sd = el.closest('[data-saved-del]');
      if (sd) { deleteSaved(parseInt(sd.getAttribute('data-saved-del'), 10)); return; }
    });

    $('#btnGenerate').addEventListener('click', function () {
      readFormIntoState();
      clearTimeout(renderTimer);
      state.flash = 'all';
      renderAllResults(false);
      var target = $('#resultsSection');
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#btnShuffle').addEventListener('click', function () {
      readFormIntoState();
      clearTimeout(renderTimer);
      SPIN_KEYS.forEach(function (k) { state.spins[k] = (state.spins[k] || 0) + 1; });
      state.flash = 'all';
      renderAllResults(false);
    });

    $('#btnSample').addEventListener('click', function () {
      state.profile = sampleProfile(state.lang, 0);
      state.spins = zeroSpins();
      lsSet(KEYS.profile, state.profile);
      syncForm(); renderIndustries(); renderTones();
      state.flash = 'all';
      renderAllResults(false);
    });

    $('#btnSave').addEventListener('click', saveCurrent);

    $('#savedBtn').addEventListener('click', function () {
      var target = $('#savedSection');
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#langBtn').addEventListener('click', cycleLang);

    $('#btnPrint').addEventListener('click', function () {
      clonePosterForPrint();
      clearTimeout(renderTimer);
      if (state.profile) {
        state.result = GS.generate(state.profile, state.lang, state.spins);
        clonePosterForPrint();
      }
      try { window.print(); } catch (e) {}
    });

    window.addEventListener('resize', fitPoster);
    window.addEventListener('orientationchange', function () { setTimeout(fitPoster, 200); });
    window.addEventListener('beforeprint', clonePosterForPrint);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { fitPoster(); }).catch(function () {});
    }
  }

  /* ---------- 시작 ---------- */
  function init() {
    var savedLang = lsGet(KEYS.lang, null);
    state.lang = GS.LANGS.indexOf(savedLang) !== -1 ? savedLang : 'ko';

    var tpl = lsGet(KEYS.poster, 'retro');
    state.posterTpl = POSTER_TPL.indexOf(tpl) !== -1 ? tpl : 'retro';

    var saved = lsGet(KEYS.saved, []);
    state.saved = Array.isArray(saved) ? saved : [];

    var stored = lsGet(KEYS.profile, null);
    state.profile = stored ? normalizeProfile(stored, state.lang) : sampleProfile(state.lang, 0);

    bindEvents();
    applyLang();
    renderIndustries();
    renderTones();
    syncForm();
    renderTpl();
    renderSaved();
    renderAllResults(true);
    fitPoster();
    setTimeout(fitPoster, 120);
    setTimeout(fitPoster, 600);

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
