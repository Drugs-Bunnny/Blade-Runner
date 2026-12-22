# Blade Runner Archive

An unofficial fan archive of the Blade Runner saga from 2009 to 2099. It covers every comic, film, game, short and anime in story order, with full-spoiler synopses: comics issue by issue, *Black Lotus* and *Blade Runner 2099* episode by episode, and the films and the 1997 game part by part.

**Live site:** https://drugs-bunnny.github.io/Blade-Runner/

![The archive's front page: a neon Los Angeles skyline under the title Blade Runner Archive](docs/img/screen-hub.png)

## What's in it

- **Three eras**
  - Era I · Before the Blackout, 2009–2019: Origins, Tokyo Nexus, Tokyo Nexus: To Lose Is to Win, Tokyo Nexus: Die With Honor, Blade Runner (1982), the 1997 game, Blade Runner 2019
  - Era II · After the Blackout, 2022–2039: Black Out 2022, Blade Runner 2029, Black Lotus (anime and both comics), 2036: Nexus Dawn, Blade Runner 2039
  - Era III · The Wallace Age, 2048–2099: 2048: Nowhere to Run, Blade Runner 2049, Blade Runner 2099
- **Character files.** Dossiers for 24 people who appear in more than one story, each linking to every appearance in order.
- **Lore.** A section of its own with four parts:
  - A timeline from 2007 to 2099, with world events and where each story sits.
  - A glossary of terms like the Nexus models, the Blackout and the Voight-Kampff test. Terms in the synopses have a dotted underline; tap one for its definition.
  - A web of connections between the characters. Tap a name to see who they're tied to and how.
  - An original map of California, Nevada and Baja, with Tokyo and the off-world colonies as insets. Tap a place to see the stories set there.
- **Voight-Kampff tests.** Finishing a story unlocks a short quiz on it. Get four in five right to pass as human. Your best score is kept until you reset your progress.
- **Reading tracker.** Mark each issue or episode as read, watched or played, see your progress for each story, era and the whole archive, and use Continue to jump to the next unread entry.
- **Search.** Search every synopsis, character file and story intro from the top bar, or press `/` or Ctrl+K. With the spoiler shield on, matches in unread entries are counted but not shown. A misspelt word finds the nearest one that exists ("racheal" shows Rachael).
- **Share links.** Every story banner and every issue or episode has a *Copy link* button. The link opens the archive at that spot, so you can point a friend at one issue. The buttons are hidden in the Claude copy, which has no address of its own.
- **Spoiler shield.** An optional mode that blurs everything you haven't marked yet. Tap any entry to reveal it. Someone who opens a shared link for the first time starts with it on, and is asked once whether to keep it.
- **Original art and sound.** A neon poster for every story, five generative ambient tracks, and city-street rain. Everything is drawn and played live in the browser. The music keeps playing as you move around the page, and phones show lock-screen controls.
- **Film touches.**
  - Each era has its own sky: amber smog and flare stacks for Era I, neon rain and billboards for Era II, orange dust for Era III, with searchlights and a patrol spinner over the city.
  - Tap a poster to "enhance" it on an ESPER screen.
  - Finishing a story leaves an origami figure on its banner.
  - A short LAPD terminal start-up plays once per visit, and the neon headings flicker now and then.
  - Optional interface sounds (the Sounds chip in the player, off by default): a Voight-Kampff chirp when you mark an entry and a spinner passing when you change era.
  - Finding your way: the sub-menu marks the part of the era you are in, every story with three or more entries has a sticky strip of entry numbers under the top bar (a dot shows what you have read), a back-to-top button appears down the page, and the music player can shrink to one button (it starts that way on a phone and remembers your choice).
  - Reduced-motion settings turn the animation off, and so does the *Calm* chip in the player, for anyone whose device doesn't ask for it. It stills the city, rain and flicker, and the choice is remembered. A device that already asks for reduced motion shows the chip as on.

| Era page | Character files | Phone |
| --- | --- | --- |
| ![Black Lotus section with its poster](docs/img/screen-era.png) | ![Character dossiers](docs/img/screen-files.png) | ![An issue card on a phone](docs/img/screen-phone.png) |

- **Sync across devices.** Tap *Sync* in the bar at the top of any page to keep reading progress and quiz scores in step on your phone, tablet and computer. Progress is saved to a private gist in your own GitHub account, using a token with only the *gist* permission that you paste in once. A connected device shows a setup code for adding the next one. Each change is timestamped, so devices merge rather than overwrite each other. Sync is in the GitHub Pages copy only.
- **Install it and read offline.** On Android, open the site in Chrome and tap *Install as an app* at the foot of the front page, or choose *Add to Home screen* from the browser menu. It then opens full-screen from its own icon. After one visit, the whole archive works without a connection, music included.

![The Lore timeline](docs/img/screen-lore.png)

Reading progress, quiz scores and the spoiler setting are saved in the visitor's own browser. Nothing is sent anywhere unless you turn on sync, which talks only to GitHub, using your own token. The fonts come from the site itself, so loading the page makes no requests to other sites.

## Layout

| Path | What it is |
| --- | --- |
| `src/pages/` | The page content: `archive.html` (the hub), `era1.html`–`era3.html` (the synopses and their sources), `people.html` (character files) and `lore.html` (the Lore section's frame) |
| `src/styles/` | `base.css` (palette, type, layout), `site.css` (shared components), `reader.css` (tracker and spoiler shield), `fx.css` (film touches), `lore.css` (Lore and the quizzes), `sync.css` (the sync button and dialog), `motion.css` (reduced motion) |
| `src/scripts/` | `city.js` (skyline and rain animation), `score.js` (music and rain sound), `art.js` (posters), `reader.js` (tracker and shield), `wayfind.js` (sub-menu marker, entry strips, back to top, shrinking player), `share.js` (copy-link buttons), `search.js` (search), `fx.js` (ESPER, origami, start-up screen, neon flicker), `sfx.js` (interface sounds), `motion.js` (reduce motion), `lore-data.js` (glossary, timeline, connections, places and quiz questions), `lore.js` (draws the Lore section and the underlined terms), `quiz.js` (Voight-Kampff tests), `sync.js` (GitHub gist sync, Pages copy only), `router.js` (switching views) |
| `src/shell/` | Page furniture: hero text, sub-navigation, the music player, the start-up and ESPER overlays, icon and social tags |
| `src/fonts/` | The five typefaces (Jost, Sorts Mill Goudy, Michroma, Barlow, Share Tech Mono) as Latin-subset WOFF2 files, with their licence. The GitHub Pages copy serves them itself; nothing is fetched from Google Fonts |
| `src/pwa/` | The app manifest, the offline service worker and its registration, used by the GitHub Pages copy only |
| `.github/workflows/` | `check.yml`, which runs `tools/check.py` on every push and pull request |
| `build.py` | Assembles everything into one page |
| `docs/` | The built site, served by GitHub Pages, plus its images and fonts |
| `tools/check.py` | The checks that run on every push (see Checking) |
| `tools/test_keyboard.py`, `test_share.py`, `test_offline.py`, `test_hardening.py`, `test_motion.py`, `test_nav.py`, `test_official.py`, `test_progress.py` | The browser tests that run beside them: keyboard use of the pop-ups, the copy-link buttons, working offline, the Calm chip, the official links and trailer buttons, and two defensive checks (stored scores, sync setup codes) |
| `tools/make_files.py` | Regenerates `src/pages/people.html` from the character data |
| `tools/make_images.py` | Renders the link preview card, icons and the screenshots above |

For how to build, publish and add stories, and what's still open, see [MAINTAINING.md](MAINTAINING.md).

## Building

Requires Python 3 and nothing else.

```sh
python3 build.py
```

This writes `docs/index.html`, `docs/manifest.webmanifest`, `docs/sw.js` and `docs/fonts/` for GitHub Pages, and `build/archive.html` for the Claude artifact copy. Commit `docs/` along with your source changes.

Each build is stamped with a build number and date, shown at the foot of every page and on the start-up screen. The number is the commit the build belongs to: the commit count so far, plus one if there are uncommitted source changes. So build and commit together, and the number on the live site matches the commit that published it.

## Checking

```sh
python3 tools/check.py
```

This needs Python 3, Node (to read the Lore data) and a full git clone. It checks that every id is unique and every in-page link, sub-menu entry and poster lands on something real; that the story keys in the tracker, search, glossary, timeline, connections and quizzes all exist, and that the six places that list the stories (tracker, search, Lore, quizzes, origami and character files) agree with each other; that each quiz question has four distinct answers; and that `docs/` matches a fresh build of the sources (build number and date are ignored). GitHub runs the same script on every push and pull request, so a forgotten `python3 build.py` or a mistyped link shows up as a red cross. Add `--no-build` to skip the last check.

```sh
pip install playwright && playwright install chromium
python3 tools/test_keyboard.py
python3 tools/test_share.py
python3 tools/test_offline.py
python3 tools/test_hardening.py
python3 tools/test_motion.py
python3 tools/test_nav.py
python3 tools/test_official.py
python3 tools/test_progress.py
```

The first one drives the built site (`docs/`) with the keyboard alone, in Chromium. The four pop-ups that cover the page (search, sync, the ESPER image and the Voight-Kampff test) must keep Tab inside themselves, close on Escape and hand focus back to the control that opened them, and every control on the Lore and Character files pages must show a visible change when it has focus. It takes about a minute and runs in GitHub as a second job.

The others work the same way. `test_share.py` checks the copy-link buttons. `test_offline.py` visits once, switches the network off and checks that every view and font still works and that nothing is fetched from another site. `test_hardening.py` checks that a damaged stored score or a made-up sync setup code can't do anything. `test_motion.py` checks the Calm chip. `test_nav.py` checks the sub-menu marker, the sticky entry strips (that a jumped-to entry lands clear of them), back to top, and that the player shrinks and remembers it. `test_official.py` checks that the official links are safe, that a trailer is only a button until clicked (nothing is requested from YouTube first) and that it plays and closes. `test_progress.py` checks that two open copies keep each other's progress, that a reset clears quiz scores (and stays cleared through sync), that the spoiler shield hides titles that give things away, that Calm mode leaves the map and connections unboxed, that a first-time shared link hides spoilers and asks, that search forgives typos, and that the search button stays on the top line on narrow phones.

To refresh the images, you also need [Playwright for Python](https://playwright.dev/python/) with Chromium:

```sh
python3 tools/make_images.py
```

## Credits

This is an unofficial fan project. Blade Runner is owned by Alcon Entertainment, and the comics are published by Titan Comics. The synopses are original summaries; the sources are listed at the foot of each era. All artwork and music on the site are original and generated in the browser. No official images or audio are used. The typefaces (Jost, Sorts Mill Goudy, Michroma, Barlow and Share Tech Mono) are used under the SIL Open Font License; see `src/fonts/LICENSE.txt`.
