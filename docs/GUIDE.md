# Guide: tools, requirements and QA

Everything actually used to build the ScreenKits reconstruction, in the order it was used, plus the minimum setup and the QA protocol. Read this if you want results you can defend, not just a page that renders. For what to install, one by one, see [SETUP.md](./SETUP.md).

## 1. Toolchain actually used

| Tool | What it did | Required? |
| --- | --- | --- |
| Agent runtime with Code Mode (`execute`) | Orchestration, generated repeated JSX, batched tool calls | Any agent that can read skills works; Code Mode is a big speedup |
| `site-to-system` skill | The procedure | Required |
| Paper MCP server | Editable file, pages, tokens, artboards, layers, screenshots | Required for a Paper deliverable; optional for preview-only |
| Reference site access | HTML, CSS, assets, live screenshots | Required |
| `extract-taste` `measure.mjs` | Fonts, type styles, colors, spacing, borders, shadows, transitions, keyframes, viewport + phone screenshots | Optional; large speedup |
| Replication tool (`picassoweb.create_replication_kit`) | Desktop + mobile screenshots, `design.json`, `layout.json`, `animations.json`, assets | Optional; large speedup |
| Node.js 18+ (used 24) | Helper scripts, screenshot script | Required for the included scripts |
| Chrome, Edge or Chromium | Real-browser verification | Required for visual QA |
| `design-taste-frontend` `shoot.mjs` | Headless full-page screenshots | Optional; any reliable capture works |
| `agent-browser` | Browser automation fallback | Optional; it timed out in this run, the screenshot script worked |
| Python 3 (used 3.12) | Static preview server | Optional |
| PowerShell / .NET `System.Drawing` | Cropping captures for side-by-side review | Optional; ffmpeg or ImageMagick also work |
| GitHub MCP | Publishing this repository | Optional, for sharing only |
| Image generation | Not used: the reference assets were recovered | Optional |

## 2. Minimum setup for a QA result you can trust

Hard requirements:

1. An agent that can load skills.
2. Access to the reference site (network or saved captures).
3. Node 18+.
4. A real browser you can drive headlessly.
5. Paper MCP if you want the editable Paper deliverable.

Recommended:

6. A replication kit or equivalent capture with `layout.json` and screenshots.
7. The reference's own CSS saved locally.
8. Python for the preview server.
9. A second browser width (390) and the dark theme.

Without 4 you can still build, but you cannot claim a visual match. Report visual QA as NOT RUN.

## 3. Install

Copy the skill folder into your agent's skills directory:

```powershell
$dest = Join-Path $HOME ".agents/skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item "./site-to-system" $dest -Recurse -Force
```

Paper MCP must be configured in your agent. This build used a local Paper MCP server (`unlimited-paper-design`) with the tools listed in section 5.

## 4. Process

### Phase 0: contract

Write down: reference URL, viewports, themes, Paper target, preview location, asset rights, whether image generation is allowed. Ask only what changes the outcome.

### Phase 1: capture

```powershell
New-Item -ItemType Directory -Force reference/css | Out-Null
Invoke-WebRequest -Uri "https://example.com/" -OutFile reference/index.html
# read every <link rel="stylesheet"> href from index.html, then:
Invoke-WebRequest -Uri "https://example.com/assets/site.css" -OutFile reference/css/site.css
```

If `extract-taste` is installed:

```powershell
node "$HOME/.agents/skills/extract-taste/measure.mjs" site "https://example.com/" "$env:TEMP/example-measure"
```

Read every screenshot it writes before reading the digest.

If a replication tool is available, capture the kit:

```js
picassoweb.create_replication_kit({ url, outputDir, viewportWidth: 1440, viewportHeight: 900, includeMobile: true, maxHeightPx: 20000, waitUntil: "networkidle" })
```

Output: screenshots, `design.json`, `layout.json`, `animations.json`, assets.

### Phase 2: deconstruct

Write `reference-map.md`: section bounds, token candidates, type roles, components, motion, assets. Use the scripts:

```powershell
node scripts/summarize-layout.mjs reference/kit/layout.json desktop 5
node scripts/summarize-layout.mjs reference/kit/layout.json desktop 9 home-intro-content
node scripts/dump-styles.mjs reference/kit/layout.json desktop site-topbar home-intro-primary
```

Each value gets a label: `[OBSERVED]`, `[MEASURED]`, `[INFERRED]`, `[UNKNOWN]`.

### Phase 3: Paper

Order that worked:

