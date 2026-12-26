/* 가게스토리 — 화면 동작 (입력 · 6종 렌더 · 복사 · 저장함 · 포스터 · 인쇄) */
(function () {
  'use strict';
  var GS = window.GS;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var KEYS = {
    profile: 'gage-story.profile.v1',
    saved: 'gage-story.saved.v1',
    lang: 'gage-story.lang.v1',
    poster: 'gage-story.poster.v1'
  };
  var POSTER_TPL = ['classic', 'dark', 'white'];
  var COPY_LABEL = { ko: '복사', en: 'Copy', ja: 'コピー' };
  var COPIED_LABEL = { ko: '✓ 복사됨', en: '✓ Copied', ja: '✓ コピー済' };

  var state = {
    lang: 'ko',
    profile: null,
    spins: { story: 0, banner: 0, naver: 0, social: 0, menu: 0, seed: 0 },
    posterTpl: 'classic',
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
    return {
      industry: ind.key,
      name: typeof p.name === 'string' ? p.name.slice(0, 24) : '',
      area: typeof p.area === 'string' ? p.area.slice(0, 30) : '',
      story: typeof p.story === 'string' ? p.story.slice(0, 220) : '',
      highlights: [
        String(h[0] || '').slice(0, 24),
        String(h[1] || '').slice(0, 24),
        String(h[2] || '').slice(0, 24)
      ],
      event: typeof p.event === 'string' ? p.event.slice(0, 45) : '',
      tone: GS.TONES.indexOf(p.tone) !== -1 ? p.tone : s.tone
    };
  }
  function sampleProfile(lang) { return normalizeProfile(GS.SAMPLES[lang] || GS.SAMPLES.ko, lang); }
  function profileKey(p, lang) { return JSON.stringify(normalizeProfile(p, lang)); }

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
    var meta = GS.TONE_META[state.lang];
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

  function syncForm() {
    var p = state.profile;
    var set = function (id, v) { var el = document.getElementById(id); if (el && el.value !== v) el.value = v; };
    set('fName', p.name);
    set('fArea', p.area);
    set('fStory', p.story);
    set('fHl1', p.highlights[0]);
    set('fHl2', p.highlights[1]);
    set('fHl3', p.highlights[2]);
    set('fEvent', p.event);
  }

  function readFormIntoState() {
    state.profile = normalizeProfile({
      industry: state.profile.industry,
      name: $('#fName').value,
      area: $('#fArea').value,
      story: $('#fStory').value,
      highlights: [$('#fHl1').value, $('#fHl2').value, $('#fHl3').value],
      event: $('#fEvent').value,
      tone: state.profile.tone
    }, state.lang);
    lsSet(KEYS.profile, state.profile);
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
    var html = [];

    /* ① 우리 가게 이야기 */
    state.copyMap.story = r.story.full;
    var storyBody = '<div class="story-block">' +
      '<h4 class="story-title">' + esc(r.story.title) + '</h4>' +
      '<div class="story-text">' + r.story.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<p class="story-sign">' + esc(r.story.signoff) + '</p>' +
    '</div>' +
    '<div class="card-foot">' +
      copyBtn('story') +
      '<button type="button" class="link-btn go-poster" data-goto="poster">' + esc(t('card1.poster')) + '</button>' +
    '</div>';
    html.push(cardShell('story', 1, storyBody));

    /* ② 현수막 · 전단지 카피 */
    var b = r.banner;
    b.headlines.forEach(function (h, i) { state.copyMap['headline:' + i] = h; });
    state.copyMap.bannerSub = b.sub;
    var hlRows = b.headlines.map(function (h, i) {
      return '<li class="headline-row">' +
        '<span class="hl-num" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="hl-tx">' + esc(h) + '</span>' +
        copyBtn('headline:' + i, COPY_LABEL[lang]) +
      '</li>';
    }).join('');
    var bannerBody =
      '<div class="banner-preview" aria-label="' + esc(t('card2.preview')) + '">' +
        '<span class="bp-kicker">' + esc(t('card2.preview')) + '</span>' +
        '<b class="bp-main">' + esc(b.headlines[0] || '') + '</b>' +
        '<span class="bp-sub">' + esc(b.sub) + '</span>' +
      '</div>' +
      subLabel(t('card2.headlines')) +
      '<ul class="headline-list">' + hlRows + '</ul>' +
      subLabel(t('card2.subcopy'), 'bannerSub') +
      '<p class="copy-text plain-box">' + esc(b.sub) + '</p>';
    html.push(cardShell('banner', 2, bannerBody));

    /* ③ 네이버 플레이스 소개글 */
    var nv = r.naver;
    state.copyMap.naver = nv.full;
    state.copyMap.naverKw = nv.keywordLine;
    var kwChips = nv.keywords.map(function (k) { return '<span class="kw-chip">' + esc(k) + '</span>'; }).join('');
    var naverBody =
      '<div class="field-label-mini">' + esc(lang === 'ja' ? 'タイトル' : (lang === 'en' ? 'Title' : '제목')) + '</div>' +
      '<p class="naver-title">' + esc(nv.title) + '</p>' +
      '<div class="plain-text plain-box">' + esc(nv.body) + '</div>' +
      subLabel(t('card3.kw'), 'naverKw') +
      '<div class="kw-row">' + kwChips + '</div>' +
      '<div class="card-foot">' + copyBtn('naver') + '</div>';
    html.push(cardShell('naver', 3, naverBody));

    /* ④ 인스타그램 · 당근 첫인사 */
    var so = r.social;
    state.copyMap.insta = so.insta;
    state.copyMap.danggeun = so.danggeun;
    state.copyMap.hashtags = so.hashtags;
    var socialBody =
      subLabel(t('card4.insta'), 'insta') +
      '<div class="plain-text plain-box">' + esc(so.insta) + '</div>' +
      subLabel(t('card4.dg'), 'danggeun') +
      '<div class="plain-text plain-box">' + esc(so.danggeun) + '</div>' +
      subLabel(t('card4.tags'), 'hashtags') +
      '<p class="tag-box">' + esc(so.hashtags) + '</p>';
    html.push(cardShell('social', 4, socialBody));

    /* ⑤ 메뉴판 한 줄 스토리 & 손님 응대 */
    var mn = r.menu;
    var menuRows = mn.lines.map(function (line, i) {
      state.copyMap['menuLine:' + i] = line;
      return '<li class="menu-row">' +
        '<span class="menu-emoji" aria-hidden="true">' + r.industry.emoji + '</span>' +
        '<span class="menu-tx">' + esc(line) + '</span>' +
        copyBtn('menuLine:' + i, COPY_LABEL[lang]) +
      '</li>';
    }).join('');
    var greetRows = mn.greetings.map(function (g, i) {
      state.copyMap['greet:' + i] = g.text;
      return '<li class="greet-row">' +
        '<span class="greet-label">' + esc(g.label) + '</span>' +
        '<span class="greet-tx">' + esc(g.text) + '</span>' +
        copyBtn('greet:' + i, COPY_LABEL[lang]) +
      '</li>';
    }).join('');
    var menuBody =
      subLabel(t('card5.menu')) +
      '<ul class="menu-list">' + menuRows + '</ul>' +
      subLabel(t('card5.greet')) +
      '<ul class="greet-list">' + greetRows + '</ul>';
    html.push(cardShell('menu', 5, menuBody));

    /* ⑥ 시드 스토리 팩토리 */
    var sd = r.seed;
    state.copyMap.seed = sd.text;
    var parts = sd.parts.map(function (pt) {
      return '<div class="part-chip"><span class="part-k">' + esc(pt.label) + '</span><span class="part-v">' + esc(pt.text) + '</span></div>';
    }).join('');
    var seedBody =
      '<div class="seed-head">' +
        '<div class="seed-code-wrap"><span class="seed-code-label">SEED</span><span class="seed-code" id="seedCode">' + esc(sd.code) + '</span></div>' +
        copyBtn('seed') +
      '</div>' +
      '<p class="seed-text">' + esc(sd.text) + '</p>' +
      subLabel(t('card6.parts')) +
      '<div class="part-grid">' + parts + '</div>' +
      '<div class="card-foot">' +
        '<button type="button" class="btn btn-amber-soft" data-regen="seed">' + esc(t('card6.spin')) + '</button>' +
      '</div>' +
      '<p class="seed-note">' + esc(t('card6.note')) + '</p>';
    html.push(cardShell('seed', 6, seedBody));

    return html.join('');
  }

  function renderAllResults(initial) {
    state.result = GS.generate(state.profile, state.lang, state.spins);
    state.copyMap = {};
    var list = $('#resultsList');
    if (list) list.innerHTML = cardsHtml(state.result);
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
      var key = tp === 'classic' ? 'poster.tplClassic' : tp === 'dark' ? 'poster.tplDark' : 'poster.tplWhite';
      var on = state.posterTpl === tp;
      return '<button type="button" class="tpl-chip' + (on ? ' on' : '') + '" data-tpl="' + tp + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="tpl-swatch sw-' + tp + '" aria-hidden="true"></span>' +
        '<span class="tpl-name">' + esc(t(key)) + '</span>' +
        '</button>';
    }).join('');
  }

  function storyExcerpt(r) {
    var limit = state.lang === 'ko' ? 430 : (state.lang === 'ja' ? 340 : 540);
    var text = r.story.paragraphs.join('\n');
    if (text.length > limit) {
      var cut = text.slice(0, limit);
      var m = cut.match(/^[\s\S]*[.!?。！？]/);
      if (m && m[0].length > 60) cut = m[0];
      text = cut.replace(/[\s,;:·]+$/, '') + (state.lang === 'ja' ? '…' : ' …');
    }
    return text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function posterHtml(r) {
    var ctx = r.ctx;
    var paras = storyExcerpt(r);
    var hls = ctx.hls.slice(0, 3);
    var hlHtml = hls.length ? '<ul class="p-hl">' + hls.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '';
    var evHtml = ctx.event ? '<div class="p-event"><span>' + esc(t('poster.eventRibbon')) + '</span><b>' + esc(ctx.event) + '</b></div>' : '';
    var eyebrow = [ctx.area, ctx.label].filter(Boolean).join(' · ');
    var nmLen = Array.from ? Array.from(ctx.name).length : ctx.name.length;
    var nmCls = nmLen > 12 ? ' p-name-xs' : (nmLen > 6 ? ' p-name-sm' : '');
    return '<div class="poster tpl-' + state.posterTpl + '">' +
      '<div class="p-inner">' +
        '<div class="p-orn" aria-hidden="true">✦</div>' +
        '<div class="p-eyebrow">' + esc(eyebrow) + '</div>' +
        '<div class="p-name' + nmCls + '">' + esc(ctx.name) + '</div>' +
        '<div class="p-rule" aria-hidden="true"><i></i><span>◆</span><i></i></div>' +
        '<div class="p-headline">' + esc(r.banner.headlines[0] || '') + '</div>' +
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
      var meta = (GS.TONE_META[lang] || GS.TONE_META.ko)[it.tone] || GS.TONE_META[lang].warm;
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
    var wasSample = profileKey(state.profile, prev) === profileKey(GS.SAMPLES[prev], prev);
    state.lang = next;
    lsSet(KEYS.lang, next);
    if (wasSample) state.profile = sampleProfile(next);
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
    // 입력 → 실시간 반영
    ['fName', 'fArea', 'fStory', 'fHl1', 'fHl2', 'fHl3', 'fEvent'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function () { readFormIntoState(); scheduleRender(); });
    });

    // 클릭 위임
    document.addEventListener('click', function (e) {
      var el = e.target;
      if (!el || !el.closest) return;

      var cb = el.closest('[data-copy]');
      if (cb) {
        copyText(state.copyMap[cb.getAttribute('data-copy')] || '');
        var tx = cb.querySelector('.copy-tx');
        if (tx) {
          tx.textContent = COPIED_LABEL[state.lang];
          setTimeout(function () { if (tx) tx.textContent = COPY_LABEL[state.lang]; }, 1300);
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

      var ib = el.closest('[data-ind]');
      if (ib) {
        state.profile.industry = GS.getIndustry(ib.getAttribute('data-ind')).key;
        lsSet(KEYS.profile, state.profile);
        renderIndustries();
        scheduleRender();
        return;
      }

      var tb = el.closest('[data-tone]');
      if (tb) {
        state.profile.tone = tb.getAttribute('data-tone');
        lsSet(KEYS.profile, state.profile);
        renderTones();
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

      var sb = el.closest('[data-saved-load]');
      if (sb) { loadSaved(parseInt(sb.getAttribute('data-saved-load'), 10)); return; }

      var db = el.closest('[data-saved-del]');
      if (db) { deleteSaved(parseInt(db.getAttribute('data-saved-del'), 10)); return; }
    });

    $('#btnGenerate').addEventListener('click', function () {
      readFormIntoState();
      clearTimeout(renderTimer);
      state.flash = 'all';
      renderAllResults(false);
      var target = $('#resultsSection');
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('#btnSample').addEventListener('click', function () {
      state.profile = sampleProfile(state.lang);
      state.spins = { story: 0, banner: 0, naver: 0, social: 0, menu: 0, seed: 0 };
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

    var tpl = lsGet(KEYS.poster, 'classic');
    state.posterTpl = POSTER_TPL.indexOf(tpl) !== -1 ? tpl : 'classic';

    var saved = lsGet(KEYS.saved, []);
    state.saved = Array.isArray(saved) ? saved : [];

    var stored = lsGet(KEYS.profile, null);
    state.profile = stored ? normalizeProfile(stored, state.lang) : sampleProfile(state.lang);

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
