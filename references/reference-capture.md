# Reference capture

Read when starting any reconstruction, before the first measurement.

## Freeze the reference

Record: URL, capture timestamp, viewport, device scale, color scheme, scroll state, and any consent banner handled. A live page can change; a dated capture is the authority. If the user supplies a screenshot, its version wins over today's live page.

## What to collect

| Artifact | Method | Why |
| --- | --- | --- |
| HTML | `webfetch <url> html` or browser `get html` | Section order, classes, inline SVG, copy |
| Linked CSS | Fetch every `<link rel="stylesheet">` href | Exact rules for type, spacing, color, motion |
| Screenshots | Full page + viewport, desktop and mobile, each theme | Composition is not in the CSS digest |
| Assets | Replication kit, or `extract_assets`, or manual download | Original imagery beats redrawing |
| Fonts | CSS `@font-face`, font digest | Family, weights, fallback |
| Motion | `animations.json` or computed keyframes | Names, durations, easing, phases |

If a replication tool is installed, prefer it: `picassoweb.create_replication_kit({url, outputDir, viewportWidth:1440, viewportHeight:900, includeMobile:true, maxHeightPx:20000, waitUntil:"networkidle"})` returns screenshots, `design.json`, `layout.json`, `animations.json` and downloaded assets in one pass.

If `extract-taste` is installed, `node <skill>/measure.mjs site <url> <tmp>` returns desktop slices, phone screens, hover states, and the digest. Read every image it writes, then the digest.

## Fallbacks

- **No replication tool:** `agent-browser` open, set viewport, `screenshot --full`, `eval` computed styles.
- **No browser:** fetch HTML/CSS and read values from source. Mark composition `[UNKNOWN]`; do not invent it.
- **Canvas / WebGL first screen:** the digest cannot see inside. Measure from screenshots by crop and pick.
- **Consent banner:** dismiss it before capture; note that you did.
- **Dark mode:** capture both themes. The CSS may express one as overrides on the other.

## Reading the digest

The digest is evidence, not a design brief. Extract:

- Loaded font families and real weights used.
- Type styles by usage, with sample text, size/line-height, weight, tracking.
- Text colors by character count; fills by area.
- Borders, radii, shadows, gradients, filters.
- Spacing values by frequency; max widths; transitions; keyframes actually on the page.
- Root variables. Note that the same variable name can be redefined by later rules; the last applicable wins.

Ignore keyframes listed as unused. Do not build motion the page does not run.

## Asset inventory

Write one row per asset:

`use | original URL | local path | dimensions | format | status (original / redrawn / generated / missing)`

Keep original format and resolution. Never upscale a small capture and call it original. Never present unrelated stock as the site's own imagery.

## Scale math

For a uniformly scaled screenshot: `scale = CSS viewport width / raster width`. Multiply raster offsets by that scale. Do not apply it to cropped or stitched captures without known anchors. Cap height to font size is roughly `cap / 0.7` for most sans faces; treat it as an estimate.
