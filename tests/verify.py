#!/usr/bin/env python3
"""가게스토리 검증 — 로컬 서버 + Playwright (모바일 390×844 / 데스크톱 1280×720)
실행: LD_LIBRARY_PATH=/workspace/.sysroot/root/usr/lib/x86_64-linux-gnu python3 tests/verify.py
"""
import os, re, sys, json, time, threading, functools, http.server
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WS = os.path.dirname(ROOT)
DL = os.path.join(WS, 'downloads')
PORT = 8137
URL = f'http://127.0.0.1:{PORT}/index.html'

RESULTS = []
def check(name, cond, detail=''):
    RESULTS.append({'name': name, 'pass': bool(cond), 'detail': str(detail)[:300]})
    print(('PASS ' if cond else 'FAIL ') + name + ((' — ' + str(detail)[:200]) if detail else ''))
    return bool(cond)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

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
    page.wait_for_timeout(200)

def main():
    httpd = start_server()
    report = {'screens': [], 'texts': {}}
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
        page.screenshot(path=os.path.join(DL, 'gage_story_splash.png'))
        report['screens'].append('downloads/gage_story_splash.png')
        dismiss_splash(page)

        check('title ko', '가게스토리' in page.title(), page.title())
        n_cards = page.locator('#resultsList .card').count()
        check('카드 6종', n_cards == 6, n_cards)
        story_title = page.inner_text('#ct-story')
        story_text = page.inner_text('#resultsList [data-card="story"] .story-block')
        check('샘플 스토리 — 밤맥', '밤맥' in story_text and '수완동 골목호프' in story_text, story_title)
        seed_code = page.inner_text('#seedCode')
        check('시드 코드 #XXXXXX', bool(re.fullmatch(r'#[0-9A-F]{6}', seed_code)), seed_code)
        check('헤드라인 5종', page.locator('.headline-row').count() == 5, page.locator('.headline-row').count())
        check('네이버 제목', '수완동 골목호프' in page.inner_text('.naver-title'), page.inner_text('.naver-title'))
        check('메뉴 한 줄 3개', page.locator('.menu-row').count() == 3, page.locator('.menu-row').count())
        check('응대 인사 5개', page.locator('.greet-row').count() == 5, page.locator('.greet-row').count())
        tags = page.inner_text('.tag-box')
        check('해시태그', tags.startswith('#') and '#밤맥' in tags, tags[:80])
        check('포스터 그려짐', page.locator('#posterCanvas .poster').count() == 1)
        overflow_ok(page, '모바일 기본')
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(150)
        page.screenshot(path=os.path.join(DL, 'gage_story_m.png'))
        report['screens'].append('downloads/gage_story_m.png')
        page.screenshot(path=os.path.join(DL, 'gage_story_m_full.png'), full_page=True)
        report['screens'].append('downloads/gage_story_m_full.png')

        # 텍스트 스냅샷 (검수용)
        for key in ['story', 'banner', 'naver', 'social', 'menu', 'seed']:
            report['texts'][f'sample_{key}'] = page.inner_text(f'#resultsList [data-card="{key}"]')[:1800]

        # --- 복사 ---
        page.click('#resultsList [data-copy="story"]')
        page.wait_for_timeout(350)
        toast = page.inner_text('#toast')
        clip = page.evaluate("() => navigator.clipboard.readText()")
        check('복사 토스트', toast.strip() == '복사했어요!', toast)
        check('복사 내용 = 스토리', '밤맥, 수완동 골목호프에 불을 켜다' in clip and '— 밤맥 일동' in clip, clip[:80])

        # --- 개별 재생성 ---
        h_before = page.locator('.headline-row .hl-tx').all_inner_texts()
        page.click('[data-regen="banner"]')
        page.wait_for_timeout(250)
        h_after = page.locator('.headline-row .hl-tx').all_inner_texts()
        check('현수막 다시 만들기 — 변경됨', h_before != h_after, f'{h_before[:1]} → {h_after[:1]}')
        code_before = page.inner_text('#seedCode')
        page.locator('[data-regen="seed"]').first.click()
        page.wait_for_timeout(250)
        code_after = page.inner_text('#seedCode')
        check('시드 다시 뽑기 — 새 시드', code_before != code_after and bool(re.fullmatch(r'#[0-9A-F]{6}', code_after)), f'{code_before} → {code_after}')
        report['texts']['seed_after'] = page.inner_text('#resultsList [data-card="seed"]')[:700]

        # --- 톤 변경 ---
        s_warm = page.inner_text('#resultsList [data-card="story"] .story-block')
        page.click('[data-tone="fun"]')
        page.wait_for_timeout(300)
        s_fun = page.inner_text('#resultsList [data-card="story"] .story-block')
        check('톤 유쾌 — 문구 변경', s_warm != s_fun and '!' in s_fun, s_fun[:70].replace('\n', ' '))
        page.click('[data-tone="premium"]')
        page.wait_for_timeout(300)
        s_prem = page.inner_text('#resultsList [data-card="story"] .story-block')
        check('톤 프리미엄 — 문구 변경', s_fun != s_prem, s_prem[:70].replace('\n', ' '))
        overflow_ok(page, '프리미엄 톤')
        page.click('[data-tone="warm"]')
        page.wait_for_timeout(300)

        # --- 카페 입력 ---
        page.click('[data-ind="cafe"]')
        page.fill('#fName', '모카무스')
        page.fill('#fArea', '광교 카페거리')
        page.fill('#fStory', '10년 바리스타로 일하며 작은 로스터리 카페를 꿈꿨습니다.')
        page.fill('#fHl1', '핸드드립 싱글오리진')
        page.fill('#fHl2', '수제 바스크 치즈케이크')
        page.fill('#fHl3', '반려견 동반 좌석')
        page.fill('#fEvent', '오픈 주간 아메리카노 1+1')
        page.wait_for_timeout(500)
        res_text = page.inner_text('#resultsList')
        check('카페 — 6종 모두 모카무스', res_text.count('모카무스') >= 8, res_text.count('모카무스'))
        check('카페 — 밤맥 잔여 없음', '밤맥' not in res_text)
        check('카페 — 카페 분위기 반영', ('원두' in res_text) or ('라떼' in res_text), '')
        check('포스터 — 카페 이름', '모카무스' in page.inner_text('#posterCanvas'))
        overflow_ok(page, '카페 입력')
        page.evaluate("() => window.scrollTo(0, 0)")
        page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(DL, 'gage_story_cafe_m.png'))
        report['screens'].append('downloads/gage_story_cafe_m.png')
        for key in ['story', 'banner', 'naver', 'social', 'menu', 'seed']:
            report['texts'][f'cafe_{key}'] = page.inner_text(f'#resultsList [data-card="{key}"]')[:1800]

        # --- 포스터 템플릿 전환 ---
        check('포스터 템플릿 3종', page.locator('.tpl-chip').count() == 3, page.locator('.tpl-chip').count())
        check('기본 classic', page.locator('#posterCanvas .poster.tpl-classic').count() == 1)
        page.click('[data-tpl="dark"]'); page.wait_for_timeout(200)
        check('dark 전환', page.locator('#posterCanvas .poster.tpl-dark').count() == 1)
        page.locator('#posterFrame').scroll_into_view_if_needed(); page.wait_for_timeout(200)
        page.screenshot(path=os.path.join(DL, 'gage_story_poster_cafe_dark_m.png'))
        report['screens'].append('downloads/gage_story_poster_cafe_dark_m.png')
        page.click('[data-tpl="white"]'); page.wait_for_timeout(200)
        check('white 전환', page.locator('#posterCanvas .poster.tpl-white').count() == 1)
        page.click('[data-tpl="classic"]'); page.wait_for_timeout(200)

        # --- 인쇄 PDF (A4, 1장) ---
        pdf_path = os.path.join(DL, 'gage_story_poster_a4.pdf')
        page.emulate_media(media='print')
        page.wait_for_timeout(150)
        page.pdf(path=pdf_path, format='A4', print_background=True, margin={'top': '0', 'right': '0', 'bottom': '0', 'left': '0'})
        page.emulate_media(media='screen')
        try:
            import fitz
            doc = fitz.open(pdf_path)
            check('PDF 1장', doc.page_count == 1, doc.page_count)
            pg = doc[0]
            txt = pg.get_text()
            check('PDF — 포스터 문구 포함', '모카무스' in txt and '가게 정보 넣기' not in txt, txt[:80].replace('\n', ' '))
            pix = pg.get_pixmap(dpi=110)
            pix.save(os.path.join(DL, 'gage_story_poster_a4.png'))
            report['screens'].append('downloads/gage_story_poster_a4.png')
            # 색 종이(비백지) 비율
            import PIL.Image as PImage
            im = PImage.open(os.path.join(DL, 'gage_story_poster_a4.png')).convert('RGB')
            w, h = im.size
            nonwhite = sum(1 for x in range(0, w, 12) for y in range(0, h, 12) if sum(im.getpixel((x, y))) < 720)
            total = len(range(0, w, 12)) * len(range(0, h, 12))
            check('PDF — 포스터 배경/내용 렌더', nonwhite / total > 0.7, f'{nonwhite}/{total} size={w}x{h}')
            doc.close()
        except Exception as e:
            check('PDF 검사', False, repr(e))

        # --- 샘플 복원 ---
        page.click('#btnSample')
        page.wait_for_timeout(400)
        check('샘플 복원', '밤맥' in page.inner_text('#resultsList [data-card="story"]'))
        # 포스터 미리보기 스크린샷 (모바일)
        page.locator('#posterFrame').scroll_into_view_if_needed(); page.wait_for_timeout(250)
        page.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_poster_m.png'))
        report['screens'].append('downloads/gage_story_poster_m.png')
        page.locator('#posterSection').screenshot(path=os.path.join(DL, 'gage_story_poster_section_m.png'))
        report['screens'].append('downloads/gage_story_poster_section_m.png')

        # --- 빈 입력 엣지 ---
        for fid in ['fName', 'fArea', 'fStory', 'fHl1', 'fHl2', 'fHl3', 'fEvent']:
            page.fill('#' + fid, '')
        page.wait_for_timeout(450)
        res_empty = page.inner_text('#resultsList')
        check('빈 입력 — 기본값 대체', ('우리 가게' in res_empty) and ('우리 동네' in res_empty), res_empty[:60].replace('\n', ' '))
        overflow_ok(page, '빈 입력')
        page.click('#btnSample'); page.wait_for_timeout(400)

        # --- 긴 입력 엣지 (포스터 넘침 없음) ---
        page.click('[data-ind="gogi"]')
        page.fill('#fName', '우리동네숯불구이전문점밤맥호프')
        page.fill('#fArea', '광주광역시광산구수완동골목상권먹자골목')
        page.fill('#fStory', '20년 동안 현장에서 일하며 늘 마음속에 품어 온 작은 소망이 있었습니다. 바로 동네 사람들이 부담 없이 찾아와 좋은 고기와 따뜻한 정을 나눌 수 있는 우리 동네 대표 고깃집을 만드는 것이었습니다.')
        page.fill('#fHl1', '국내산 암돼지 삼겹살 숯불 직화구이')
        page.fill('#fHl2', '매일 아침 직접 담그는 된장찌개와 계절 반찬')
        page.fill('#fHl3', '단체 회식 가능한 넓은 룸과 주차 20대 완비')
        page.fill('#fEvent', '오픈 한 달간 전 메뉴 10% 할인 + 첫 방문 고객에게 된장찌개 무료 제공')
        page.wait_for_timeout(500)
        fit = page.evaluate("""() => { const inner=document.querySelector('#posterCanvas .p-inner'), foot=document.querySelector('#posterCanvas .p-foot'); const ir=inner.getBoundingClientRect(), fr=foot.getBoundingClientRect(); return {sh:inner.scrollHeight, ch:inner.clientHeight, footBottom: Math.round(fr.bottom), innerBottom: Math.round(ir.bottom)}; }""")
        check('긴 입력 — 포스터 넘침 없음', fit['sh'] <= fit['ch'] + 2 and fit['footBottom'] <= fit['innerBottom'] + 1, fit)
        overflow_ok(page, '긴 입력')
        page.locator('#posterFrame').scroll_into_view_if_needed(); page.wait_for_timeout(200)
        page.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_poster_long_m.png'))
        report['screens'].append('downloads/gage_story_poster_long_m.png')
        check('긴 이름 — 포스터 축소 클래스', page.locator('#posterCanvas .p-name.p-name-xs').count() == 1)
        page.click('#btnSample'); page.wait_for_timeout(400)

        # --- 저장함 ---
        page.click('#btnSave'); page.wait_for_timeout(250)
        check('저장 — 개수 1', page.inner_text('#savedCount').strip() == '1', page.inner_text('#savedCount'))
        check('저장 — 목록 표시', '밤맥' in page.inner_text('#savedList'), page.inner_text('#savedList')[:80].replace('\n', ' '))
        page.reload(wait_until='load')
        page.wait_for_timeout(800)
        check('새로고침 후 저장 유지', page.inner_text('#savedCount').strip() == '1' and '밤맥' in page.inner_text('#resultsList'))
        page.click('[data-saved-load]'); page.wait_for_timeout(400)
        check('불러오기 토스트', page.inner_text('#toast').strip() == '불러왔어요!', page.inner_text('#toast'))
        page.click('[data-saved-del]'); page.wait_for_timeout(250)
        check('삭제 — 개수 0', page.inner_text('#savedCount').strip() == '0' and '아직 저장한 가게가 없어요' in page.inner_text('#savedList'))

        # --- 언어 전환 ---
        page.click('#langBtn'); page.wait_for_timeout(450)
        en_story = page.inner_text('#resultsList [data-card="story"]')
        check('EN 전환', page.evaluate('document.documentElement.lang') == 'en' and 'Gage Story' in page.title() and 'BAM-MEK' in en_story, page.title())
        overflow_ok(page, 'EN')
        page.evaluate("() => window.scrollTo(0, 0)"); page.wait_for_timeout(150)
        page.screenshot(path=os.path.join(DL, 'gage_story_en_m.png'))
        report['screens'].append('downloads/gage_story_en_m.png')
        report['texts']['en_story'] = en_story[:900]
        page.click('#langBtn'); page.wait_for_timeout(450)
        ja_story = page.inner_text('#resultsList [data-card="story"]')
        check('JA 전환', page.evaluate('document.documentElement.lang') == 'ja' and 'バムメク' in ja_story, page.title())
        overflow_ok(page, 'JA')
        report['texts']['ja_story'] = ja_story[:900]
        page.click('#langBtn'); page.wait_for_timeout(450)
        check('KO 복귀', page.evaluate('document.documentElement.lang') == 'ko' and '밤맥' in page.inner_text('#resultsList [data-card="story"]'))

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
        try: page2.click('#splash', timeout=1500)
        except Exception: pass
        page2.wait_for_timeout(900)
        page2.evaluate("() => document.fonts && document.fonts.ready")
        page2.wait_for_timeout(200)
        check('데스크톱 카드 6종', page2.locator('#resultsList .card').count() == 6)
        overflow_ok(page2, '데스크톱 기본')
        page2.screenshot(path=os.path.join(DL, 'gage_story_d.png'))
        report['screens'].append('downloads/gage_story_d.png')
        page2.screenshot(path=os.path.join(DL, 'gage_story_d_full.png'), full_page=True)
        report['screens'].append('downloads/gage_story_d_full.png')
        page2.locator('#posterFrame').scroll_into_view_if_needed(); page2.wait_for_timeout(250)
        fw = page2.evaluate("() => document.querySelector('#posterFrame').getBoundingClientRect().width")
        check('데스크톱 포스터 폭', 380 <= fw <= 470, fw)
        page2.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_poster_d.png'))
        report['screens'].append('downloads/gage_story_poster_d.png')
        page2.click('[data-tpl="dark"]'); page2.wait_for_timeout(200)
        page2.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_poster_dark_d.png'))
        report['screens'].append('downloads/gage_story_poster_dark_d.png')
        page2.click('[data-tpl="white"]'); page2.wait_for_timeout(200)
        page2.locator('#posterFrame').screenshot(path=os.path.join(DL, 'gage_story_poster_white_d.png'))
        report['screens'].append('downloads/gage_story_poster_white_d.png')
        page2.click('[data-tpl="classic"]'); page2.wait_for_timeout(200)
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