1. `get_guide({ topic: "paper-mcp-instructions" })`
2. `get_basic_info`, `get_selection`, `get_tokens`
3. `get_font_family_info(["Geist", ...])`
4. `create_file` → `create_page` → `update_pages` (names/icons)
5. `create_tokens` - colors, type, spacing, radius, containers, breakpoints
6. `create_artboard` - 1440 wide, `height: "fit-content"`
7. `write_jsx` one visual group per call
8. `get_screenshot` after each group; fix with `update_styles`, `move_nodes`, `set_text_content`, `duplicate_nodes`
9. `finish_working_on_nodes`

Images: try `paper-asset:///absolute/path` first. If it becomes "Missing image", fall back to the original `https://` URL and record it.

### Phase 4: preview

Files: `preview/index.html`, `styles.css`, `script.js`, `assets/`.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Test URLs:

- `http://127.0.0.1:4173/index.html`
- `?theme=light` / `?theme=dark`
- `?still=1` freezes loops for screenshots

### Phase 5: QA

Capture at 1440 and 390, light and dark:

```powershell
node "$HOME/.agents/skills/design-taste-frontend/scripts/shoot.mjs" --url "http://127.0.0.1:4173/index.html?theme=light&still=1" --w 1440 --out shots/1440-light.png --profile "$env:TEMP/shoot-profile" --no-tiles
```

Crop the first screen for a 1:1 comparison:

```powershell
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile((Resolve-Path "shots/1440-light.png"))
$bmp = New-Object System.Drawing.Bitmap 1440,900
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.DrawImage($src, (New-Object System.Drawing.Rectangle 0,0,1440,900), (New-Object System.Drawing.Rectangle 0,0,1440,900), [System.Drawing.GraphicsUnit]::Pixel)
$bmp.Save("shots/hero-crop.png", [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose(); $src.Dispose()
```

Then review each section against the reference slice in this order: structure, position/size, images, typography, spacing, color, details, motion.

## 5. Paper tools this build used

`get_guide`, `get_basic_info`, `get_selection`, `get_font_family_info`, `create_file`, `create_page`, `update_pages`, `create_tokens`, `create_artboard`, `write_jsx`, `get_screenshot`, `get_tree_summary`, `get_jsx`, `update_styles`, `move_nodes`, `delete_nodes`, `finish_working_on_nodes`, `open_file`.

That is the practical core. You do not need every tool in the server.

## 6. QA record template

| Item | Evidence | Source | Result | Status | Next action |
| --- | --- | --- | --- | --- | --- |
| Hero headline | 84/85.68, 700, -.045em | computed CSS + capture | matches | PASS | - |
| Header nav | 1280 rail, 32 gap | layout.json | matches | PASS | - |
| Mobile hero | 390 capture | screenshot | reviewed | PASS | - |
| Motion timing | source CSS only | keyframes | not frame-verified | NOT RUN | record video if needed |

Status values: PASS, FAIL, BLOCKED, NOT RUN. Section verdicts: GREEN (verified), RED (mismatch), YELLOW (no evidence).

## 7. What "results like me" actually means

In this build:

- Desktop 1440 was verified in Paper and in the browser, light and dark.
- Mobile 390 was verified in the browser, light.
- The Paper mobile artboard was not built.
- Motion timing came from the source CSS; it was not frame-verified.
- Paper local image upload failed; original HTTPS assets were used instead.
- No image generation was needed.

A QA result is a record of what was checked and what was not. It is not a promise of pixel perfection.

## 8. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| Paper image shows "Missing image" | `paper-asset` path not resolvable by the bridge | Use the original HTTPS URL or a local static server; record it |
| "Chrome did not start" | Bad profile directory or slow first launch | Use a profile in the OS temp folder; retry; confirm chrome.exe exists |
| `opencode-pty request timed out` | Browser CLI daemon issue | Use another capture path (screenshot script) |
| `ERR_CONNECTION_REFUSED` | Preview server not up yet | Wait until the URL answers, then capture |
| Font looks wrong in Paper | Family unavailable | `get_font_family_info`, pick the closest, keep measured size/weight/tracking, disclose |
| Artboard clips content | Fixed height | Set `height: "fit-content"` |
| Screenshot shows a half-finished demo | Loop advanced during capture | Add `?still=1` |
| Tiles look empty | Lazy images not loaded | Wait for load; increase capture wait |

## 9. Checklist before you claim a match

- [ ] Reference captured and dated
- [ ] Screenshots at every claimed viewport and theme
- [ ] Tokens trace to measured values
- [ ] Paper file has editable text, not one flattened image
- [ ] Preview runs with motion and a reduced-motion fallback
- [ ] Every section has a verdict with evidence
- [ ] Substitutions disclosed
- [ ] Unverified items named
