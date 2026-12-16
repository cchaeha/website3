# HANDOFF — dual-agent baton (Claude ↔ codex)
<!-- Read before editing; update before ending a substantive session.
     Baton, not archive: detail goes to git log.
     Keep under ~80 lines; prune Last sessions to 5. -->

Repo = www.humlab.co (GitHub Pages, cchaeha/website3, branch main). Static HTML,
Pixelarity "Formula" template. No build step: push to main = deploy.

## In flight — do not finalize without taking ownership
- (none)
- External (Chris, not an agent): Benzamin redesign proposal — needs §02 rewritten
  for the right lab (it analyzes ASU's Humanities Lab program, not HUM.Lab), a
  humlab.co-vs-asu.edu domain decision, and a configuration pick.

## Open defects — flagged, unowned
- team.html — alumni cards keep student-era titles ("MS in Epidemiology Student",
  "Expected 2026"); update with grad years / destinations when known.
- images/ — unused Tucson-era media (test4.webm, tucsonvid.mp4, test.mov,
  banner.mp4/webm, tucson2.jpeg, image1.jpg) bloats the repo; safe to delete.

## Last sessions (newest first, max 5)
- codex: 2026-12-15 - Chris selected Marathon Sunday and the July 2013 heat wave for the Visualizations tab. Ida and Phoenix remain unlisted. Dark Marathon web edition and page builder in design-animations commit 632cb40.
- codex: 2026-12-15 - Added the Visualizations tab and a four-entry gallery in local preview. Enlarged the Marathon replay, rendered a dark web version and tinted the calendar captions. Original LinkedIn MP4 unchanged. No push.
- codex: 2026-12-15 - The Marathon preview opens the map key and race years by default. The dark calendar switches between all calls and eight call types. All 3,294 values checked against hourly data. Local only.
- codex: 2026-12-15 - Softened the Marathon page to slate, warm ivory and muted blue and terracotta. Calendar values, thresholds and replay unchanged. Local only.
- codex: 2026-12-15 - Restored the interactive Figure 5a calendar below the Marathon replay. Supporting results expand on demand. All 366 dates checked at five widths. Rebuild with the same design-animations script. Local only.

## Standing rules (binding for both agents)
- Chris requested a Visualizations tab on Dec 15. The main navigation links to visualizations.html, where replay links are listed explicitly. Keep each replay on its existing URL with noindex and no cross-links between replays. Keep visualizations/index.html absent so the existing builders can run.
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
