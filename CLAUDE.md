# Blade Runner Archive

An unofficial fan archive of the Blade Runner saga, built into a single page and served by GitHub Pages. Owner: Neil.

**Read `MAINTAINING.md` before changing anything.** It has the full build steps, the checklist for adding a story, where each feature lives, and the open items. This file holds only what must never be missed.

## Rules that must not change

- **No copyrighted material.** No official covers, stills, character likenesses, film logos or title lettering, soundtrack audio, or real brands. Posters, icons, music and sounds are original and generated in code. Official art is linked, never copied (`src/scripts/official.js`).
- **Synopses are original summaries.** Every fact comes from a source listed in that era's footer. If only a publisher blurb exists, say so on the page; never invent plot.
- **Respect the spoiler shield** in anything new (`s:` story keys in `lore-data.js`, `data-spoils` on files).

## Every change

1. Edit `src/` (or `tools/make_files.py` for character files, then run it). Never edit `docs/` by hand.
2. Run `python3 build.py`, then `python3 tools/check.py`.
3. Run the browser tests that apply (listed in `MAINTAINING.md`).
4. Commit the sources and `docs/` together, as Neil: `git -c user.name="Neil" -c user.email="noreply@users.noreply.github.com" commit`.
5. After the change is on `main`, republish the Claude copy from `build/archive.html` (address in `MAINTAINING.md`).

## Branches and pull requests

The build number is the commit count, so `main` only moves by **fast-forward**. Don't use GitHub's merge or squash buttons.

- The check on a pull request tests the branch's own head, not GitHub's merge commit (`ref:` in `.github/workflows/check.yml`), so it should be green. If "docs/index.html is out of date" appears there, the branch really needs a rebuild.
- If `main` has moved, rebase the branch, rebuild and commit again before fast-forwarding.

## Background

`notes/` holds dated research and fact-check records, including where sources disagree and what the site says. Look there before changing a disputed plot point. They are records of their date; `MAINTAINING.md` has the current state.
