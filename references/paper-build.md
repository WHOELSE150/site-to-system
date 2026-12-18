# Paper build

Read before the first Paper write, when the host exposes a Paper MCP server.

## Connect

1. `get_guide({topic:"paper-mcp-instructions"})` once per session.
2. `get_basic_info` for the target file: pages, artboards, fonts, tokens, components.
3. `get_selection` to see what the user is focused on.
4. `get_tokens` before inventing any token.
5. `get_font_family_info([...])` before any typographic styling.

The file the user views is not automatically the right target. Prefer an explicit `fileId`. If a new file is requested, create it and pass its ID to every later call. Never work unscoped after the active file changes.

## File structure

```
Paper file
  Homepage
    Home · Desktop 1440   (fit-content height)
    Home · Mobile 390     (optional second release)
  Design System
    Design System · Specimen   (1440, fit-content)
```

Build desktop first. Build the design-system specimen after the homepage, using the tokens actually used.

## Tokens

Create semantic tokens before layers, neutrals first, then accent:

- color: ground, ink, muted, soft, surface, surface-warm, line, accent, accent-strong, then dark-theme roles
- fontFamily, fontSize, lineHeight, fontWeight, letterSpacing
- spacing, radius, container, breakpoint

Bind layers with `color: 'var(--color-ink)'`. Never duplicate a raw value a token already covers.

## Writing JSX

- One visual group per call: nav, hero headline, hero actions, section heading, one marquee row, one tile, one footer column.
- Use flex for flow; absolute only for decoration or overlap.
- Fixed-width slots for icons and trailing actions so repeated rows align.
- Name layers: `layer-name="Hero actions"`.
- Escape braces in code samples: write code as a JS string expression, not raw JSX text.
- Reuse with `duplicate_nodes` + `set_text_content` + `update_styles`.
- Generators beat typing: in Code Mode, compute repeated JSX (orbit positions, palette cards, type rows) with small helpers, then send the string.

## Images

- Preferred: `paper-asset:///absolute/path/to/file` with a local image.
- If that resolves to a missing image, fall back to the original `https://` asset URL. Record the fallback.
- Never fill a picture slot with a flat grey box when a real asset exists.
- Keep aspect ratio; use `objectFit: 'cover'` with an evidence-based `objectPosition`.

## Review loop

After each group: `get_screenshot({nodeId, scale:1})` (or a `region`). Judge:

- **Spacing:** uneven gaps, cramped groups, accidental emptiness.
- **Typography:** size, weight, tracking, line-height, hierarchy.
- **Contrast:** can every text role be read at a glance?
- **Alignment:** shared vertical lanes across repeated rows.
- **Fit:** clipped content at the artboard edge → switch to `height: "fit-content"` or fix the child.
- **Repetition:** vary scale and spacing; avoid grid sameness.

Then fix the cause with targeted edits. Never delete a whole section to fix one overflow.

Finish with `finish_working_on_nodes`.

## Design-system specimen contents

- Palette, light and dark, with hex, role and token name.
- Font specimen: large Aa, alphabet, digits, each weight with its purpose.
- Full type scale, largest first, each row labelled `role · weight · size/line · tracking`.
- Spacing scale, radius tiles, layout rails.
- Components: buttons, search, navigation, cards, prompt, list rows.
- Motion notes: keyframe, duration, easing, trigger, reduced-motion behavior.

A still artboard cannot prove motion. Record motion as specification and implement it in the preview.
