# Preview and QA

Read before writing the browser preview, and again before declaring a match.

## Preview structure

```
preview/
  index.html
  styles.css
  script.js
  assets/        recovered images and fonts
  shots/         verification captures
```

One HTML file, one stylesheet, one script. No build step unless the user asked for a framework.

## CSS

- Tokens in `:root`; theme overrides under `html[data-theme="dark"]`.
- Keep the reference's own naming where it helps traceability (`home-intro`, `home-tile`), but write the rules yourself.
- Use the measured values verbatim: `clamp()` expressions, line-heights, tracking, radii, durations.
- Layout with flex/grid and max-widths, not absolute coordinates, except for decorative fields (orbit, marquee).
- Add `@media (prefers-reduced-motion: reduce)` that stops loops and keeps final readable states.
- Responsive rules follow the reference's breakpoints. Where none exist, label the choice `[INFERRED]`.

## Motion

- Implement only motion observed in the source: marquee speeds, orbit duration, hover transitions, reveal phases, demo sequences.
- Reuse the source's keyframes where measured; do not add decorative motion the site does not have.
- Stagger with `--i` custom properties rather than nth-child chains when the source does.
- Demo sequences loop with a pause; expose state via `data-phase`.
- Provide `?still=1` to freeze loops for deterministic screenshots, and `?theme=light|dark` for theme QA.

## JS

Small and explicit:

1. Theme: stored preference → `prefers-color-scheme` → URL override.
2. Header scroll state.
3. Generated decorative fields (orbit cards, marquee sets).
4. Cycling tile imagery and list highlights.
5. Demo phase loop.
6. Intersection reveal, only when JS is present.
7. Keyboard shortcut and accessible labels.

Never let JS failure hide content. Apply reveal-hiding styles only after adding a `js` class.

## Verification

Capture with a real browser. If the project has a screenshot script, use it; otherwise `agent-browser` or headless Chrome.

```bash
node <skill>/scripts/shoot.mjs --url "http://127.0.0.1:4173/index.html?theme=light&still=1" --w 1440 --out shots/1440-light.png --profile <temp-profile> --no-tiles
```

Check at 1440 and 390, light and dark. Keep the launch server running:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

## Comparison discipline

1. Put the capture beside the matching reference slice at the same width.
2. List differences top to bottom.
3. Fix the first difference that a user would notice.
4. Recapture that viewport.
5. Re-check previously passing sections after shared-token changes.

Review order: structure → position/size → images → typography → spacing → color → details → motion.

## Verdicts

- `GREEN`: verified from a capture.
- `RED`: a visible mismatch remains.
- `YELLOW`: no evidence either way.
- `BLOCKED`: a required tool or reference is unavailable.

Never round YELLOW up to GREEN. Never score a section you did not inspect.

## Handoff report

Include: reference URL and capture date; Paper links; preview URL and restart command; file tree; tokens and key values; per-section verdicts; substitutions (fonts, remote assets); what was not verified and why.
