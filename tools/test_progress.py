#!/usr/bin/env python3
"""Tests saved progress and the spoiler shield on the built site (docs/). Needs Playwright for Python with Chromium.

    python3 tools/test_progress.py

1. Two open copies of the archive must keep each other's progress and show it.
2. Reset progress must clear quiz scores too, and sync must not bring them back (GitHub is faked here).
3. With the spoiler shield on, locked timeline events and unread entries must not show their titles.
4. In Calm mode the Lore map and connections must not have outlines round every marker.
5. A quiz answer must be marked right or wrong in words, not only in colour.
6. A shared link opened for the first time must hide spoilers and ask, once.
7. A misspelt search must find the nearest word, without giving away a name the shield hides.
8. The search button must stay on the first line of the top bar on narrow phones.
"""
import functools
import http.server
import json
import pathlib
import sys
import threading

from playwright.sync_api import sync_playwright

DOCS = pathlib.Path(__file__).resolve().parent.parent / "docs"
FILE = "blade-runner-archive-progress.json"
problems = []


def check(ok, message):
    if not ok:
        problems.append(message)


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *args):
            pass
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(DOCS)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, f"http://127.0.0.1:{srv.server_port}/index.html"


def stored(pg, key):
    return json.loads(pg.evaluate("k => localStorage.getItem(k)", key) or "null")


def two_copies(ctx, base):
    a, b = ctx.new_page(), ctx.new_page()
    a.goto(base + "#era1")
    b.goto(base + "#era1")
    a.click("#i1 .rd-mark")
    b.click("#i2 .rd-mark")
    check(sorted(stored(b, "br-read")) == ["i1", "i2"], f"two open copies: saved {stored(b, 'br-read')}, expected i1 and i2")
    for name, pg in (("first", a), ("second", b)):
        try:
            pg.wait_for_function("BRReader.isRead('i1') && BRReader.isRead('i2')", timeout=3000)
        except Exception:
            problems.append(f"two open copies: the {name} one doesn't show both entries as read")
    a.click("#i2 .rd-mark")   # unmarking must carry over as well
    check(stored(a, "br-read") == ["i1"], "two open copies: unmarking an entry was not saved")
    a.close()
    b.close()


def reset_and_sync(ctx, base):
    gist = {"v": 1, "read": {"f1": [1, 5]}, "vk": {"f": 3}}

    def github(route):
        nonlocal gist
        if route.request.method == "PATCH":
            gist = json.loads(json.loads(route.request.post_data)["files"][FILE]["content"])
        route.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin": "*"},
                      body=json.dumps({"id": "abcdef0123", "files": {FILE: {"content": json.dumps(gist)}}}))

    def device():
        pg = ctx.new_page()
        pg.goto(base)
        return pg

    ctx.route("https://api.github.com/**", github)
    pg = device()
    pg.evaluate("localStorage.setItem('br-sync-token', 'fake'); localStorage.setItem('br-sync-gist', 'abcdef0123')")
    pg.reload()
    pg.wait_for_function("BRQuiz.scores().f === 3", timeout=5000)
    pg.click(".rb-reset")
    pg.click(".rb-reset")
    check(stored(pg, "br-vk") == {}, "reset left the quiz scores in place")
    pg.wait_for_timeout(4000)   # sync runs 2.5 seconds after a change
    check(gist.get("vk") == {} and gist.get("vkReset"), f"the reset did not reach the gist: {gist}")
    check(pg.evaluate("BRQuiz.scores()") == {}, "sync brought the quiz scores back after a reset")
    # another device that still has the old score
    pg.evaluate("localStorage.setItem('br-vk', '{\"f\": 3}'); localStorage.removeItem('br-sync-vk-reset')")
    pg.reload()
    pg.wait_for_timeout(2000)
    check(pg.evaluate("BRQuiz.scores()") == {} and gist.get("vk") == {}, "a second device kept its scores after a synced reset")
    pg.close()


def shield(ctx, base):
    pg = ctx.new_page()
    pg.goto(base)
    pg.evaluate("localStorage.setItem('br-shield', '1')")
    pg.goto(base + "#lore")
    pg.reload()
    shown = pg.evaluate("[...document.querySelectorAll('.tl-ev')].filter(e => e.querySelector('.lv')).map(e => e.querySelector('h3').textContent)")
    check(shown and set(shown) == {"Hidden event"}, f"shield: locked timeline events show {sorted(set(shown))[:4]}")
    labels = pg.evaluate("""[...document.querySelectorAll('.strip a')].filter(l => {
        const t = document.querySelector(l.getAttribute('href') + ' h3').textContent;
        return l.title.includes(t) || l.getAttribute('aria-label').includes(t); }).length""")
    check(labels == 0, f"shield: {labels} entry links still carry the entry's title")
    pg.click(".tl-ev .lv-show")
    check(pg.evaluate("[...document.querySelectorAll('.tl-ev h3')].some(h => h.textContent === 'A teacher in a new body')"), "shield: Show anyway doesn't bring the title back")
    pg.evaluate("localStorage.setItem('br-shield', '0')")
    pg.reload()
    check("Hidden event" not in pg.inner_text(".tl"), "shield off: timeline events are still hidden")
    check(pg.get_attribute(".strip a[href='#i1']", "title") == "The case nobody wants solved", "shield off: entry links lost their titles")
    pg.close()


