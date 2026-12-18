# Setup: every tool, one by one

This repo is the site-to-system skill. It turns a live website into an exact, editable Paper design system + homepage clone, then into a runnable animated HTML/CSS/JS preview, with screenshot-backed fidelity checks. To get results you can defend, you need an agent host, the skills, Paper Desktop with the Paper MCP connected, Node.js, a browser, and optionally Python, capture tools and a screenshot tool. This page lists every tool one by one: what it is, how to install it, what it unlocks, and why the process needs it. The process is in docs/GUIDE.md. What a complete run produces is in the README.

## What this is for

You want a site's look and system rebuilt as editable design, not guessed. The skill measures the real page, extracts its tokens and components, rebuilds the homepage as native Paper layers, writes a matching preview, and compares both against the captured reference. Each tool below is used for exactly one step of that pipeline.

## 1. Agent host

What: the program that runs the skill. It loads skills (folders with a SKILL.md), calls tools, and runs shell commands.

Install (Claude Code, the easiest path):

```bash
npm install -g @anthropic-ai/claude-code
```

Other agent hosts: OpenCode (opencode.ai), Codex CLI, Cursor, Gemini CLI, Claude Desktop. Any of them works if it loads skills.

Why the process needs it: the skill workflow is executed by an agent. Without an agent host nothing runs.

## 2. Skills

Each skill is a folder with a SKILL.md. Copy the folder into your agent's skills directory:

```powershell
$dest = Join-Path $HOME ".agents/skills"
New-Item -ItemType Directory -Force -Path $dest | Out-Null
Copy-Item "./<skill-folder>" $dest -Recurse -Force
```

Skill table:

| Skill | Required | What it does | Why the process needs it |
| --- | --- | --- | --- |
| site-to-system | required | The procedure: contract, capture, deconstruct, Paper build, preview, QA. Ships SKILL.md, references/ and scripts/. | Without it there is no defined workflow. |
| extract-taste | optional | measure.mjs turns a URL into fonts, type styles, colors, spacing, borders, shadows, transitions, keyframes, viewport + phone screenshots. | Speeds up capture and digest. |
| design-taste-frontend | optional | shoot.mjs takes headless full-page screenshots of the preview. | Produces the QA captures. |
| agent-browser | optional | CLI to drive a browser: open, click, screenshot, extract data. | Fallback when the screenshot script fails. |
| reference-ui-reconstruction | optional | Rebuilds a UI from a visual reference (screenshot, URL, archive, recording, design file). | Alternative when you start from a capture instead of a live URL. |
| ui-review | optional | Evidence-labelled review of implementations against references: section-by-section comparison, mismatch reports, red/green/yellow gates. | The QA pass after build. |
| brainstorming | optional | Shapes the ask before building. | The skill process starts with a contract; this helps clarify it. |
| writing-plans | optional | Turns a spec into an implementation plan. | Multi-step work gets planned. |
| create-me-skill | only when creating or editing skills | Research, design, build, test, update and package reusable Agent Skills. | Only if you create skills. |
| caveman | optional | Terse caveman voice for replies. | Style only. |

Note: site-to-system is in this repo. The others are separate skills; copy their folders as above.

## 3. Paper Desktop

What: the desktop app for Paper (https://paper.design).

Install: download from https://paper.design/downloads (Windows x64, macOS, Linux). Open it; it starts the Paper MCP server in the background and installs the Paper CLI (the paper command; often at ~/.paper/bin/paper or on PATH).

Why: the skill builds an editable Paper file with tokens and layers; the agent edits it through Paper MCP tools that talk to the running Paper Desktop.

## 4. Paper MCP connection

What: the MCP server that exposes Paper tools to the agent (create_file, create_tokens, write_jsx, get_screenshot, update_styles, move_nodes, set_text_content, finish_working_on_nodes, and the rest of the practical core).

Install (easiest): in Paper Desktop, open the MCP panel and choose "Add to {agent}" for your agent (Claude Code, OpenCode, Codex, Cursor, ...).

Manual for Claude Code:

```bash
claude plugin marketplace add paper-design/agent-plugins && claude plugin install paper-desktop@paper
```

Manual for OpenCode: add to opencode.json:

```json
{
  "mcp": {
    "paper": {
      "type": "local",
      "command": ["/path/to/paper", "mcp"],
      "enabled": true
    }
  }
}
```

Use the Paper CLI path printed by Paper Desktop.

Verify: restart the agent session; check the Paper tools are listed (/mcp in Claude Code; opencode mcp list in OpenCode). A tool listed is not proof a file read works; test with a prompt like "List the files you can access".

Why: Phase 3 writes the Paper file via these tools.

## 5. Node.js 18+

What: JavaScript runtime.

Install: https://nodejs.org (LTS). Used version in this build: 24.

Why: runs the skill's helper scripts (summarize-layout.mjs, dump-styles.mjs) in the deconstruct phase, and design-taste-frontend's shoot.mjs in the QA phase.

## 6. A browser

What: a real browser for visual QA.

Install: Chrome from https://www.google.com/chrome/, Edge from https://www.microsoft.com/edge, Chromium from https://www.chromium.org.

Why: the QA phase captures the preview at 1440 and 390, light and dark. Without a browser, visual QA is NOT RUN (reported, not faked).

## 7. Python 3 (optional)

What: Python.

Install: https://www.python.org/downloads.

Why: python -m http.server to serve the preview locally for QA; any static server works (npx serve, etc.).

## 8. design-taste-frontend shoot.mjs (optional)

Where: with the design-taste-frontend skill (copy the folder as in section 2). Path: <skills-dir>/design-taste-frontend/scripts/shoot.mjs.

What: headless full-page screenshot tool.

Why: produces the QA captures in the QA phase.

## 9. agent-browser (optional)

Where: with the agent-browser skill.

What: browser automation CLI.

Why: fallback capture path when the screenshot script fails (timed out in this build).

## 10. GitHub MCP / gh CLI (optional)

What: publishing this repo.

Install: GitHub MCP for agents (see your host docs); gh CLI: brew install gh (macOS) or choco install gh (Windows).

Why: to share the repo.

## 11. Image generation (optional, not used)

What: image generation tools (for example Paper's image generation).

Not used: reference assets were recovered, so no image generation was needed.

## How the tools chain

In order:

1. Agent host + skills (site-to-system) -> the procedure.
2. Paper Desktop + Paper MCP -> the editable Paper file.
3. Capture (extract-taste, a replication kit, or agent-browser) -> the reference captures.
4. Node -> the layout helper scripts.
5. Browser + design-taste-frontend shoot.mjs -> the QA captures.
6. Python (optional) -> the preview server.

Each step produces an artifact; see references/file-map.md and docs/GUIDE.md.

## What you get

A prompt, then: an editable Paper file (homepage + design system specimen), a runnable preview (index.html, styles.css, script.js), reference captures, and a QA ledger. Example prompts (from the README):

Use site-to-system on https://example.com. New Paper file. Clone the homepage, then build the animated preview. Both themes.

## What was actually used in this build

- agent-browser: optional; timed out in this run, the screenshot script worked.
- Paper local image upload: failed; original HTTPS assets were used instead.
- Motion timing: came from the source CSS; not frame-verified.
- Paper mobile artboard: not built.

## Minimum vs recommended

Minimum (hard): an agent host, the site-to-system skill, reference access, Node 18+, a browser. Paper Desktop + Paper MCP if you want the editable Paper deliverable.

Recommended: add Paper Desktop + Paper MCP, extract-taste or a replication kit, design-taste-frontend, Python.
