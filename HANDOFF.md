# HANDOFF — dual-agent baton (Claude ↔ codex)
<!-- Read before editing; update before ending a substantive session.
     Baton, not archive: detail goes to git log.
     Keep under ~80 lines; prune Last sessions to 5. -->

Repo = www.humlab.co (GitHub Pages, cchaeha/website3, branch main). Static HTML,
Pixelarity "Formula" template. No build step: push to main = deploy.

## In flight — do not finalize without taking ownership
- (none — NYC heat-wave companion page pushed 2026-12-10)
- External (Chris, not an agent): Benzamin redesign proposal — needs §02 rewritten
  for the right lab (it analyzes ASU's Humanities Lab program, not HUM.Lab), a
  humlab.co-vs-asu.edu domain decision, and a configuration pick.

## Open defects — flagged, unowned
- team.html — alumni cards keep student-era titles ("MS in Epidemiology Student",
  "Expected 2026"); update with grad years / destinations when known.
- images/ — unused Tucson-era media (test4.webm, tucsonvid.mp4, test.mov,
  banner.mp4/webm, tucson2.jpeg, image1.jpg) bloats the repo; safe to delete.

## Last sessions (newest first, max 5)
- codex: 2026-12-14 - NYC heat wave now pairs heat and precipitation in Figure 1, shows daily call equivalents on the curves, and moves methods to a footnote. Builder 8a485d7 on claude/webpages-20261208.
- codex: 2026-12-12 - Compact two-line key and 24-hour note under the NYC replay title in both videos. Smaller closing count. Builder 6edd670 on claude/webpages-20261208.
- codex: 2026-12-12 - Enlarged the NYC replay key and added daily held counts to both films. The response section pairs Figure 1B stages with a separate Figure 2 selector for 18 call types. Builder 278766d on claude/webpages-20261208.
- codex: 2026-12-10 - Clarified the temperature note on the NYC heat-wave page. The hourly replay gives all 170 study ZIP codes equal weight, and the 12-year call-volume curve weights their temperatures by population. Page builder commit 446344f.
- codex: 2026-12-10 - Added the dark NYC heat-wave film and closing poster. The theme switch keeps the current time, speed and paused or playing state. A saved dark preference loads the dark film directly. Both MP4s run 32 seconds at 30 fps. Renderer and page builder are in the local design-animations worktree on claude/webpages-20261208, commit 7ff58fe.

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
