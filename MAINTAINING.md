# Maintaining the Blade Runner Archive

Notes for whoever works on this next, including Claude in a new chat. Read this before changing anything. `README.md` describes the site; this file covers how it's built, published and extended, and what's still open.

## Where things live

- **Live site:** https://drugs-bunnny.github.io/Blade-Runner/ (GitHub Pages, serves `docs/` on `main`).
- **Repo:** https://github.com/Drugs-Bunnny/Blade-Runner. Owner: Neil (Stavanger, Norway).
- **Claude copy:** the artifact at https://claude.ai/artifact/JyUf7D2rmckeP4CuA6udPy, republished from `build/archive.html` after every change. It has no sync and can't be installed; everything else matches the site. It replaced the old copy (claude.ai/artifact/XjsYR8yiFfd5RzPz5aGpXj, frozen at build 40) on 9 Dec 2026.

## Rules that must not change

- **No copyrighted material.** No official covers, stills, character likenesses, film logos or title lettering, soundtrack or "Blade Runner Blues" audio, and no real brands in the city's billboards. All posters, icons, music and sounds are original and generated in code.
- **Synopses are original summaries.** Every fact comes from a source listed in that era's footer. If only a publisher blurb exists, say so on the page rather than invent plot.
- **Spoilers:** the site is full-spoiler by design, but anything new must respect the spoiler shield (`s:` story keys in `lore-data.js`, `data-spoils` on files).

## Building and publishing

