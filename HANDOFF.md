# HANDOFF — dual-agent baton (Claude ↔ codex)
<!-- Read before editing; update before ending a substantive session.
     Baton, not archive: detail goes to git log.
     Keep under ~80 lines; prune Last sessions to 5. -->

Repo = www.humlab.co (GitHub Pages, cchaeha/website3, branch main). Static HTML,
Pixelarity "Formula" template. No build step: push to main = deploy.

## In flight — do not finalize without taking ownership
- (none — everything through the ASU transition + colorway update is pushed)
- External (Chris, not an agent): Benzamin redesign proposal — needs §02 rewritten
  for the right lab (it analyzes ASU's Humanities Lab program, not HUM.Lab), a
  humlab.co-vs-asu.edu domain decision, and a configuration pick.

## Open defects — flagged, unowned
- team.html — alumni cards keep student-era titles ("MS in Epidemiology Student",
  "Expected 2026"); update with grad years / destinations when known.
- images/ — unused Tucson-era media (test4.webm, tucsonvid.mp4, test.mov,
  banner.mp4/webm, tucson2.jpeg, image1.jpg) bloats the repo; safe to delete.

## Last sessions (newest first, max 5)
- codex: 2026-11-28 - Updated the unlisted NYC heat replay: shared 11-13 July reference (held share 7.7%), whole-percent more/fewer calls headline, and a 4.5 s geographic ending with 14-21 July ZIP-area held shares. Fewer than 50 calls/no study data are hatched. Original hourly counts, held shares, temperature, map paths and first 337 frame durations reproduce exactly. Desktop/mobile playback and unlisted checks pass; other replays/public pages unchanged. Recipe: EMSNYC presentations/nyc_heat_web_20261128/.
- codex: 2026-11-22 - Clarified Arizona's daily-high strip with its five labeled Fahrenheit ranges and a marker/outline on the current day. The large temperature numeral changes hue with the same bins, using readable foreground colors. Original source data, strip/map palettes, paths and all GIF/MP4 timings preserved; NYC media untouched. Recipe/checks: EMSNYC presentations/web_style_20261122/.
- codex: 2026-11-22 - Restored Arizona's actual older light theme: original cream background, dark ink and unchanged source orange/ochre palette arrays. Its webpage is light too; the refined typography/layout remains. Source theme equality, numeric states, paths and timing verified; NYC media untouched. Recipe: EMSNYC presentations/web_style_20261122/.
- codex: 2026-11-22 - Restored warm orange to the Phoenix-area replay at Chris preference. Kept the flat layout and typography; map bins, values, windows and timing are unchanged. NYC media untouched. Recipe: EMSNYC presentations/web_style_20261122/ (render/encode mesa only).
- codex: 2026-11-22 - Restyled all three unlisted replays and their pages at Chris request: flat charcoal, Helvetica, plain metrics and event colors. Original data, chart/map paths, comparisons, frame counts and GIF timing vectors preserved; MP4 timestamps verified. Desktop/mobile playback, menus, range requests, reduced motion and noindex pass. Existing public site files unchanged; presentation untouched. Recipe: EMSNYC presentations/web_style_20261122/.

## Standing rules (binding for both agents)
- The visualization collection is unlisted at Chris request (Nov 22). Keep every replay and the gallery out of existing public pages, navigation and sitemaps; retain noindex metadata. Anyone with a URL can view it; there is no authentication gate.
- Replay-specific page styles stay in visualizations/visualizations.css; keep changes scoped to this collection.
- Keep the Phoenix-area replay's original cream background, dark ink and original orange/ochre source palettes at Chris preference; refine typography and layout within that older light theme.
- team.html and work.html carry their OWN inline <style> blocks. Any sitewide
  color/style change must hit main.css AND each page's inline styles (violated
  2026-08-18: projects page stayed green after the main.css recolor).
- GitHub Pages CDN caches ~10 min. Verify deploys with a cache-busting query or
  by waiting — do not re-edit because a pushed change "didn't appear".
- This filesystem is case-insensitive; Pages is case-sensitive. Image hrefs must
  match file case exactly (lablogo.png ≠ LabLogo.png), and no .heic (won't render).
- Media must be license-clean (Wikimedia Commons CC BY / CC BY-SA, Pexels) with
  the footer credit line updated. No unlicensed stock.
- Local repo was once re-initialized (unrelated histories vs remote). Always
  fetch/merge before push; never force-push.
- Commit at session end with message prefix claude:/codex:, repo paths only.
- Quick sanity check before commit:
  python3 -c "import html.parser; [html.parser.HTMLParser().feed(open(f).read()) for f in ['index.html','team.html','papers.html','work.html']]; print('OK')"
