# Maintaining the Blade Runner Archive

Notes for whoever works on this next, including Claude in a new session. Read this before changing anything. `README.md` describes the site; this file covers how it's built, published and extended, and what's still open. `CLAUDE.md` is the short version that Claude Code loads by itself.

## Where things live

- **Live site:** https://drugs-bunnny.github.io/Blade-Runner/ (GitHub Pages, serves `docs/` on `main`).
- **Repo:** https://github.com/Drugs-Bunnny/Blade-Runner. Owner: Neil (Stavanger, Norway).
- **Claude copy:** the artifact at https://claude.ai/artifact/JyUf7D2rmckeP4CuA6udPy (slug `918e0d76-0ca1-4f5b-a14c-d20cf90845d4`), republished from `build/archive.html` after every change. It has no sync and can't be installed; everything else matches the site. It replaced the old copy (claude.ai/artifact/XjsYR8yiFfd5RzPz5aGpXj, frozen at Build 040) on 9 Dec 2026, because sessions on Neil's current account can't see the old one.
- **Research and fact-checks:** `notes/`. Each file is a record of its date, so a branch it calls unmerged has since been merged.

## Rules that must not change

- **No copyrighted material.** No official covers, stills, character likenesses, film logos or title lettering, soundtrack or "Blade Runner Blues" audio, and no real brands in the city's billboards. All posters, icons, music and sounds are original and generated in code.
- **Synopses are original summaries.** Every fact comes from a source listed in that era's footer. If only a publisher blurb exists, say so on the page rather than invent plot.
- **Spoilers:** the site is full-spoiler by design, but anything new must respect the spoiler shield (`s:` story keys in `lore-data.js`, `data-spoils` on files). Story banners, volume intros and era intros always show, and search finds them, so keep plot turns out of them.

## Building and publishing

1. Edit files under `src/`. Character files live in `tools/make_files.py`; after editing it, run `python3 tools/make_files.py`.
2. Run `python3 build.py`. It writes `docs/index.html`, `docs/sw.js`, `docs/manifest.webmanifest`, `docs/fonts/` and `build/archive.html`.
   - **Build number:** it's the commit count, plus one when anything outside `docs/` is uncommitted (a change to this file alone counts). So make the change, build, then commit it and `docs/` together, and the footer matches the commit.
   - **Don't commit `docs/` on its own:** a commit that changes only `docs/` leaves the number one behind, and `tools/check.py` fails.
   - **Rebuilding just to republish the Claude copy** changes the date stamp in `docs/index.html`. Discard that with `git checkout -- docs/index.html` rather than committing it on its own.
3. Run `python3 tools/check.py`. It checks duplicate ids, broken `#` links, story keys and Lore data, and whether `docs/` is up to date; GitHub runs it on every push too.
   - **Browser tests:** after any change to a pop-up or to focus styles, run `tools/test_keyboard.py`, `test_share.py`, `test_offline.py`, `test_hardening.py`, `test_motion.py`, `test_nav.py`, `test_official.py` and `test_progress.py`. They need Playwright, and GitHub runs them too. `test_offline.py` fails if a new file the page loads isn't in the service worker's cache list.
   - **Layout check:** test in Playwright at 390 px and 1280 px wide: no page errors, no horizontal overflow. Serve `docs/` with `python3 -m http.server`, because the service worker and sync need http, not file://.
   - **New pop-ups:** a pop-up that covers the page should be `role="dialog"` with `aria-modal="true"`; `overlay.js` then keeps Tab inside it automatically.
4. Commit as Neil with `git -c user.name="Neil" -c user.email="noreply@users.noreply.github.com" commit`. Then run `git fetch origin main && git push origin main`.
   - **Branches:** merge fast-forward only, so the build number stays right. GitHub's merge button adds a commit, and squashing removes some; either one makes `tools/check.py` fail on `main`.
   - **If the merge button was used anyway:** rebuild on `main` with a small source change (a note here is enough) and commit both together. PR 1 (18 Dec 2026) was merged that way and fixed like this.
   - **Pull requests:** since 18 Dec 2026 the check on a pull request checks out the branch's head (`ref:` in `check.yml`). Before that it tested GitHub's merge commit, which is one commit ahead, so it always failed with `docs/index.html` out of date. A red check there now means a real problem.
   - **Deleting branches:** GitHub refuses this from Claude's chat sessions (HTTP 403), so give Neil the name of a merged branch and he deletes it from the repo's Branches page.
   - **`gh`:** in those sessions its token hasn't worked for writes; plain git does. `gh api` works for reading check results.
