#!/usr/bin/env python3
"""가게스토리 v2 검증 — 로컬 서버 + Playwright (모바일 390×844 / 데스크톱 1280×720)
실행: LD_LIBRARY_PATH=/workspace/.sysroot/root/usr/lib/x86_64-linux-gnu python3 tests/verify.py
"""
import os, re, sys, json, threading, functools, http.server
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WS = os.path.dirname(ROOT)
DL = os.path.join(WS, 'downloads')
PORT = 8137
URL = f'http://127.0.0.1:{PORT}/index.html'

RESULTS = []
TEXTS = {}


def check(name, cond, detail=''):
    RESULTS.append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:400]})
    print(('PASS ' if cond else 'FAIL ') + name + ((' — ' + str(detail)[:220]) if detail else ''))
    return bool(cond)


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(Quiet, directory=ROOT)
    httpd = http.server.ThreadingHTTPServer(('127.0.0.1', PORT), handler)
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd


OVERFLOW_JS = """() => {
  const vw = window.innerWidth;
  const de = document.documentElement;
  const bad = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    if (r.right <= vw + 1 && r.left >= -1) return;
    let p = el.parentElement, clipped = false;
    while (p && p !== document.body) {
      const cs = getComputedStyle(p);
      if (cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.overflow === 'hidden') { clipped = true; break; }
      p = p.parentElement;
    }
    if (clipped) return;
    bad.push(el.tagName + '.' + String(el.className || '').slice(0, 40) + ' L' + Math.round(r.left) + ' R' + Math.round(r.right));
  });
  return { vw, sw: de.scrollWidth, cw: de.clientWidth, bw: document.body.scrollWidth, bad: bad.slice(0, 12) };
}"""

FORBIDDEN = ['옛날 옛적', '옛날옛적', '옛날 옛날', '아주 먼 옛날', '옛적에', '호호할머니', '도깨비', '새우깡', '전설의', '옛날에 옛날']

FIT_JS = """() => {
  const inner = document.querySelector('#posterCanvas .p-inner');
  const foot = document.querySelector('#posterCanvas .p-foot');
  if (!inner || !foot) return {ok:false};
  const ir = inner.getBoundingClientRect(), fr = foot.getBoundingClientRect();
  return {sh: inner.scrollHeight, ch: inner.clientHeight, footBottom: Math.round(fr.bottom), innerBottom: Math.round(ir.bottom),
          ok: inner.scrollHeight <= inner.clientHeight + 2 && fr.bottom <= ir.bottom + 1};
}"""

COMBOS_JS = """() => {
  const res = {};
  for (const lang of GS.LANGS) {
    const c = GS.combos(lang);
    res[lang] = { min: c.min, totalSum: c.totalSum, rows: c.rows.length };
  }
  return res;
}"""

SCAN_JS = """() => {
  const bad = ['옛날 옛적','옛날옛적','옛날 옛날','아주 먼 옛날','옛적에','호호할머니','도깨비','새우깡','전설의','옛날에 옛날'];
  const out = {tokens: 0, forbidden: [], sentenceOut: [], count: 0, langs: {} };
  const inds = GS.INDUSTRIES.map(i => i.key);
  for (const lang of GS.LANGS) {
    let n = 0;
    for (const ind of inds) for (const tone of GS.TONES) for (const spin of [0,1,2,3,4,5]) {
      const base = {industry: ind, name: lang==='ko'?'테스트가게':(lang==='en'?'TEST SHOP':'テスト店'), area:'수완동',
        year: lang==='ko'?'2024년 봄':(lang==='en'?'Spring 2024':'2024年春'),
        career: lang==='ko'?'주방 경력 18년':(lang==='en'?'Kitchen 18 years':'厨房18年'),
        story: '', highlights: lang==='ko'?['대표 메뉴 A','대표 메뉴 B','주차 10대']:(lang==='en'?['Signature A','Signature B','Parking 10']:['看板A','看板B','駐車10台']),
        event: '', tone};
      const r = GS.generate(base, lang, {sign:spin, story:spin, board:spin, promise:spin, insta:spin, local:spin});
      const text = [r.sign.main, r.sign.sub, r.sign.alts.join(' '), r.story.full, r.board.wall, r.board.lines.join(' '),
        r.promise.title, r.promise.items.join(' '), r.promise.greeting, r.insta.caption, r.local.full].join('\\n');
      n++; out.count++;
      if (/\\{[a-zA-Z]/.test(text)) out.tokens++;
      for (const w of bad) if (text.includes(w)) out.forbidden.push(lang + ' ' + ind + ' ' + tone + ' ' + spin + ' ' + w);
      if (r.story.sentenceCount < 3 || r.story.sentenceCount > 5) out.sentenceOut.push(lang + ' ' + ind + ' ' + tone + ' ' + spin + '=' + r.story.sentenceCount);
    }
    out.langs[lang] = n;
  }
  return out;
}"""


def overflow_ok(page, label):
    o = page.evaluate(OVERFLOW_JS)
    ok = o['sw'] <= o['cw'] + 1 and not o['bad']
    check(f'overflow 0 — {label}', ok, f"sw={o['sw']} cw={o['cw']} bad={o['bad']}")
    return ok


