# svg-infographic

**English** · [한국어](./README.ko.md)

Ask for a figure in one line and get an editable SVG with a checked 2× PNG: architecture diagrams, process and data
flows, before/after comparisons, decision tables, roadmaps, and share-ready one-pagers. A finished figure can also be
turned into PowerPoint shapes that stay editable. The package supports Claude Code and Codex.

The agent reads your material, decides what the figure should say, and draws the SVG directly. It then opens the figure
in a browser and measures it. Text that leaves its box, overlapping text, and arrows that run through a label are
defects to fix before the figure is called finished.

## Quick Start

Point at the material and ask. You do not need to name a format.

```text
Use svg-infographic to draw a figure of the "How It Works" section in this README.
```

Add the reader, language, size, or output folder when they matter. Otherwise the agent chooses, saves the files beside
the document, and tells you what it assumed or left out.

## Runtime Support

**Supported: Claude Code + Codex.** The current workflow was run with both on macOS. The Windows check was done with an
earlier version, in the Codex App on a Windows 11 ARM64 VM, and applies to that setup rather than to every Windows
machine. Linux browser rendering remains documented but unverified.

## Best For

- Architecture and topology diagrams from text notes
- Technical one-pagers for docs, decks, and social posts
- Migration or modernization before/after visuals
- Process, data, or request-path flows
- Korean/CJK diagrams that must render correctly

## How It Works

1. **Decide the point.** The agent reads the section you mean and what it relies on, then picks one point for the figure.
   It keeps the conditions that would change the conclusion and leaves the other sections to the text.
2. **Draw it.** It chooses the arrangement that makes the key relationship easiest to see, works out the grid, and writes
   the SVG.
3. **Render and measure.** `scripts/render.mjs figure.svg --review` checks the source, saves the 2× PNG, and then measures
   the drawn figure in the browser. Exit code 7 means it found a visible defect, 8 means it could not measure the
   figure. The PNG is saved in both cases, so check the result before you use it.
4. **Look and compare.** It opens the PNG and checks the claims, labels, and numbers against the source. When it redraws
   an existing figure, it also checks that no condition or number was lost.
5. **Hand over.** You get both file paths, one sentence on what the figure shows, and what was assumed or left out. A
   figure that has a defect or was not measured is reported that way, not as finished.

The measurement finds visible faults. It cannot tell whether the content is right, so read the figure before you
publish it.

### Edit a figure in PowerPoint

Ask for it: “Use `svg-infographic` to turn this figure into editable PowerPoint shapes.” You get a `.pptx` with one slide
per figure. Boxes, lines, and text boxes can be edited there, and the whole figure is one group you can copy into your deck.

- Say how wide the figure will be on the slide. PowerPoint does not scale text when you resize a group.
- Name a font installed on the computers that will open the file, such as Malgun Gothic. If it is missing there,
  PowerPoint uses another font, and text width and line positions may change.
- Gradients, patterns, images, clip paths, and text on a path cannot be converted. The script names them and stops
  without writing a file. Hand-drawn wobble and some other filter effects are left out, with a note.
- A light page color becomes the slide background and is not part of the group you copy.

The script behind it is [`scripts/to-pptx.mjs`](./scripts/to-pptx.mjs). Like PNG export, it needs Node.js 18 or later and a
Chromium browser. PowerPoint itself is not required.

### Place a finished figure in a template

On request, the checked PNG is placed in a 4:5 template and saved as a separate PNG: a paper notebook, a gallery wall, or
a portrait monitor. Ask in ordinary language: “Use `svg-infographic` to draw what I described, then show the result with
the notebook template.” The notebook is used when you do not name one. The original SVG and PNG stay as they are.

To show a signature in the lower-right corner, add something like, “Use `kyungseo.github.io` as the signature.” You
can also leave it blank. Start with the **[presentation examples](../../gallery/index.html)**. Developers who need the
CLI, custom manifests or verification details can open the
[`presentation contract`](./references/presentation/contract.md).

## What It Draws

| Your content | A form that often fits |
| --- | --- |
| systems or components and their links | the path between them, labelled where what passes is unclear |
| ordered steps, approvals, handoffs | the steps in order, with each branch and its condition |
| options for one question | rows with the same columns |
| old and new versions | what stays the same, aligned, with the change made visible |
| layers, scope, containment | stacked or nested areas with each case marked |
| phases and milestones | a roadmap or timeline |
| a few numbers | bars to one scale, or one large number beside what it is measured against |

These are starting points, not a fixed menu. The agent can combine them or use another form.

For repeatable scenes with a build receipt, the package also includes fixed TypePacks. See
[`references/types/selection.md`](./references/types/selection.md).

## Example Prompts

Start from whatever you have:

