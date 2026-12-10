# HANDOFF — dual-agent baton (Claude ↔ codex)
<!-- Read before editing; update before ending a substantive session.
     Baton, not archive: detail goes to git log.
     Keep under ~80 lines; prune Last sessions to 5. -->

Repo = www.humlab.co (GitHub Pages, cchaeha/website3, branch main). Static HTML,
Pixelarity "Formula" template. No build step: push to main = deploy.

## In flight — do not finalize without taking ownership
- claude (Dec 9, branch claude/nyc-heatwave-page-20261209, NOT pushed): redesigned /visualizations/nyc-heatwave/ as the companion
  page for the HUM.Lab-only heat-wave video (deck look, 32 s). Built by design-animations scripts/build_site_nyc_heatwave.py
  (numbers asserted there); scoped .viz-page-deck block in visualizations.css; noindex kept. Dec 9: added the EMSNYC total-calls
  temperature curve (Fig. 3A) and 30C response time in words, then 18 call-type curves (Supp Fig. S1); held-call RRs deliberately
  left off. Awaiting Chris before merge/push.
- External (Chris, not an agent): Benzamin redesign proposal — needs §02 rewritten
  for the right lab (it analyzes ASU's Humanities Lab program, not HUM.Lab), a
  humlab.co-vs-asu.edu domain decision, and a configuration pick.

## Open defects — flagged, unowned
- team.html — alumni cards keep student-era titles ("MS in Epidemiology Student",
  "Expected 2026"); update with grad years / destinations when known.
- images/ — unused Tucson-era media (test4.webm, tucsonvid.mp4, test.mov,
  banner.mp4/webm, tucson2.jpeg, image1.jpg) bloats the repo; safe to delete.

## Last sessions (newest first, max 5)
- codex: 2026-12-01 - Added all five study ASOS station locations and daily highs to the Phoenix replay. Source temperatures/dates/coordinates pinned; four missing station-days show dashes. Sky Harbor official strip and 31-day annotation are separate. Call values, map fills, palettes and all 346 frame timings preserved; desktop/mobile and separate-link checks pass. NYC/Ida unchanged. Recipe/checks: EMSNYC presentations/phoenix_stations_20261201/.
- codex: 2026-11-30 - Separated the three visualization URLs at Chris request. Removed the shared gallery and every collection menu/breadcrumb link; individual pages retain noindex and direct playback. Parent directory has no index. All six media hashes unchanged; desktop/mobile navigation and playback pass. Current page builders enforce isolation. Recipe/checks: EMSNYC presentations/visualization_access_20261130/.
- codex: 2026-11-29 - Made NYC call volume compact and signed at Chris request: +X% calls / -X% calls, with the pre-wave comparison underneath; closing daily average uses +8% calls. Labels/type only. Values, reference periods, geographic ending and all frame timings unchanged. Render bounds and desktop/mobile playback pass. Recipe: EMSNYC presentations/nyc_heat_web_20261128/.
- codex: 2026-11-28 - Updated the unlisted NYC heat replay: shared 11-13 July reference (held share 7.7%), whole-percent more/fewer calls headline, and a 4.5 s geographic ending with 14-21 July ZIP-area held shares. Fewer than 50 calls/no study data are hatched. Original hourly counts, held shares, temperature, map paths and first 337 frame durations reproduce exactly. Desktop/mobile playback and unlisted checks pass; other replays/public pages unchanged. Recipe: EMSNYC presentations/nyc_heat_web_20261128/.
- codex: 2026-11-22 - Clarified Arizona's daily-high strip with its five labeled Fahrenheit ranges and a marker/outline on the current day. The large temperature numeral changes hue with the same bins, using readable foreground colors. Original source data, strip/map palettes, paths and all GIF/MP4 timings preserved; NYC media untouched. Recipe/checks: EMSNYC presentations/web_style_20261122/.

## Standing rules (binding for both agents)
- Each visualization is a separate unlisted page (Chris, Nov 30). Do not create a shared gallery/index at /visualizations/ or link to the collection or other replays from an individual page. Keep replay URLs out of public navigation and sitemaps; retain noindex metadata. Direct URLs remain readable without authentication. Page builders enforce this via EMSNYC presentations/visualization_access_20261130/isolate.py.
- Replay-specific page styles stay in visualizations/visualizations.css; keep changes scoped to this collection.
- Keep the Phoenix-area replay's original cream background, dark ink and orange/ochre palettes. Show all five study ASOS stations; the official Sky Harbor series is a separately labeled reference. Current recipe: EMSNYC presentations/phoenix_stations_20261201/.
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
