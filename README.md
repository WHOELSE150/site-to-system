# site-to-system

Turn a live website into an exact, editable **Paper design system + homepage clone**, then into a **runnable animated HTML/CSS/JS preview**, with screenshot-backed fidelity checks.

## Documentation

- [docs/SETUP.md](./docs/SETUP.md) - what to install, one by one, and why
- [docs/GUIDE.md](./docs/GUIDE.md) - the toolchain used, the process and the QA protocol

## Use case

You like how a site looks and want to build with its system, not guess at it. This skill measures the real page, extracts its tokens and components, rebuilds the homepage as native Paper layers, writes a matching preview, and compares both against the captured reference.

Good for:

- Cloning a homepage or named sections.
- Extracting a design system (color, type, space, radius, components, motion).
- Learning how a site is built without copying its code.
- Producing an editable Paper file plus a working prototype.

## Requirements

| Need | Use |
| --- | --- |
| Paper MCP server | Editable design, tokens, artboards |
| Reference capture | `extract-taste` measure.mjs, a replication tool, or `agent-browser` |
| Node 18+ | Layout helper scripts |
| A headless browser | Screenshot verification |
| Python 3 (optional) | Static preview server |

Missing Paper? You still get the token spec and preview. Missing a browser? Visual QA is reported as NOT RUN, never faked.

## Full workflow

1. **Capture** the page HTML, CSS, screenshots (desktop + mobile, every theme), assets and motion data.
2. **Deconstruct** into a section map, token candidates, type roles, components, motion inventory and asset inventory.
3. **Build in Paper**: new file, `Homepage` and `Design System` pages, tokens first, then sections one visual group at a time, screenshot-reviewing each.
4. **Build the preview**: semantic HTML, one CSS file, one JS file, local assets, real motion, reduced-motion fallback, `?still=1`.
5. **Compare and correct** at 1440 and 390, light and dark, section by section.
6. **Deliver** links, launch command, measured values, verdicts and substitutions.

## Requirements and QA

See [docs/SETUP.md](./docs/SETUP.md) for what to install, one by one, and why; and [docs/GUIDE.md](./docs/GUIDE.md) for the exact toolchain used, the minimum setup, install commands, the full process and the QA protocol that produces evidence-backed results.

## Example prompts

> Use site-to-system on https://example.com. New Paper file. Clone the homepage, then build the animated preview. Both themes.

> I want my product to feel like this site. Study https://example.com, extract the design system into Paper, and show me a working preview.

> This is probably a big one, but can you clone this homepage exactly? I care most about the font, spacing and hover animations.

## Install

Copy this folder into your agent's skills directory:

```powershell
$dest = Join-Path $HOME ".agents\skills"
Copy-Item ".\site-to-system" $dest -Recurse -Force
```

## Package

```
site-to-system/
  SKILL.md
  README.md
  references/
    file-map.md
    reference-capture.md
    paper-build.md
    preview-and-qa.md
  scripts/
    summarize-layout.mjs
    dump-styles.mjs
```

## Honesty rules

No invented measurements. No match claim without a capture. No flattened screenshots passed off as a design. No collapsing two themes into one. Substitutions are disclosed.
