# Little Alphas Teacher Hub

A fast, login-free resource for Australian teachers running classroom robotics with
LEGO® SPIKE™ Essential, LEGO® SPIKE™ Prime and VEX IQ (2nd gen). Every official project
is listed; each opens a page with:

1. **Before you teach** — 2-minute PD: three things to know, two mistakes to expect, a short video
2. **Explain it** — Sense → Decide → Act, real-world link, the STEM behind it, vocabulary, explainer video
3. **Build & code** — staged A/B/C approach and a code sample (Word Blocks / SPIKE Python / VEXcode Python)
4. **Curriculum** — Australian Curriculum v9.0 Digital Technologies codes, full wording, and why the project is evidence
5. **Assess** — 4×4 rubric, evidence to collect, exit ticket
6. **Run it** — minute-by-minute run sheet, 10-minute prep list, "message us" promise
7. **Resources** — official LEGO/VEX lesson page, Little Alphas packs

## Why this exists
LEGO's Australian lesson pages still cite Australian Curriculum **v8.4** codes (ACTDIP0xx).
VEX provides no Australian mapping at all. Neither gives a non-specialist teacher a rubric or a
run sheet. Roboriseit (a commercial competitor) is a paid, token-based desktop app with no
curriculum layer. This hub is the Australian layer on top of the kits schools already own.

## Status (Dec 2026)
- `index.html` — working prototype, single file, no build step. 105 projects:
  - SPIKE Essential: **37 lessons / 5 units, verified against education.lego.com/en-au** incl. durations and levels
  - SPIKE Prime: **40 lessons / 6 units, verified against education.lego.com/en-au** incl. durations, levels, official links
  - VEX IQ: 28 STEM Lab lessons / 8 units + Little Alphas original "Colour Sorter"
- Only *Colour Sorter* is "Ready to run" (full pack in `packs/colour-sorter/`). Everything else is "Indexed":
  the explainer/rubric/run sheet are generated from the project's band and focus and must be replaced by
  written content as each pack is produced.
- `packs/colour-sorter/` — the 11-page VEX IQ pack as Design-canvas artboards (`.dc.html`) — source for the PDF pack.

## Planned architecture (agreed 18 Dec 2026)
- Static site, no logins, hosted on Cloudflare Pages or GitHub Pages at a `littlealphas.com.au` sub-domain.
- Content moves from the JS array in `index.html` to one Markdown/JSON file per project, edited through a
  browser CMS (Decap CMS or Pages CMS) — no code needed to update.
- "Ask about this project" form on every page → email + sheet → answers feed each project's FAQ.
- Live chat widget on class days (Tawk.to / Crisp free tier).
- Later: an AI assistant that answers only from the hub's own pages.
- Videos: unlisted YouTube/Vimeo, embedded. Produced from Tatiana's real-lesson voice recordings → script →
  storyboard → animated explainer; teacher never has to present.
- Deliberately excluded: student accounts, progress tracking, tokens, native apps (keeps it fast, free and
  outside ST4S scope until a state school asks).

## Next steps
1. Confirm sub-domain (`teach.littlealphas.com.au`) and host (Cloudflare Pages).
2. Move project data to per-project files; wire the CMS.
3. Flip Benowa Prep (SPIKE Essential) and Year 1 projects to "Ready to run" from Term 4 '26 recordings.
4. Produce the six "PD in 5 minutes" Prime shorts.
5. Verify the VEX IQ unit list against education.vex.com (SPIKE Essential and Prime are done).

## Curriculum mapping rule
Codes are assigned by year band + focus (see `BANDS` in `index.html`): core algorithm/implementation codes for
every project; "define problem / generate designs" codes for Engineering and Competition projects; "evaluate"
codes for culminating projects and competitions; "digital systems" for sensor projects. 18 v9.0 codes in use.
To be checked once by a Head of Curriculum.