- **A topic** — the agent draws from general knowledge and says what it assumed.
- **A document, notes, or code** — it finds the point and asks only when two readings would lead to different figures.
- **An existing figure** — it redraws it and checks that the conditions and numbers are still there.

To make it clear that you want this skill, name `svg-infographic` directly. You can also describe the artifact
you want in ordinary language:

```text
Turn this migration plan into an editable technical SVG and a 2× PNG.
```

```text
Use svg-infographic to draw this cloud architecture as a clean topology diagram:
Application Gateway -> APIM -> AKS -> PostgreSQL.
```

```text
Use svg-infographic to turn this monolith-to-microservices plan into a before/after infographic.
```

```text
Use svg-infographic to make a Korean 4:5 social infographic explaining these four layers.
```

See the repository-only
[`intent and invocation contract`](../../examples/intent-invocation-contract) for examples of how the skills
handle mixed or ambiguous requests.

## Detailed Example

Use a longer prompt when you want to set the reader, the content, or the look yourself.

```text
Use svg-infographic to create a technical infographic from the content below.

Topic: AI code review loop

Audience: engineers skimming how a PR-review pipeline works
Key message: an AI reviewer in the loop catches risky changes before human sign-off
(state a key message so the title can lead with the conclusion, not just a topic)

Goal:
- Show the flow from a developer opening a PR, to an AI agent reviewing it, to a human reviewer approving it, to changes being patched and verified.
- Make it a clean flat technical infographic suitable for docs, slides, or a social post.

Content:
1. Developer opens PR
   - code changes
   - test results attached
2. AI Review Agent
   - analyze diff
   - flag risky areas
   - check missing tests
3. Human Reviewer
   - inspect comments that need judgment
   - filter false positives
4. Patch & Verify
   - apply fixes
   - rerun tests
5. Merge Ready
   - approved
   - PR merge

Visual direction:
- Use a left-to-right process flow.
- Put each step in a rounded card.
- Add a simple line icon to each card.
- Highlight the AI Review Agent step with an accent color.
- Add a small legend at the bottom:
  - solid arrow = normal path
  - dashed arrow = feedback loop

Output:
- Save the files in docs/images.
- Create both the SVG source and a 2x PNG.
- Use the skill defaults for style, font, and colors.
```

