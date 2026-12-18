# File map and design

Read when you need the package layout, the artifact layout, or the reasoning behind a step.

## Skill package

```
site-to-system/
  SKILL.md                        entry: contract, rules, phases, branches, gate
  references/
    file-map.md                   this file: package + artifact map, design rationale
    reference-capture.md          Phase 1: capturing and reading the reference
    paper-build.md                Phase 3: Paper MCP structure and review loop
    preview-and-qa.md             Phase 4-5: preview code and comparison protocol
  scripts/
    summarize-layout.mjs          compact tree from layout.json
    dump-styles.mjs               selected nodes' styles from layout.json
```

Load rule: SKILL.md is always read. Each reference is read only at its phase, named in the procedure. Scripts run only when their input file exists.

## Artifacts the skill produces

```
<project>/
  reference/
    css/                          the site's stylesheets, unmodified
    kit/
      screenshots/               desktop, mobile, full page
      design.json                colors, type, tokens, components
      layout.json                desktop + mobile layout tree
      animations.json            keyframes, transitions, scroll reveals
      assets/                    recovered images and fonts + manifest.json
  reference-map.md               section map, token candidates, asset inventory
  preview/
    index.html
    styles.css
    script.js
    assets/
    shots/                       verification captures
```

Paper holds the editable deliverable:

```
<new Paper file>
  Homepage
    Home · Desktop 1440
    Home · Mobile 390            (optional second release)
  Design System
    Design System · Specimen
```

## Token map

| Role | Light | Dark |
| --- | --- | --- |
| ground | `#FFFFFF` | `#0F1013` |
| ink | `#111111` | `#F5F7F9` |
| ink muted | `#5F6862` | `#C1C2C5` |
| surface | `#F0F1F0` | `#17181B` |
| surface warm | `#F5F5F4` | `#17181B` |
| line | `#D9D9D9` | `#2E3033` |
| accent | `#56D68A` | `#56D68A` |
| accent strong | `#2D936B` | `#2D936B` |

These are the values measured from the ScreenKits reference. Treat them as an example of shape and naming, not as every site's palette. Re-measure each new reference.

## Type map

| Role | Size/line | Weight | Tracking |
| --- | --- | --- | --- |
| hero | 84/85.68 | 700 | -.045em |
| marquee | 68/69.36 | 700 | -.045em |
| display | 66/67.98 | 700 | -.045em |
| section | 60/62.4 | 700 | -.045em |
| agents | 48/49.92 | 700 | -.045em |
| card title | 24/36 | 600 | -.025em |
| intro | 20/27 | 400 | -.02em |
| lede | 18/27 | 400 | 0 |
| body | 16/24 | 400 | 0 |
| UI | 15/22.5 | 400 | 0 |
| label | 14/21 | 600 | 0 |
| caption | 13/19.5 | 600 | 0 |

## Design rationale

- **Paper before code.** Paper forces a structural read of the page: what is a section, what repeats, what is a token. The preview then has a plan to follow.
- **Tokens before layers.** Changing a token later updates every layer. Restyling 60 text nodes by hand does not.
- **One visual group per call.** Small writes are reviewable, recoverable and visible to the user as they happen.
- **Screenshot after each group.** Layout bugs are cheap at that point and expensive after the whole page is built.
- **Targeted edits over rebuilds.** `update_styles`, `move_nodes`, `set_text_content` preserve IDs and work. Replace-mode writes destroy it.
- **Desktop first, then mobile.** The reference's mobile rules often override desktop ones; you cannot infer them reliably from the desktop view.
- **Both themes.** A site's dark mode is usually a set of overrides. Building only one theme loses half the system.
- **`?still=1`.** Looping demos make screenshots non-deterministic. Freeze them for QA, keep them live for users.
- **Evidence labels.** The difference between a measured value and a guess is the difference between a match and a plausible fake.
- **Honest verdicts.** GREEN only from a capture. YELLOW means no evidence. Blocked means blocked.