def calm(ctx, base):   # the context asks for reduced motion
    pg = ctx.new_page()
    pg.add_init_script("localStorage.setItem('br-shield', '0')")
    pg.goto(base + "#lore")
    pg.wait_for_timeout(400)
    n, boxed = pg.evaluate("(() => { const c = [...document.querySelectorAll('.cx-n circle, .mp-pin circle')]; return [c.length, c.filter(x => getComputedStyle(x).outlineStyle !== 'none').length]; })()")
    check(n > 0 and boxed == 0, f"calm: {boxed} of {n} map and connection markers have a box round them")
    # the highlight itself must still work for a search result
    pg.click("#searchbtn")
    pg.fill("#searchinput", "fracktown")
    pg.wait_for_selector("a.sr")
    pg.click("a.sr")
    try:
        pg.wait_for_function("(() => { const e = document.querySelector('.jumped'); return e && getComputedStyle(e).outlineStyle === 'solid'; })()", timeout=2000)
    except Exception:
        problems.append("calm: a search result is no longer highlighted")
    pg.close()


def quiz(ctx, base):
    pg = ctx.new_page()
    pg.goto(base)
    pg.evaluate("localStorage.setItem('br-read', JSON.stringify([...document.querySelectorAll('article.issue[id^=f]')].map(a => a.id)))")
    pg.goto(base + "#film82")
    pg.reload()
    pg.click(".vk-btn[data-story=f]")
    pg.click(".vk-o >> nth=0")
    tags = pg.evaluate("[...document.querySelectorAll('.vk-tag')].map(t => t.textContent)")
    check(tags == ["✓ Correct"] or sorted(tags) == ["✓ Right answer", "✕ Your answer"], f"quiz: answers are labelled {tags}")
    pg.close()


def first_visit(ctx, base):
    pg = ctx.new_page()
    pg.goto(base + "#b12")
    pg.wait_for_selector(".askshield")
    check(pg.evaluate("document.getElementById('b12').classList.contains('veiled')"), "shared link: the entry is not hidden on a first visit")
    check(stored(pg, "br-shield") is None, "shared link: a choice was saved before the reader answered")
    pg.click(".as-show")
    check(not pg.evaluate("document.getElementById('b12').classList.contains('veiled')") and pg.locator(".askshield").count() == 0, "shared link: Show everything didn't")
    pg.reload()
    check(pg.locator(".askshield").count() == 0, "shared link: asked again after an answer")
    pg.evaluate("localStorage.clear()")
    pg.reload()
    pg.click(".as-hide")
    pg.reload()
    check(pg.locator(".askshield").count() == 0 and pg.evaluate("BRReader.shield()"), "shared link: Keep hidden was not remembered")
    pg.evaluate("localStorage.clear()")
    pg.goto(base + "#archive")
    pg.reload()
    check(pg.locator(".askshield").count() == 0 and not pg.evaluate("BRReader.shield()"), "front page: the spoiler question should only come with a link to something")
    pg.close()


def spelling(ctx, base):
    pg = ctx.new_page()
    pg.goto(base)
    pg.click("#searchbtn")

    def search(q):
        pg.fill("#searchinput", q)
        pg.wait_for_timeout(300)
        return pg.inner_text("#searchstatus"), pg.locator("a.sr").count()
    for typed, meant in (("racheal", "rachael"), ("deckerd", "deckard"), ("voigt kampf", "voight kampf"), ("tyrrell", "tyrell"), ("Walace", "wallace")):
        status, n = search(typed)
        check(n > 0 and f"Showing “{meant}”" in status, f"search: {typed!r} gave {status!r}")
    status, n = search("rachael")
    check(n > 0 and "Showing “" not in status, "search: a correctly spelt word was corrected")
    status, n = search("qqzzxxy")
    check(n == 0 and status == "No matches.", f"search: nonsense gave {status!r}")
    # Isaac is only named in Origins entries, so with the shield on a near miss must not name him
    pg.evaluate("localStorage.setItem('br-shield', '1')")
    pg.reload()
    pg.click("#searchbtn")
    status, n = search("isaca")
    check("isaac" not in status.lower() and n == 0, f"search: the shield was sidestepped by a misspelling ({status!r})")
    pg.close()


def top_bar(ctx, base):
    pg = ctx.new_page()
    for width in (320, 360, 375, 390, 412):
        pg.set_viewport_size({"width": width, "height": 800})
        pg.goto(base + "#lore")
        pg.evaluate("document.fonts.ready")
        same = pg.evaluate("(() => { const m = s => { const r = document.querySelector(s).getBoundingClientRect(); return r.top + r.height / 2; }; return Math.abs(m('#searchbtn') - m('nav.bar .brand')) < 8; })()")
        check(same, f"top bar: the search button wraps at {width} px")
    pg.close()


def main():
    srv, base = serve()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        errors = []
        for test in (two_copies, reset_and_sync, shield, calm, quiz, first_visit, spelling, top_bar):
            ctx = browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce", service_workers="block")
            ctx.set_default_timeout(15000)
            ctx.on("weberror", lambda e: errors.append(str(e.error)))
            test(ctx, base)
            ctx.close()
        problems.extend(f"page error: {e}" for e in errors)
        browser.close()
    srv.shutdown()
    if problems:
        print(f"{len(problems)} problem(s):\n")
        print("\n".join(problems))
        sys.exit(1)
    print("Progress and spoiler-shield tests passed.")


if __name__ == "__main__":
    main()