For more worked prompts, browse the [example gallery](https://github.com/kyungseo/skillstead/tree/main/examples/svg-infographic): **each example folder's README ships the exact prompt (English + Korean) that produced it**, so you can copy a pattern close to what you need.

## Defaults You Can Change

The agent uses these without asking. Name anything you want different in the request.

| Item | Default | You can change |
| --- | --- | --- |
| Style | flat, light background | dark mode, brand look, or the hand-drawn **sketch preset** |
| Color | white cards, blue for the main part, usually one more color for what differs | brand colors |
| Icons | line icons where they help readers find their place | none, or a specific icon |
| Font | Pretendard -> Apple SD Gothic Neo -> Malgun Gothic / Noto Sans KR fallback | a specific font |
| Size | 1200 to 1280 px wide, as tall as the content needs | 1600×900 slide, 1080×1350 social, or any size |
| Language | the language of the source | English, Korean, or bilingual |
| Footer | none | a source, date, or author line |

## Output

Files are saved where you ask, or beside the document being illustrated. Unrelated files are not overwritten.

- `*.svg` — the editable source for docs and HTML
- `*.png` — a 2× export for slides, thumbnails, and social posts
- `*.pptx` — editable PowerPoint shapes, only when you ask

## Requirements and the no-Node path

Installing or discovering the skill does not require Node.js, and the skill can author an editable SVG without
it. The complete automated lint-and-render workflow requires:

- Node.js 18 or newer for `scripts/check-svg.mjs` and the canonical `scripts/render.mjs`
- Chrome, Edge, or Chromium for PNG export

The optional `scripts/render.sh` wrapper requires Bash (Git Bash on Windows), but native Windows PowerShell and
CMD can run `node scripts/render.mjs` directly.

The checker uses only the Node.js standard library, so there is no `npm install` step or third-party npm package.
During preflight, the agent checks the installed Node version. If Node 18+ is missing, it shows the exact command
for the detected package manager and asks whether it should install Node and continue the automated checks. It
does not change the system without approval and does not use a remote `curl | sh` installer.

If you decline the install, the skill keeps the earlier quality floor: it completes the full manual source
checklist, renders a 2× PNG directly with Chrome, Edge, or Chromium, verifies its dimensions, and performs the
same visual QA. The handoff states that automated source lint did not run, while distinguishing the manual source
check and PNG verification that did pass; if no platform dimension reader is available, it reports that exact
check separately. Only when a Chromium-based browser is also unavailable does the fallback stop at an SVG-only
draft with both limitations stated.

## Install

Copy the complete package into a Claude Code or Codex skills directory. Claude Code uses `~/.claude/skills/`
globally or `.claude/skills/` in a project; Codex uses `~/.codex/skills/` globally or `.agents/skills/` in a
project. The skill is a multi-file package, so copy the whole folder:

```text
<skills-dir>/svg-infographic/
├── SKILL.md                  # core workflow (entry point)
├── README.md                 # this guide
├── README.ko.md              # Korean guide
├── CHANGELOG.md              # per-skill release history
├── LICENSE.txt               # Apache-2.0 full text (travels with the package)
├── assets/
│   ├── fonts/                # bundled faces + their OFL notices (Pretendard, Hi Melody)
│   └── presentation-surfaces/ # three opt-in raster backgrounds
├── references/
│   ├── manual-route.md       # fixed scenes, page frames, sketch steps, work without Node.js
│   ├── design-kernel.md      # tokens, page frames, and brand palette contract
│   ├── archetypes.md         # archetype catalog: skeletons, premium recipe, checks
│   ├── authoring.md          # detailed rules, icon set, manual render fallback
│   ├── sketch.md             # opt-in tidy hand-drawn preset (paper, handwriting, rough)
│   ├── PROMPT-GALLERY.md     # request phrasing per TypePack, with the build command
│   ├── package-surface.yaml  # which files belong to which digest — the membership SSoT
│   ├── language-policy.yaml  # what must be English-canonical
│   ├── delivery/             # font delivery policy (portable vs system)
│   ├── skins/                # palette profiles, derivation, PageFrame, registry
│   ├── typography/           # families, faces, licensing
│   ├── types/                # TypePack manifest, per-type specs and inputs
│   ├── media/                # canonical skin contact sheet
│   ├── presentation/         # projection contract + strict surface manifests
│   └── legacy/               # superseded contracts kept for provenance
└── scripts/
    ├── generate.mjs          # TypePack build + receipt verify (entry point)
    ├── check-svg.mjs         # source lint gate, incl. --palette-profile
    ├── check-figure.mjs      # measures the drawn figure in the browser
    ├── check-layout.mjs      # layout container / binding / reservation gate
    ├── check-language.mjs    # English-canonical guard for the normative surface
    ├── compose.mjs           # multi-fragment composition and its receipts
    ├── skin.mjs              # profile resolve/validate, manifest, delivery, typography-check
    ├── preflight.mjs         # digest computation and package integrity
    ├── measure-text.mjs      # browser text measurement (bundled face, fail-closed)
    ├── render.mjs            # lint → browser render → 2× PNG, --review measures the result
    ├── projection.mjs        # opt-in verified surface projection + receipt
    ├── render.sh             # thin Bash wrapper for render.mjs
    ├── font-probe.mjs        # runtime font load/computed check
    ├── font-subset.py        # OFL-safe subsetter (build-only; pinned fontTools + brotli)
    ├── route-orthogonal.mjs  # connector routing (lib)
    ├── to-pptx.mjs           # SVG → editable PowerPoint shapes
    ├── text-metrics.mjs      # text width estimates (lib)
    ├── treatment.mjs         # surface treatment resolver (lib)
    ├── residual-disposition.mjs  # residual floor decision (lib)
    ├── preflight-lib.mjs     # digest helpers (lib)
    ├── run-tests.sh          # the whole suite; SVGINFO_STRICT=1 refuses to skip
    ├── *.test.mjs            # one suite per script above
    └── fixtures/ …           # per-area fixture trees (layout, skin, compose, legacy)
```

GitHub install commands (global and project scope) for macOS, Linux, and Windows are in [`docs/INSTALL.md`](https://github.com/kyungseo/skillstead/blob/main/docs/INSTALL.md).

## Examples

Browse the full gallery:

**https://github.com/kyungseo/skillstead/tree/main/examples/svg-infographic**

It includes English and Korean examples for topology, layer/onion models, before/after comparison, process flow, roadmap, a decision matrix, CI/CD artifact promotion, an issue-tracker approval flow, and a self-demo.

The repository also publishes a browsable gallery of the TypePack catalog — each type with its Korean and English canonical example, the prompt that produced it and the receipt facts behind it:

**https://github.com/kyungseo/skillstead/blob/main/gallery/index.html**

Both are optional reading. This skill runs from the files in this directory alone.

## Boundaries

Use this skill for flat, structural visuals — or the opt-in **sketch preset** for a "tidy hand-drawn" look (paper background, Korean handwriting font, rough strokes, highlighter; the layout stays computed). It is not designed for:

- photo-heavy or illustration-heavy marketing graphics
- statistical charts such as bar, line, scatter, or heatmap charts
- mascots, character art, or scene illustration (also excluded from the sketch preset)

If PNG export is unavailable, the skill still delivers SVG and states the limitation.