def new_err_collector(page):
    errs = {'console': [], 'pageerror': [], 'reqfail': []}
    page.on('console', lambda m: errs['console'].append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errs['pageerror'].append(str(e)))
    page.on('requestfailed', lambda r: errs['reqfail'].append(r.url + ' ' + str(r.failure)) if '127.0.0.1' in r.url else None)
    return errs


def dismiss_splash(page):
    page.wait_for_timeout(250)
    try:
        page.click('#splash', timeout=1500)
    except Exception:
        pass
    page.wait_for_timeout(900)
    page.evaluate("() => document.fonts && document.fonts.ready")
    page.wait_for_timeout(250)


def scroll_to(page, sel, offset=58):
    page.evaluate("(a) => { const el=document.querySelector(a.sel); if(!el) return; window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - a.off); }", {'sel': sel, 'off': offset})
    page.wait_for_timeout(250)


def forbidden_in(text):
    return [w for w in FORBIDDEN if w in text]


def sent_count(text):
    return len(re.findall(r'[.!?。！？]', text))


def main():
    httpd = start_server()
    report = {'screens': [], 'texts': TEXTS}
    with sync_playwright() as p:
        browser = p.chromium.launch()

        # ================= 모바일 =================
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2,
                                  is_mobile=True, has_touch=True, locale='ko-KR')
        ctx.grant_permissions(['clipboard-read', 'clipboard-write'], origin=f'http://127.0.0.1:{PORT}')
        page = ctx.new_page()
        errs = new_err_collector(page)
        page.goto(URL, wait_until='load')
        page.wait_for_timeout(500)
        check('splash visible', page.is_visible('#splash .s-bg'))
        dismiss_splash(page)

        # ---------- 첫 진입: 대표 샘플 1호 ----------
        check('title ko', '가게스토리' in page.title(), page.title())
        check('카드 6종', page.locator('#resultsList .card').count() == 6, page.locator('#resultsList .card').count())
        cards = page.locator('#resultsList .card').evaluate_all("els => els.map(e => e.getAttribute('data-card'))")
        check('카드 순서 (sign·story·board·promise·insta·local)', cards == ['sign', 'story', 'board', 'promise', 'insta', 'local'], cards)

        sign_main = page.inner_text('.sign-main')
        sign_sub = page.inner_text('.sign-sub')
        check('샘플1 — 간판 선언 = 안주만 팔겠습니다', sign_main.strip() == '안주만 팔겠습니다', sign_main)
        check('샘플1 — 서브 카피 = 우리 집은 오늘 오픈이지만… 30년', sign_sub.strip() == '우리 집은 오늘 오픈이지만, 우리 식자재 사장님은 30년 되었습니다.', sign_sub)
        check('샘플1 — 연도 도장 EST. 2026', page.inner_text('.sign-stamps .stamp-year').strip() == 'EST. 2026', page.inner_text('.sign-stamps .stamp-year'))
        check('샘플1 — 경력 도장 식자재 30년 내공', page.inner_text('.sign-stamps .stamp-career').strip() == '식자재 30년 내공', page.inner_text('.sign-stamps .stamp-career'))
        check('샘플1 — 톤 배지 😎 능청 노포', '능청 노포' in page.inner_text('.sign-tone'), page.inner_text('.sign-tone'))

        story_text = page.inner_text('.story-block')
        for frag in ['2026년 겨울', '잠자다 맥주집이나 할까 하고 생각했습니다', '가만보니 다른 가게들은 장사가 안 되니 소주값을 내리네 어쩌네 하는데', '호프집만은 그런 이벤트를 안 하더군요', '그래서 탄생했습니다', '우리 집은 오늘 오픈이지만, 우리 식자재 사장님은 30년 되었습니다']:
            check('샘플1 — 탄생 비화 원문 포함: ' + frag[:22], frag in story_text, frag)
        story_body = page.inner_text('.story-text')
        check('샘플1 — 탄생 비화 3~5문장', 3 <= sent_count(story_body.replace('\n', ' ')) <= 5, sent_count(story_body.replace('\n', ' ')))

        check('폼 — 연도 = 2026년 겨울', page.input_value('#fYear') == '2026년 겨울', page.input_value('#fYear'))
        check('폼 — 경력 = 식자재 사장님 30년', page.input_value('#fCareer') == '식자재 사장님 30년', page.input_value('#fCareer'))
        check('톤 칩 4종', page.locator('.tone-chip').count() == 4, page.locator('.tone-chip').count())
        check('기본 톤 = 능청 노포', 'on' in (page.locator('[data-tone="naughty"]').get_attribute('class') or ''), page.locator('[data-tone="naughty"]').get_attribute('class'))
        check('업종 칩 12종', page.locator('.ind-chip').count() == 12, page.locator('.ind-chip').count())
        check('샘플 프리셋 2종', page.locator('.sample-chip').count() == 2 and 'on' in (page.locator('[data-sample="0"]').get_attribute('class') or ''), page.locator('.sample-chip').count())
        check('히어로 간판 미리보기 = 안주만 팔겠습니다', page.inner_text('#heroDeclMain').strip() == '안주만 팔겠습니다', page.inner_text('#heroDeclMain'))
        check('히어로 톤/연도/경력', '능청 노포' in page.inner_text('#heroDeclTone') and page.inner_text('#heroDeclYear').strip() == 'EST. 2026' and page.inner_text('#heroDeclCareer').strip() == '식자재 30년 내공',
              page.inner_text('#heroDecl').replace('\n', ' | '))

        check('벽보 한 줄 있음', len(page.inner_text('.board-wall .bw-tx').strip()) >= 5, page.inner_text('.board-wall .bw-tx')[:60])
        check('메뉴판 한 줄 3개', page.locator('.menu-row').count() == 3, page.locator('.menu-row').count())
        check('손님께 드리는 약속 5개', page.locator('.promise-row').count() == 5, page.locator('.promise-row').count())
        check('첫 인사 있음', len(page.inner_text('.greet-tx').strip()) >= 5, page.inner_text('.greet-tx')[:50])
        insta_text = page.inner_text('#resultsList [data-card="insta"]')
        check('인스타 캡션 — 간판·연도·해시태그 포함', '안주만 팔겠습니다' in insta_text and '2026년 겨울' in insta_text and '#잠자다' in insta_text, insta_text[:80].replace('\n', ' '))
        local_text = page.inner_text('#resultsList [data-card="local"]')
        check('당근·배달앱 — 원문 사연·간판 포함', '잠자다 맥주집이나 할까' in local_text and '안주만 팔겠습니다' in local_text and '· 대표 메뉴' in local_text, local_text[:80].replace('\n', ' '))
        check('검색 키워드 칩', page.locator('.card[data-card="local"] .kw-chip').count() >= 6, page.locator('.card[data-card="local"] .kw-chip').count())
        check('금지어 0 — 첫 화면', not forbidden_in(page.inner_text('body')), forbidden_in(page.inner_text('body')))

        check('포스터 — 기본 retro 템플릿', page.locator('#posterCanvas .poster.tpl-retro').count() == 1)
        poster_text = page.inner_text('#posterCanvas')
        check('포스터 — 안주만 팔겠습니다 + EST. 2026 + 식자재 30년 내공',
              '안주만 팔겠습니다' in poster_text and 'EST. 2026' in poster_text and '식자재 30년 내공' in poster_text, poster_text[:80].replace('\n', ' '))
        overflow_ok(page, '모바일 첫 화면')

        for key in ['sign', 'story', 'board', 'promise', 'insta', 'local']:
            TEXTS[f'sample1_{key}'] = page.inner_text(f'#resultsList [data-card="{key}"]')[:1600]

        # ---------- 필수 스크린샷 1: 모바일 메인 (결과 상단) ----------
        scroll_to(page, '#resultsSection', 58)
        page.screenshot(path=os.path.join(DL, 'gage_story_v2_main_m.png'))
        report['screens'].append('downloads/gage_story_v2_main_m.png')
        scroll_to(page, '#formPanel', 58)
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(150)
        page.screenshot(path=os.path.join(DL, 'gage_story_v2_top_m.png'))
        report['screens'].append('downloads/gage_story_v2_top_m.png')

        # ---------- 복사 ----------
        page.locator('[data-copy="signMain"]').scroll_into_view_if_needed()
        page.click('[data-copy="signMain"]')
        page.wait_for_timeout(350)
        check('복사 토스트', page.inner_text('#toast').strip() == '복사했어요!', page.inner_text('#toast'))
        clip = page.evaluate("() => navigator.clipboard.readText()")
        check('복사 내용 = 간판 한 줄', clip.strip() == '안주만 팔겠습니다', clip[:60])
        page.click('[data-copy="story"]')
        page.wait_for_timeout(350)
        clip2 = page.evaluate("() => navigator.clipboard.readText()")
        check('복사 내용 = 탄생 비화 원문', '잠자다 맥주집이나 할까' in clip2 and '— 잠자다 사장 일동' in clip2, clip2[:60])

        # ---------- 🎲 다른 능청 버전 뽑기 ----------
        before = {'sign': page.inner_text('.sign-main'), 'story': page.inner_text('.story-text'), 'wall': page.inner_text('.board-wall .bw-tx'), 'promise': page.inner_text('.promise-list')}
        page.click('#btnShuffle')
        page.wait_for_timeout(350)
        after = {'sign': page.inner_text('.sign-main'), 'story': page.inner_text('.story-text'), 'wall': page.inner_text('.board-wall .bw-tx'), 'promise': page.inner_text('.promise-list')}
        check('🎲 셔플 — 간판 한 줄 변경', before['sign'] != after['sign'], f"{before['sign']} → {after['sign']}")
        check('🎲 셔플 — 탄생 비화 변경', before['story'] != after['story'], after['story'][:60].replace('\n', ' '))
        check('🎲 셔플 — 벽보/약속도 변경', before['wall'] != after['wall'] or before['promise'] != after['promise'])
        check('🎲 셔플 — 연도·이름 유지', '2026년 겨울' in after['story'] and '잠자다' in after['story'])
        check('🎲 셔플 — 금지어 0', not forbidden_in(page.inner_text('#resultsList')))
        TEXTS['sample1_shuffled_sign'] = after['sign']
        TEXTS['sample1_shuffled_story'] = after['story'][:500]

        # 카드별 다시 만들기
        sign_now = page.inner_text('.sign-main')
        page.click('[data-regen="story"]')
        page.wait_for_timeout(300)
        check('카드 다시 만들기 — story만 변경', page.inner_text('.sign-main') == sign_now and page.inner_text('.story-text') != after['story'])

        # ---------- 톤 4종 전환 ----------
        page.click('#btnSample')
        page.wait_for_timeout(350)
        tone_states = {}
        for tk in ['naughty', 'bold', 'fact', 'warm']:
            page.click(f'[data-tone="{tk}"]')
            page.wait_for_timeout(300)
            sig = page.inner_text('.sign-main')
            st = page.inner_text('.story-text')
            stt = page.inner_text('.story-title')
            tone_states[tk] = (sig, stt, st)
            check(f'톤 [{tk}] — 간판/비화 변경·on 표시', ('on' in (page.locator(f'[data-tone="{tk}"]').get_attribute('class') or '')) and len(sig) > 2 and len(st) > 20, f'{sig} / {stt}'.replace('\n', ' '))
            check(f'톤 [{tk}] — 톤 배지 갱신', '능청 노포' in page.inner_text('.sign-tone') if tk == 'naughty' else ('뻔뻔한 선언' in page.inner_text('.sign-tone') if tk == 'bold' else ('팩트폭격' in page.inner_text('.sign-tone') if tk == 'fact' else '따뜻한 고백' in page.inner_text('.sign-tone'))), page.inner_text('.sign-tone'))
            overflow_ok(page, f'톤 {tk}')
            TEXTS[f'tone_{tk}_sign'] = sig
            TEXTS[f'tone_{tk}_title'] = stt
            TEXTS[f'tone_{tk}_story'] = st[:500]
        check('톤 4종 — 서로 다른 결과', len({v[0] for v in tone_states.values()}) == 4 and len({v[1] for v in tone_states.values()}) == 4 and len({v[2] for v in tone_states.values()}) >= 3, {k: v[0] for k, v in tone_states.items()})
        page.click('[data-tone="naughty"]')
        page.wait_for_timeout(300)

        # ---------- 대표 샘플 2호 (과자값만 받겠습니다) ----------
        page.click('[data-sample="1"]')
        page.wait_for_timeout(400)
        sign2 = page.inner_text('.sign-main').strip()
        sub2 = page.inner_text('.sign-sub').strip()
        story2 = page.inner_text('.story-block')
        check('샘플2 — 간판 = 과자값만 받겠습니다', sign2 == '과자값만 받겠습니다', sign2)
        check('샘플2 — 비화에 "딱 한 잔만…과자 한 봉지" 원문', '딱 한 잔만 먹고 싶을 때 서서 먹는 맥주 한 잔 — 과자값만 받겠습니다 하면서 바삭한 과자 한 봉지' in story2, story2[:140].replace('\n', ' '))
        check('샘플2 — 상표 브랜드명(새우깡) 미사용', '새우깡' not in page.inner_text('body'))
        check('샘플2 — 톤 = 뻔뻔한 선언 + on 표시', 'on' in (page.locator('[data-tone="bold"]').get_attribute('class') or '') and '뻔뻔한 선언' in page.inner_text('.sign-tone'), page.inner_text('.sign-tone'))
        check('샘플2 — 도장 유지(EST. 2026 / 식자재 30년 내공)', 'EST. 2026' in page.inner_text('.sign-stamps') and '식자재 30년 내공' in page.inner_text('.sign-stamps'))
        check('샘플2 — 폼 연도/경력/이름', page.input_value('#fName') == '서서한잔' and page.input_value('#fYear') == '2026년 겨울' and page.input_value('#fCareer') == '식자재 사장님 30년')
        TEXTS['sample2_sign'] = sign2
        TEXTS['sample2_story'] = story2[:700]
        scroll_to(page, '#resultsSection', 58)
        page.locator('#posterFrame').scroll_into_view_if_needed()
        page.wait_for_timeout(250)
        page.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_v2_poster_sample2_m.png'))
        report['screens'].append('downloads/gage_story_v2_poster_sample2_m.png')
        page.click('#btnSample')
        page.wait_for_timeout(350)

        # ---------- 인쇄 PDF (A4 1장, retro 기본) ----------
        scroll_to(page, '#posterSection', 58)
        page.locator('#posterFrame').scroll_into_view_if_needed()
        page.wait_for_timeout(300)
        page.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_v2_poster_m.png'))
        report['screens'].append('downloads/gage_story_v2_poster_m.png')
        check('필수 스크린샷 2 — 노포 벽보 포스터 저장', os.path.exists(os.path.join(DL, 'gage_story_v2_poster_m.png')))

        pdf_path = os.path.join(DL, 'gage_story_v2_poster_a4.pdf')
        page.emulate_media(media='print')
        page.wait_for_timeout(200)
        page.pdf(path=pdf_path, format='A4', print_background=True, margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'})
        page.emulate_media(media='screen')
        try:
            import fitz
            doc = fitz.open(pdf_path)
            check('PDF 1장 (A4)', doc.page_count == 1, doc.page_count)
            pg = doc[0]
            txt = pg.get_text()
            norm = re.sub(r'\s+', '', txt)
            check('PDF — 안주만 팔겠습니다 + 도장 배지', '안주만팔겠습니다' in norm and 'EST.2026' in norm and '식자재30년내공' in norm, txt[:140].replace('\n', ' '))
            check('PDF — 입력 폼/UI 미포함', '가게정보넣기' not in norm)
            check('PDF — 한 장에 간판 하나만', norm.count('안주만팔겠습니다') == 1 and norm.count('EST.2026') == 1, f"sign={norm.count('안주만팔겠습니다')} est={norm.count('EST.2026')}")
            pix = pg.get_pixmap(dpi=110)
            pix.save(os.path.join(DL, 'gage_story_v2_poster_a4.png'))
            report['screens'].append('downloads/gage_story_v2_poster_a4.png')
            import PIL.Image as PImage
            im = PImage.open(os.path.join(DL, 'gage_story_v2_poster_a4.png')).convert('RGB')
            w, h = im.size
            nonwhite = sum(1 for x in range(0, w, 12) for y in range(0, h, 12) if sum(im.getpixel((x, y))) < 720)
            total = len(range(0, w, 12)) * len(range(0, h, 12))
            check('PDF — 한지 배경/내용 렌더', nonwhite / total > 0.65, f'{nonwhite}/{total} size={w}x{h}')
            doc.close()
        except Exception as e:
            check('PDF 검사', False, repr(e))

        # ---------- 포스터 템플릿 4종 ----------
        check('포스터 템플릿 4종', page.locator('.tpl-chip').count() == 4, page.locator('.tpl-chip').count())
        check('기본 retro', page.locator('#posterCanvas .poster.tpl-retro').count() == 1)
        for tp in ['classic', 'dark', 'white', 'retro']:
            page.click(f'[data-tpl="{tp}"]')
            page.wait_for_timeout(200)
            fit = page.evaluate(FIT_JS)
            check(f'포스터 [{tp}] — 렌더·넘침 없음', page.locator(f'#posterCanvas .poster.tpl-{tp}').count() == 1 and fit['ok'], fit)
            check(f'포스터 [{tp}] — 간판/도장 포함', '안주만 팔겠습니다' in page.inner_text('#posterCanvas') and 'EST. 2026' in page.inner_text('#posterCanvas'))
            page.locator('#posterFrame').screenshot(path=os.path.join(DL, f'gage_story_v2_poster_{tp}_m.png'))
            report['screens'].append(f'downloads/gage_story_v2_poster_{tp}_m.png')

        # ---------- 업종 전환: 국밥·해장국 ----------
        page.click('[data-ind="hansik"]')
        page.fill('#fName', '한솥국밥')
        page.fill('#fArea', '광산구 수완동')
        page.fill('#fYear', '2025년 봄')
        page.fill('#fCareer', '주방 경력 18년')
        page.fill('#fStory', '')
        page.fill('#fHl1', '돼지국밥')
        page.fill('#fHl2', '수육')
        page.fill('#fHl3', '주차 20대')
        page.fill('#fEvent', '')
        page.click('[data-tone="naughty"]')
        page.wait_for_timeout(500)
        res_h = page.inner_text('#resultsList')
        check('국밥 — 6종 모두 한솥국밥', res_h.count('한솥국밥') >= 8, res_h.count('한솥국밥'))
        check('국밥 — 잠자다/서서한잔 잔여 없음', '잠자다' not in res_h and '서서한잔' not in res_h)
        check('국밥 — 간판 = 국물만 잘 끓이면 됩니다…', page.inner_text('.sign-main').strip() == '국물만 잘 끓이면 됩니다. 나머지는 욕심입니다', page.inner_text('.sign-main'))
        h_story = page.inner_text('.story-block')
        check('국밥 — 비화에 2025년 봄 + 주방 경력 18년', '2025년 봄' in h_story and '우리 주방 경력은 18년 되었습니다' in h_story, h_story[:120].replace('\n', ' '))
        check('국밥 — 비화 3~5문장', 3 <= sent_count(page.inner_text('.story-text').replace('\n', ' ')) <= 5, sent_count(page.inner_text('.story-text').replace('\n', ' ')))
        check('국밥 — 분위기 반영(국물)', '국물' in res_h or '육수' in res_h)
        check('국밥 — 포스터 이름/도장', '한솥국밥' in page.inner_text('#posterCanvas') and 'EST. 2025' in page.inner_text('#posterCanvas') and '주방 18년 내공' in page.inner_text('#posterCanvas'))
        overflow_ok(page, '국밥 입력')
        TEXTS['hansik_sign'] = page.inner_text('.sign-main')
        TEXTS['hansik_story'] = h_story[:700]
        TEXTS['hansik_board'] = page.inner_text('.board-wall .bw-tx') + ' / ' + ' | '.join(page.locator('.menu-row .menu-tx').all_inner_texts())
        TEXTS['hansik_promise'] = ' | '.join(page.locator('.promise-row .pr-tx').all_inner_texts())
        TEXTS['hansik_insta'] = page.inner_text('#resultsList [data-card="insta"]')[:900]

        # ---------- 업종 전환: 카페 + 팩트폭격 ----------
        page.click('[data-ind="cafe"]')
        page.fill('#fName', '모카무스')
        page.fill('#fArea', '광교 카페거리')
        page.fill('#fYear', 'Since 1994')
        page.fill('#fCareer', '바리스타 12년')
        page.fill('#fStory', '10년 바리스타로 일하며 작은 로스터리 카페를 꿈꿨습니다.')
        page.fill('#fHl1', '핸드드립 싱글오리진')
        page.fill('#fHl2', '수제 바스크 치즈케이크')
        page.fill('#fHl3', '반려견 동반 좌석')
        page.fill('#fEvent', '오픈 주간 아메리카노 1+1')
        page.click('[data-tone="fact"]')
        page.wait_for_timeout(500)
        res_c = page.inner_text('#resultsList')
        check('카페 — 6종 모두 모카무스', res_c.count('모카무스') >= 8, res_c.count('모카무스'))
        check('카페 — 잠자다/한솥국밥 잔여 없음', '잠자다' not in res_c and '한솥국밥' not in res_c)
        check('카페 — 팩트폭격 간판 = 오늘 내린 커피는 오늘 다 팝니다', page.inner_text('.sign-main').strip() == '오늘 내린 커피는 오늘 다 팝니다', page.inner_text('.sign-main'))
        c_story = page.inner_text('.story-block')
        check('카페 — 서브/비화에 우리 바리스타는 12년', '우리 바리스타는 12년 되었습니다' in c_story, c_story[:120].replace('\n', ' '))
        check('카페 — 사연 원문 포함', '10년 바리스타로 일하며 작은 로스터리 카페를 꿈꿨습니다' in c_story)
        check('카페 — 비화 3~5문장', 3 <= sent_count(page.inner_text('.story-text').replace('\n', ' ')) <= 5, sent_count(page.inner_text('.story-text').replace('\n', ' ')))
        check('카페 — 도장 SINCE 1994 / 바리스타 12년 내공', 'SINCE 1994' in page.inner_text('#posterCanvas') and '바리스타 12년 내공' in page.inner_text('#posterCanvas'), page.inner_text('.sign-stamps').replace('\n', ' '))
        check('카페 — 오픈 이벤트 반영', '아메리카노 1+1' in res_c)
        check('카페 — 분위기 반영(원두/라떼)', ('원두' in res_c) or ('라떼' in res_c) or ('커피' in res_c))
        overflow_ok(page, '카페 입력')
        TEXTS['cafe_sign'] = page.inner_text('.sign-main')
        TEXTS['cafe_story'] = c_story[:700]
        TEXTS['cafe_board'] = page.inner_text('.board-wall .bw-tx') + ' / ' + ' | '.join(page.locator('.menu-row .menu-tx').all_inner_texts())
        TEXTS['cafe_promise'] = ' | '.join(page.locator('.promise-row .pr-tx').all_inner_texts())
        TEXTS['cafe_insta'] = page.inner_text('#resultsList [data-card="insta"]')[:900]
        TEXTS['cafe_local'] = page.inner_text('#resultsList [data-card="local"]')[:1200]
        scroll_to(page, '#resultsSection', 58)
        page.screenshot(path=os.path.join(DL, 'gage_story_v2_cafe_fact_m.png'))
        report['screens'].append('downloads/gage_story_v2_cafe_fact_m.png')

        # 팩트폭격 ↔ 능청/뻔뻔/따뜻 전환 (카페)
        c_before = page.inner_text('.story-text')
        page.click('[data-tone="bold"]')
        page.wait_for_timeout(300)
        check('카페 — 톤 bold 전환 변경', page.inner_text('.story-text') != c_before and '뻔뻔한 선언' in page.inner_text('.sign-tone'))
        page.click('[data-tone="fact"]')
        page.wait_for_timeout(300)

        # ---------- 빈 입력 엣지 ----------
        for fid in ['fName', 'fArea', 'fYear', 'fCareer', 'fStory', 'fHl1', 'fHl2', 'fHl3', 'fEvent']:
            page.fill('#' + fid, '')
        page.wait_for_timeout(500)
        res_empty = page.inner_text('#resultsList')
        check('빈 입력 — 기본값 대체', ('우리 가게' in res_empty) and ('우리 동네' in res_empty), res_empty[:60].replace('\n', ' '))
        check('빈 입력 — 토큰 잔여 0', '{' not in res_empty and '}' not in res_empty)
        overflow_ok(page, '빈 입력')
        page.click('#btnSample')
        page.wait_for_timeout(350)

        # ---------- 긴 입력 엣지 (포스터 4종 넘침 없음) ----------
        page.click('[data-ind="gogi"]')
        page.fill('#fName', '우리동네숯불구이전문점밤맥호프')
        page.fill('#fArea', '광주광역시광산구수완동골목상권먹자골목')
        page.fill('#fYear', 'Since 1994년 겨울부터 이어온 30년 전통')
        page.fill('#fCareer', '숯불구이 장인 사장님 30년')
        page.fill('#fStory', '20년 동안 현장에서 일하며 늘 마음속에 품어 온 작은 소망이 있었습니다. 바로 동네 사람들이 부담 없이 찾아와 좋은 고기와 따뜻한 정을 나눌 수 있는 우리 동네 대표 고깃집을 만드는 것이었습니다. 그날이 오늘입니다.')
        page.fill('#fHl1', '국내산 암돼지 삼겹살 숯불 직화구이')
        page.fill('#fHl2', '매일 아침 직접 담그는 된장찌개와 계절 반찬')
        page.fill('#fHl3', '단체 회식 가능한 넓은 룸과 주차 20대 완비')
        page.fill('#fEvent', '오픈 한 달간 전 메뉴 10% 할인 + 첫 방문 고객에게 된장찌개 무료 제공')
        page.wait_for_timeout(500)
        for tp in ['retro', 'classic', 'dark', 'white']:
            page.click(f'[data-tpl="{tp}"]')
            page.wait_for_timeout(180)
            fit = page.evaluate(FIT_JS)
            check(f'긴 입력 — 포스터 [{tp}] 넘침 없음', fit['ok'], fit)
        check('긴 이름 — 포스터 축소 클래스', page.locator('#posterCanvas .p-name.p-name-xs').count() == 1)
        overflow_ok(page, '긴 입력')
        page.click('[data-tpl="retro"]')
        page.wait_for_timeout(150)
        page.locator('#posterFrame').scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        page.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_v2_poster_long_m.png'))
        report['screens'].append('downloads/gage_story_v2_poster_long_m.png')
        page.click('#btnSample')
        page.wait_for_timeout(350)

        # ---------- 저장함 ----------
        page.click('#btnSave')
        page.wait_for_timeout(250)
        check('저장 — 개수 1', page.inner_text('#savedCount').strip() == '1', page.inner_text('#savedCount'))
        check('저장 — 목록 표시', '잠자다' in page.inner_text('#savedList'), page.inner_text('#savedList')[:80].replace('\n', ' '))
        page.reload(wait_until='load')
        page.wait_for_timeout(900)
        try:
            page.click('#splash', timeout=800)
        except Exception:
            pass
        page.wait_for_timeout(700)
        check('새로고침 후 저장 유지', page.inner_text('#savedCount').strip() == '1' and '잠자다' in page.inner_text('#resultsList'))
        page.locator('[data-saved-load]').scroll_into_view_if_needed()
        page.click('[data-saved-load]')
        page.wait_for_timeout(400)
        check('불러오기 토스트', page.inner_text('#toast').strip() == '불러왔어요!', page.inner_text('#toast'))
        page.click('[data-saved-del]')
        page.wait_for_timeout(250)
        check('삭제 — 개수 0', page.inner_text('#savedCount').strip() == '0' and '아직 저장한 가게가 없어요' in page.inner_text('#savedList'))

        # ---------- 언어 전환 KO → EN → JA → KO ----------
        page.click('#langBtn')
        page.wait_for_timeout(500)
        en_text = page.inner_text('#resultsList')
        check('EN 전환 — 샘플1 번역·간판', page.evaluate('document.documentElement.lang') == 'en' and 'Gage Story' in page.title() and 'JAMJADA' in en_text and 'We sell snacks only' in en_text, page.title())
        check('EN — 탄생 비화 3~5문장', 3 <= sent_count(page.inner_text('.story-text').replace('\n', ' ')) <= 5, sent_count(page.inner_text('.story-text').replace('\n', ' ')))
        check('EN — 톤 이름', 'Cheeky old-timer' in page.inner_text('.sign-tone'), page.inner_text('.sign-tone'))
        overflow_ok(page, 'EN')
        TEXTS['en_sign'] = page.inner_text('.sign-main')
        TEXTS['en_story'] = page.inner_text('.story-text')[:500]
        page.screenshot(path=os.path.join(DL, 'gage_story_v2_en_m.png'))
        report['screens'].append('downloads/gage_story_v2_en_m.png')
        page.click('#langBtn')
        page.wait_for_timeout(500)
        ja_text = page.inner_text('#resultsList')
        check('JA 전환 — 샘플1 번역·간판', page.evaluate('document.documentElement.lang') == 'ja' and 'ジャムジャダ' in ja_text and 'つまみしか売りません' in ja_text, page.title())
        check('JA — 탄생 비화 3~5문장', 3 <= sent_count(page.inner_text('.story-text').replace('\n', ' ')) <= 5, sent_count(page.inner_text('.story-text').replace('\n', ' ')))
        overflow_ok(page, 'JA')
        TEXTS['ja_sign'] = page.inner_text('.sign-main')
        TEXTS['ja_story'] = page.inner_text('.story-text')[:500]
        page.click('#langBtn')
        page.wait_for_timeout(500)
        check('KO 복귀 — 잠자다/안주만', page.evaluate('document.documentElement.lang') == 'ko' and '잠자다' in page.inner_text('#resultsList') and page.inner_text('.sign-main').strip() == '안주만 팔겠습니다')

        # 샘플 2호 → EN 전환 시 프리셋 인덱스 유지
        page.click('[data-sample="1"]')
        page.wait_for_timeout(350)
        page.click('#langBtn')
        page.wait_for_timeout(500)
        check('샘플2 — EN 전환 시 2호 유지', page.inner_text('.sign-main').strip() == 'Snack money only' and 'STANDING ONE' in page.inner_text('#resultsList'), page.inner_text('.sign-main'))
        page.click('#langBtn'); page.wait_for_timeout(450)  # JA
        page.click('#langBtn'); page.wait_for_timeout(450)  # KO
        page.click('#btnSample'); page.wait_for_timeout(350)

        # ---------- 전체 조합 스캔 (금지어·토큰·문장 수) ----------
        scan = page.evaluate(SCAN_JS)
        check('전체 스캔 — 토큰 잔여 0', scan['tokens'] == 0, scan['tokens'])
        check('전체 스캔 — 금지어 0', len(scan['forbidden']) == 0, scan['forbidden'][:6])
        check('전체 스캔 — 탄생 비화 항상 3~5문장', len(scan['sentenceOut']) == 0, scan['sentenceOut'][:8])
        report['scan'] = scan
        combos = page.evaluate(COMBOS_JS)
        report['combos'] = {k: {'min_total': v['min']['total'], 'min_row': v['min'], 'totalSum': v['totalSum'], 'rows': v['rows']} for k, v in combos.items()}
        for lang in ['ko', 'en', 'ja']:
            check(f"조합 수 [{lang}] — 최소 업종×톤 ≥ 100", combos[lang]['min']['total'] >= 100, f"min={combos[lang]['min']['total']:,} ({combos[lang]['min']['industry']}/{combos[lang]['min']['tone']}) total={combos[lang]['totalSum']:,}")
        check('전체 스캔 — 조합 검사 수 (48×6×3=864)', scan['count'] == 864, scan['count'])

        check('모바일 콘솔/페이지 에러 0', not errs['console'] and not errs['pageerror'] and not errs['reqfail'],
              json.dumps(errs, ensure_ascii=False)[:300])
        report['mobile_errors'] = errs
        ctx.close()

        # ================= 데스크톱 =================
        ctx2 = browser.new_context(viewport={'width': 1280, 'height': 720}, device_scale_factor=1, locale='ko-KR')
        page2 = ctx2.new_page()
        errs2 = new_err_collector(page2)
        page2.goto(URL, wait_until='load')
        page2.wait_for_timeout(300)
        try:
            page2.click('#splash', timeout=1500)
        except Exception:
            pass
        page2.wait_for_timeout(900)
        page2.evaluate("() => document.fonts && document.fonts.ready")
        page2.wait_for_timeout(250)
        check('데스크톱 카드 6종', page2.locator('#resultsList .card').count() == 6)
        check('데스크톱 간판 = 안주만 팔겠습니다', page2.inner_text('.sign-main').strip() == '안주만 팔겠습니다', page2.inner_text('.sign-main'))
        check('데스크톱 톤 4칩 한 줄', page2.locator('.tone-chip').count() == 4)
        overflow_ok(page2, '데스크톱 기본')
        page2.evaluate("() => window.scrollTo(0, 0)")
        page2.wait_for_timeout(200)
        page2.screenshot(path=os.path.join(DL, 'gage_story_v2_d.png'))
        report['screens'].append('downloads/gage_story_v2_d.png')
        page2.screenshot(path=os.path.join(DL, 'gage_story_v2_d_full.png'), full_page=True)
        report['screens'].append('downloads/gage_story_v2_d_full.png')
        page2.evaluate("() => { const el=document.querySelector('#resultsSection'); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 60); }")
        page2.wait_for_timeout(250)
        page2.screenshot(path=os.path.join(DL, 'gage_story_v2_d_results.png'))
        report['screens'].append('downloads/gage_story_v2_d_results.png')
        page2.locator('#posterFrame').scroll_into_view_if_needed()
        page2.wait_for_timeout(300)
        fw = page2.evaluate("() => document.querySelector('#posterFrame').getBoundingClientRect().width")
        check('데스크톱 포스터 폭', 380 <= fw <= 470, fw)
        fit2 = page2.evaluate(FIT_JS)
        check('데스크톱 포스터 넘침 없음', fit2['ok'], fit2)
        page2.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_v2_poster_d.png'))
        report['screens'].append('downloads/gage_story_v2_poster_d.png')
        for tp in ['classic', 'dark', 'white', 'retro']:
            page2.click(f'[data-tpl="{tp}"]')
            page2.wait_for_timeout(180)
            page2.locator('#posterFrame').screenshot(path=os.path.join(DL, f'gage_story_v2_poster_{tp}_d.png'))
            report['screens'].append(f'downloads/gage_story_v2_poster_{tp}_d.png')
        overflow_ok(page2, '데스크톱 포스터 영역')
        check('데스크톱 콘솔/페이지 에러 0', not errs2['console'] and not errs2['pageerror'] and not errs2['reqfail'],
              json.dumps(errs2, ensure_ascii=False)[:300])
        report['desktop_errors'] = errs2
        ctx2.close()
        browser.close()

    httpd.shutdown()
    passed = sum(1 for r in RESULTS if r['pass'])
    failed = [r for r in RESULTS if not r['pass']]
    report['summary'] = {'total': len(RESULTS), 'passed': passed, 'failed': len(failed), 'failed_items': failed}
    with open(os.path.join(ROOT, 'tests', 'verify_report.json'), 'w', encoding='utf-8') as f:
        json.dump({'results': RESULTS, 'report': report}, f, ensure_ascii=False, indent=1)
    print(f'\n=== {passed}/{len(RESULTS)} PASS · {len(failed)} FAIL ===')
    for r in failed:
        print('  FAILED:', r['name'], '—', r['detail'])
    sys.exit(1 if failed else 0)


if __name__ == '__main__':
    main()