5. Republish the Claude copy from `build/archive.html` to the address above. Use `publish_files` with the slug and the live `base_version` from `get_artifact`.
6. Optional: `python3 tools/make_images.py <path to @fontsource node_modules>` refreshes the README screenshots, icons and favicon PNG.
   - **Fonts:** for the real fonts, install `@fontsource/jost @fontsource/sorts-mill-goudy @fontsource/michroma @fontsource/barlow @fontsource/share-tech-mono` from npm.
   - **Where the site's fonts live:** the site's own copies are in `src/fonts/`. The Pages build serves them itself; the Claude copy still loads Google Fonts.

## Adding a story (checklist)

Each story has a short key:

| Key | Story | Key | Story |
|---|---|---|---|
| `i` | Origins | `c` | 2029 |
| `tn` | Tokyo Nexus | `l` | Black Lotus |
| `tw` | To Lose Is to Win | `ll` | Leaving L.A. |
| `dh` | Die With Honor | `lv` | Las Vegas |
| `f` | the 1982 film | `dawn` | Nexus Dawn |
| `gm` | the game | `d` | 2039 |
| `b` | 2019 | `run` | Nowhere to Run |
| `bo` | Black Out | `g` | 2049 |
| | | `cora` | Blade Runner 2099 |

Entries use the key plus a number as their id (`tw1`, `g3`). A new story needs everything below. `python3 tools/check.py` compares the story lists in `reader.js`, `search.js`, `lore.js`, `quiz.js`, `fx.js` and `make_files.py`, and fails if one is missing a story or points at a different anchor, so run it before committing.

- **Page:** a `<section id="...">` with a `.vol-banner` and `article.issue` entries in the right `src/pages/eraN.html`, plus sources in that page's footer.
- **Tracker:** `STORIES` in `src/scripts/reader.js` (name, anchor, verb read/watched/played).
- **Story lists:** `STORY` in `src/scripts/search.js`, `NAMES` in `src/scripts/lore.js`, `ANCHOR` and `NAME` in `src/scripts/quiz.js`, `STORIES` (origami figure) in `src/scripts/fx.js`, and `STORY` in `tools/make_files.py`. A TV story also needs its key in `make_files.py`'s episode-label rule.
- **Poster:** an entry in `ART` in `src/scripts/art.js`, keyed by the section id. This also adds the banner cover.
- **Lore:** quiz questions under its key in `quiz` in `src/scripts/lore-data.js` (the first option is the right one), plus timeline, glossary and map entries if it adds world events, terms or places.
- **Navigation:** `src/shell/subnav.json`, plus the hub's reading-order list and poster wall in `src/pages/archive.html`.
- **Character files:** files in `tools/make_files.py` for anyone now in two or more stories, the subnav "people" list, and the "N people" count on the hub and in the README.

## Official art: links, never copies

Official images stay on the owners' sites. `src/scripts/official.js` puts a small "Official" row on a story banner: a link to the comic's page on titan-comics.com (`/comics/series/<id>-<slug>/`) and/or the studio's own YouTube trailer, which loads only when clicked (youtube-nocookie.com). Open the page or the video and check the uploader before adding a line; `tools/check.py` rejects any other host or a malformed video id. Checked 28 Oct 2026: six Titan series pages, and trailers from Warner Bros. (1982 Final Cut, 2049) and Adult Swim (Black Lotus), and the three 2017 prequel shorts (Black Out 2022, Nexus Dawn 2036, Nowhere to Run 2048) as uploaded by Warner Bros. Not yet covered: To Lose Is to Win, Leaving L.A. and Las Vegas (no Titan series page of their own was found). Added 9 Dec 2026: the Blade Runner 2099 final trailer (`1d4x_eSdqNc`), uploaded by Prime Video and embedded on Amazon's own announcement page. Still no hosting of covers, stills or logos: permission from Alcon, Warner Bros. or Titan would be needed first.

## Features and where they live

| Feature | Where |
|---|---|
| City animation, era moods and the painted hero backdrop | `city.js` (`backdrop()`) |
| Generative music and rain | `score.js` |
| Posters | `art.js` (see below) |
| Tracker and spoiler shield | `reader.js` |
| Copy-link buttons | `share.js` |
| Official links and trailers | `official.js` |
| Finding your way | `wayfind.js` (see below) |
| Reduce motion | `motion.js` and `motion.css` |
| Search | `search.js` |
| Lore: timeline, glossary, connections, map | `lore-data.js`, `lore.js` |
| Voight-Kampff quizzes | `quiz.js` |
| ESPER zoom, origami badges, boot screen, neon flicker | `fx.js` |
| Interface sounds | `sfx.js` |
| Back button: pop-ups and pages | `overlay.js`, `router.js` |
| GitHub gist sync (Pages copy only) | `sync.js` |
| Offline app | `src/pwa/` |

