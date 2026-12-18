---
name: site-to-system
description: Reconstruct a live website as an exact, editable Paper design system and homepage clone, then build a runnable animated HTML/CSS/JS preview and verify both against captured reference screenshots. Use when asked to clone a site's UI, extract its design system, recreate it in Paper, or reproduce its look with animations.
---

# Site to System

Turn one reference site into two matching deliverables: an editable Paper design (homepage + design-system specimen) and a runnable browser preview. Reference fidelity governs every choice. Creativity is for solving implementation problems, never for substituting your taste.

## Contract

Before touching tools, establish and record:

| Field | Default when the user is silent |
| --- | --- |
| Reference URL / captures | Required; ask if absent |
| Viewports | 1440 desktop first, then 390 mobile |
| Themes | Every theme the site ships (usually light + dark) |
| Paper target | A new file; never overwrite an existing design |
| Preview | Static HTML/CSS/JS in `preview/` |
| Asset rights | Private reconstruction only; do not publish reference assets |
| Image generation | Only with explicit permission |

Ask one targeted question only when the answer changes the result. Otherwise state the assumption and proceed.

## Non-negotiables

1. **Measure before you style.** No hex, px, weight, font or timing value without a source. Label claims `[OBSERVED]`, `[MEASURED]`, `[INFERRED]` or `[UNKNOWN]`.
2. **Native layers, never a flattened page.** Text stays text. Repeated UI stays editable.
3. **Reference CSS is evidence, not code to copy.** Read it; rewrite the implementation in your own structure.
4. **No destructive edits.** New file, additive pages, or an explicitly authorized target.
5. **No match claim without a capture.** A rendered screenshot is the minimum proof. HTTP 200 proves nothing visual.
6. **Preserve theme pairs.** Do not collapse a dual-theme site into one theme.
7. **Disclose substitutions.** Font swaps, missing assets and remote-URL fallbacks go in the final report.

## Procedure

For the package layout, artifact layout, token map and design rationale, read [references/file-map.md](references/file-map.md) when you need them.

### 1. Capture

Read [references/reference-capture.md](references/reference-capture.md) before capturing.

- Save the page HTML and every linked stylesheet under `reference/css/`.
- If `extract-taste` is installed, run its `measure.mjs site <url> <tmp>` for fonts, type styles, ink, fills, borders, radii, shadows, spacing, transitions, real keyframes and root variables.
- If a site-replication tool is available (for example `picassoweb.create_replication_kit`), capture desktop + mobile screenshots, `design.json`, `layout.json`, `animations.json` and assets into `reference/kit/`.
- Otherwise use browser automation (`agent-browser`) to screenshot at the target viewport and read computed styles.
- Read every screenshot. Never deconstruct from memory.

**Done when:** screenshots exist at each viewport/theme, CSS is local, and the asset inventory is written.

### 2. Deconstruct

Produce `reference-map.md`:

- Section list in order, with measured bounds, rail widths and padding.
- Token candidates: role | value | evidence label | source.
- Type roles: family, weight, size/line-height, tracking, color.
- Component inventory and visible states.
- Motion inventory: name, duration, easing, trigger.
- Asset inventory: use | source URL | local path | dimensions | status.

When `layout.json` exists, run [scripts/summarize-layout.mjs](scripts/summarize-layout.mjs) and [scripts/dump-styles.mjs](scripts/dump-styles.mjs) instead of reading the tree by eye.

**Done when:** every section has a bounds row and every repeated element has a token or a named one-off.

### 3. Build in Paper

Read [references/paper-build.md](references/paper-build.md) before the first Paper write.

- `get_guide({topic:"paper-mcp-instructions"})`, then `get_basic_info`, `get_selection`, `get_tokens`.
- Call `get_font_family_info` before any typography.
- Create the file, pages (`Homepage`, `Design System`) and artboards. Desktop 1440 first.
- Create tokens before layers. Bind layers to tokens with `var(--token)`.
- Write one visual group per call: nav, hero headline, hero actions, marquee heading, rows, each tile, each footer block.
- After each group, `get_screenshot` that node. Check spacing, typography, contrast, alignment, clipping, repetition. Fix with `update_styles`, `move_nodes`, `set_text_content` or `duplicate_nodes`. Do not rebuild the section.
- Use `height: "fit-content"` when content clips.
- Build the design-system specimen on its own page: palette (both themes), font specimens, full type scale, spacing, radius, rails, buttons, search, navigation, cards and motion notes.

**Done when:** every homepage section exists with editable layers, the specimen exists, and each has been screenshot-reviewed.

### 4. Build the preview

Read [references/preview-and-qa.md](references/preview-and-qa.md) before writing code.

- Semantic HTML, one CSS file, one JS file. No framework unless requested.
- Copy recovered assets locally. Keep original aspect ratios.
- Use the measured token values verbatim.
- Implement the still layout first, then motion: marquee, orbit, hover, reveals, demo phases.
- Respect `prefers-reduced-motion`. Content must stay usable with motion off.
- Add a `?still=1` escape hatch for deterministic screenshots when loops would drift during capture.

**Done when:** the page renders at every target width and every interactive state is reachable.

### 5. Compare and correct

- Capture the preview at 1440 and 390, light and dark.
- Place each capture beside the matching reference slice.
- Review in this order: structure, position/size, images, typography, spacing, color, details, motion.
- Record per-section verdicts: `GREEN` (verified), `RED` (mismatch remains), `YELLOW` (evidence insufficient).
- Fix the first real difference, recapture, repeat.

**Done when:** all sections are GREEN or honestly marked RED/YELLOW with the reason.

### 6. Deliver

Report:

- Paper file link, page names, artboard names.
- Preview path, launch command and reachable URL.
- Token count and key measured values.
- Verified items, mismatches, unverified items.
- Font/asset substitutions.
- Reference capture date.

## Branches and failure behavior

| Condition | Action |
| --- | --- |
| Paper MCP missing | Deliver the token spec + preview; report Paper as blocked. Never call an HTML file a Paper deliverable. |
| Local `paper-asset://` images fail | Try original HTTPS URLs or a local static server. Record which. |
| Browser automation missing | Build from source CSS, run HTTP/build checks, mark visual QA NOT RUN. |
| Reference changes mid-task | Capture and date the chosen version; do not mix versions. |
| Page is canvas/WebGL heavy | Measure those regions from screenshots; do not guess from the digest. |
| Font unavailable in Paper | Use the closest available family, record the swap, keep the measured size/weight/tracking. |
| Conflicting references | Ask which version governs; pause disputed edits. |

## Stop conditions

Stop and report instead of fabricating: unviewable reference, unreachable target, unapproved destructive or costed action, missing required evidence, or a section that cannot reach fidelity with available tools. State the blocker, what was verified and what was not.

## Completion gate

- [ ] Reference captured and dated at every claimed viewport/theme
- [ ] Token table traces every implemented value
- [ ] Paper homepage + specimen built with native editable layers
- [ ] Preview runs with motion and reduced-motion fallback
- [ ] Every section has an evidence-backed verdict
- [ ] Substitutions and unverified items disclosed