1. Edit files under `src/` (and `tools/make_files.py` for character files, then run `python3 tools/make_files.py`).
2. Run `python3 build.py`. It writes `docs/index.html`, `docs/sw.js`, `docs/manifest.webmanifest`, `docs/fonts/` and `build/archive.html`. The build number is the commit count plus one when sources are uncommitted, so build, then commit sources and `docs/` together, and the footer matches the commit. A commit that changes only `docs/` leaves the number one behind and `tools/check.py` fails.
3. Run `python3 tools/check.py` (duplicate ids, broken `#` links, story keys, Lore data, and whether `docs/` is up to date; GitHub runs it on every push too). Then run the browser tests (`tools/test_keyboard.py`, `test_share.py`, `test_offline.py`, `test_hardening.py`, `test_motion.py`, `test_nav.py`, `test_official.py`) after any change to a pop-up or to focus styles (it needs Playwright; GitHub runs it too), and test in Playwright at 390 px and 1280 px wide: no page errors, no horizontal overflow. `test_offline.py` fails if a new file the page loads isn't in the service worker's cache list. A new pop-up that covers the page should be `role="dialog"` with `aria-modal="true"`; `overlay.js` then keeps Tab inside it automatically. Serve `docs/` with `python3 -m http.server` (the service worker and sync need http, not file://).
4. Commit as Neil (`git -c user.name="Neil" -c user.email="drugsbunny83@gmail.com" commit`), then `git fetch origin main && git push origin main`. Merge branches fast-forward only, so the build number stays right. Deleting branches on GitHub is refused from Claude's sessions, so Neil deletes merged branches himself. The `gh` CLI token hasn't worked in this setup; plain git through the proxy does.
5. Republish the artifact from `build/archive.html` to the URL above.
6. Optional: `python3 tools/make_images.py <path to @fontsource node_modules>` refreshes the README screenshots, icons and favicon PNG. Install `@fontsource/jost @fontsource/sorts-mill-goudy @fontsource/michroma @fontsource/barlow @fontsource/share-tech-mono` from npm for real fonts. The site's own copies of those fonts are in `src/fonts/` (the Pages build serves them itself; the Claude copy still loads Google Fonts).

## Adding a story (checklist)

Each story has a short key (`i` Origins, `tn` Tokyo Nexus, `tw` To Lose Is to Win, `dh` Die With Honor, `f` the 1982 film, `gm` the game, `b` 2019, `bo` Black Out, `c` 2029, `l` Black Lotus, `ll` Leaving L.A., `lv` Las Vegas, `dawn` Nexus Dawn, `d` 2039, `run` Nowhere to Run, `g` 2049, `cora` Blade Runner 2099). Entries use the key plus a number as their id (`tw1`, `g3`). A new story needs the following. `python3 tools/check.py` compares the story lists in `reader.js`, `search.js`, `lore.js`, `quiz.js`, `fx.js` and `make_files.py` and fails if one is missing a story or points at a different anchor, so run it before committing.

- a `<section id="...">` with a `.vol-banner` and `article.issue` entries in the right `src/pages/eraN.html`, plus sources in that page's footer;
- `STORIES` in `src/scripts/reader.js` (name, anchor, verb read/watched/played);
- `STORY` in `src/scripts/search.js`, `NAMES` in `src/scripts/lore.js`, `ANCHOR` and `NAME` in `src/scripts/quiz.js`, `STORIES` (origami figure) in `src/scripts/fx.js`, `STORY` in `tools/make_files.py`;
- a poster in `ART` in `src/scripts/art.js`, keyed by the section id (this also adds the banner cover);
- quiz questions under its key in `quiz` in `src/scripts/lore-data.js` (first option is the right one), plus timeline, glossary and map entries there if it adds world events, terms or places;
- `src/shell/subnav.json`, and the hub's reading-order list and poster wall in `src/pages/archive.html`;
- character files for anyone now in two or more stories (`tools/make_files.py`), the subnav "people" list, and the "N people" count on the hub and in the README.

## Official art: links, never copies

Official images stay on the owners' sites. `src/scripts/official.js` puts a small "Official" row on a story banner: a link to the comic's page on titan-comics.com (`/comics/series/<id>-<slug>/`) and/or the studio's own YouTube trailer, which loads only when clicked (youtube-nocookie.com). Open the page or the video and check the uploader before adding a line; `tools/check.py` rejects any other host or a malformed video id. Checked 28 Oct 2026: six Titan series pages, and trailers from Warner Bros. (1982 Final Cut, 2049) and Adult Swim (Black Lotus), and the three 2017 prequel shorts (Black Out 2022, Nexus Dawn 2036, Nowhere to Run 2048) as uploaded by Warner Bros. Not yet covered: To Lose Is to Win, Leaving L.A. and Las Vegas (no Titan series page of their own was found). Added 9 Dec 2026: the Blade Runner 2099 final trailer (`1d4x_eSdqNc`), uploaded by Prime Video and embedded on Amazon's own announcement page. Still no hosting of covers, stills or logos: permission from Alcon, Warner Bros. or Titan would be needed first.

## Features and where they live

City animation and era moods (`city.js`), generative music and rain (`score.js`), posters (`art.js`), tracker and spoiler shield (`reader.js`), copy-link buttons (`share.js`), finding your way (`wayfind.js`: sub-menu "you are here", the sticky entry strips built from each section's `article.issue` entries, back to top, and the shrinking player; a section needs three or more entries to get a strip, and `subnav.json` items may carry a third value to put a divider before them), reduce motion (`motion.js` and `motion.css`; scripts ask `BRMotion.reduced()`, and any new reduced-motion rule in a stylesheet must be repeated in `motion.css`, which `tools/check.py` enforces), search (`search.js`), Lore: timeline, glossary, connections, map (`lore-data.js`, `lore.js`), Voight-Kampff quizzes (`quiz.js`), ESPER zoom, origami badges, boot screen and neon flicker (`fx.js`), interface sounds (`sfx.js`), back-button handling for pop-ups (`overlay.js`) and pages (`router.js`), GitHub gist sync (`sync.js`, Pages copy only), offline app (`src/pwa/`).

Neil's choices worth keeping: rain is "option D" without drips or traffic swooshes, with the synth well above it; interface sounds are off by default; the favicon and app icon are the eye (option A).

## Open items

- **Blade Runner 2099** is in (3 Dec 2026): eight episodes, ids `cora1` to `cora8`, key `cora`, verb watched, in `#br2099` of `era3.html`, with a quiz. Where recaps disagree, the page follows the majority or leaves the point open; the notes are in the project doc `claude/br2099-research-2026-11-28.md`. The finale's open questions (whose hand leaves the birthing bag, whether Cora is still human) are left open on purpose.
- **Die With Honor** (`dh`) has no Voight-Kampff quiz yet; add one when the series has enough plot to ask about.
- **To Lose Is to Win #2 to #4** are written from Titan's descriptions only. Upgrade them when reviews with plot details appear, or when Neil says what happens, and add quiz questions.
- **Ideas Neil hasn't taken up yet:** personal notes and star ratings per issue (synced), a monthly check for new releases with a "Coming soon" panel, a list of all Voight-Kampff tests, and letting a test be taken before finishing a story.
- **Declined:** a "where to get it in Norway" guide.