- **Finding your way (`wayfind.js`):** the sub-menu's "you are here", the sticky entry strips built from each section's `article.issue` entries, back to top, and the shrinking player. A section needs three or more entries to get a strip. Items in `subnav.json` may carry a third value to put a divider before them.
- **Posters (`art.js`, redone 18 Dec 2026):** one "case plate" series. Each story gets an abstract motif drawn from its own themes (a lifespan ring for the 1982 film, a braced spine for 2019, a dig section for 2049, a mask for 2099 and so on) over a layered, fogged city, with grain and a shared frame: case number in reading order (`ORDER`), story year, the banner's Japanese word (`jp`), title and a serial strip. Motifs must stay abstract: no recreated shots, poster layouts, logos or likenesses. A new story needs an `ART` entry with `jp` and a place in `ORDER`.
- **First visit by shared link (`reader.js`):** with a `#` address and nothing saved, the shield starts on and a small panel asks; `br-shield` is saved only when they answer. Browser tests that open a `#` address in a fresh browser should set `br-shield` first, or the panel covers what they click.
- **Reduce motion:** scripts ask `BRMotion.reduced()`. Any new reduced-motion rule in a stylesheet must be repeated in `motion.css`, which `tools/check.py` enforces.

Neil's choices worth keeping:
- Rain is "option D", without drips or traffic swooshes, with the synth well above it.
- Interface sounds are off by default.
- The favicon and app icon are the eye (option A).

## Open items

- **Blade Runner 2099:** the story itself is done.
  - **Episodes:** all eight have been live since 3 Dec 2026 (key `cora`, ids `cora1` to `cora8`, verb watched, in `#br2099` in `era3.html`), with a quiz.
  - **Trailer:** since 17 Dec 2026 the banner has Prime Video's final trailer.
  - **Lore (17 Dec 2026, Build 046):** glossary terms The Index, Nexus-1 and Mercer; Namaka (2076) on the timeline; new map places, with the ones that can't be placed listed as unmapped.
  - **Source conflicts:** the page follows the majority or leaves the point open; see `notes/br2099-research-2026-11-28.md`. The finale's open questions (whose hand leaves the birthing bag, whether Cora is still human) are left open on purpose.
  - **Still to do:** check the episodes against Wikipedia once it adds episode summaries. As of 17 Dec 2026 it still calls the show "upcoming", with none.
- **Die With Honor:**
  - #1 (4 Nov 2026) and #2 (2 Dec 2026) are out, but there are no reviews with plot detail yet. No quiz yet.
  - #2's entry is a placeholder, because Titan's description of #2 repeats #1's.
  - #3 is due on 13 Jan 2027. #4 has no description or date yet; watch Titan's March 2027 solicitations.
  - Listing sites that show To Lose Is to Win's collection blurb for #2 are wrong. So is Titan's series page showing #2 on 17 Feb 2027: release lists and the digital edition confirm 2 Dec.
- **To Lose Is to Win:**
  - #2 was filled in on 22 Dec 2026 from The Dragon's Cache review (9 June 2026) and Titan's description.
  - #3 and #4 are written from Titan's descriptions only. Upgrade them when reviews with plot details appear, or when Neil says what happens, and add quiz questions.
  - A lead: AvP Central's page on Mead (avpcentral.com/blade-runner/mead) describes Miyuki's autopsy (tetrodotoxin) and Mead's suspicion of Alura, but doesn't say which issues they come from, so the site doesn't use them yet.
- **Settled on 9 Dec 2026:**
  - Isobel snapping Selwyn's neck in 2019 #12 is confirmed by AvP Central and The Daily Fandom.
  - Wojciech's rank is still disputed (captain or chief), so the 2019 entries call her Ash's "boss".
  - The page already explains why it uses "Rumika" rather than "Rumiko".
- **Ideas Neil hasn't taken up yet:**
  - personal notes and star ratings per issue (synced)
  - a monthly check for new releases, with a "Coming soon" panel
  - a list of all Voight-Kampff tests
  - letting a test be taken before finishing a story
- **Declined:** a "where to get it in Norway" guide.
