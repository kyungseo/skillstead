---
name: svg-infographic
description: Draw technical and structured figures as editable SVG plus a crisp PNG. Use whenever the user asks for a figure, diagram, infographic or picture of how something works, even in one short line with no other detail ("draw this", "add a diagram to this doc"). Finds the point in the source material, shows the flow or relation that carries it, and checks the drawn result. Covers architecture and topology, process and data flows, feedback loops, before/after and side-by-side comparisons, responsibility boundaries, stage tables, layers, roadmaps, decision matrices and social one-pagers. First-class Korean/CJK text. Optional hand-drawn sketch preset. Not for photo or illustration work, data-accurate statistical charts, mascots or logos.
license: LICENSE.txt
metadata:
  version: 0.13.0
---

# svg-infographic

Most requests are one line: "draw a figure for this". Treat that as the whole brief. Find the content
yourself, decide what the figure should say, draw it, look at it, fix it, hand it over. Do not answer with a
questionnaire, and do not hand over names joined by arrows and call it done.

## 1. Decide what the figure says

Read the source before drawing: the section the request points at, and whatever it relies on (code, config,
data, an earlier section). Then decide four things.

- **Point.** The one sentence a reader should leave with. Give the figure a short title and show the relationship
  that explains the point. When the request names no part, take the thing the whole document explains: the process,
  structure or distinction its sections hang on. One result or one table inside it is rarely that. If the document
  sets out to answer a question, such as which one to choose, the figure has to let readers answer it for their own
  case. A worked example supports that answer. It cannot stand in for it.
- **What shows it.** The flow, condition, contrast, boundary or cause that makes the point visible.
- **What makes it believable or usable.** One real case with its values, the measured result, or the exception
  that changes what the reader does. If the source has one and the point leans on it, put it beside the flow.
- **What to leave out.** Everything true but not needed for those three. Shorten the wording before you drop an
  option or a condition the reader has to choose by.

A figure succeeds when the core meaning and the flow come through. It fails in two opposite ways.

| | Empty | Stuffed |
| --- | --- | --- |
| Looks like | Similar boxes holding headings from the document, arrows that explain nothing, colour doing the work words should do | Every detail from the source, small text, boxes added because there was room |
| Reader learns | That these things exist | Nothing, because nothing stands out |
| Fix | Show what passes along the arrow, which step decides, when the path branches, what differs, what goes wrong | Remove whatever the point survives without; leave it to the text |

White space is not a gap to fill. Cover what the reader needs to understand or decide, then stop.
Include a case, value or exception from the source when it helps the reader understand, trust or apply the point.
Never invent one.

**Keep the words that would change the conclusion.** Read each arrow as "who does what, to what, when". Words such
as only, at most, per run, separate, may and example belong on the arrow or next to the number, not in a
footnote. Put each action in the box of whoever does it. Shortening "may be dropped" to "is dropped" is an error,
not an edit.

**How much to cover.** One figure carries one point, also when the request names a whole document. Draw that point
fully and leave the other sections to the text. They are still there, and a figure that touches every section is a
summary, not a picture. Draw several figures only when asked to.

For a general topic, draw from general knowledge and say what you assumed. Ask only if the source the user means is
missing, or if two readings would lead to different figures and nothing settles it.

## 2. Compose it

Write the SVG directly. Choose the arrangement that makes the key relationship easiest to see, and draw how it works,
not what it is called. The forms below are examples:

| The content is | Draw |
| --- | --- |
| Something passing between parts | The path it takes. Label what passes when it would otherwise be unclear |
| Steps where one of them decides | The steps in order, with the branch drawn and its condition on the line |
| Numbers to compare | Bars to the same scale with a common baseline, value at the end. A single number: large, next to what it is measured against |
| Options for one question | Rows with the same columns, so the eye compares downwards |
| Two versions, or before and after | What stays the same, aligned. The change is visible even without colour |
| A range, an order or a scope | A line or nested area with each case marked where it falls |
| A real case | Its actual values, shown the way the reader meets them: a terminal, a log, a form, a table row |
| A rule or a reason | A short sentence. Not everything has to become a picture |

Combine them freely, or use another form that shows it better. A page of equal boxes usually means the form was not
decided. Do not force a metaphor the subject does not have.

- **Make the main relationship stand out** through position, scale or contrast. If the figure feels crowded, trim
  repetition before shrinking text or dropping evidence.
- **Compute the grid before writing.** Fix the margins, column edges and row heights as numbers, then place everything
  on them. Things that belong together share an edge.
- **Draw a frame only around a group.** No box inside a box that holds nothing else. Hairlines separate rows better
  than more boxes.
- **An arrow means something passes or follows.** Do not use one only to join boxes.

Starting points for a figure placed in a document. Check legibility at the size it will be shown:

| | Use |
| --- | --- |
| Canvas | 1200 to 1280 wide, as high as the content needs, margin 48 to 56. Set `viewBox`, `width`, `height`, `role="img"`, `<title>`, `<desc>` |
| Text | Title 44 to 48 bold, panel heading 26 to 28 bold, item name 20 to 23 bold, body 17 to 19, detail 16 to 17 in the secondary colour, nothing under 16 |
| Font | `Pretendard, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", system-ui, sans-serif`. `ui-monospace, Menlo, Consolas, monospace` for code and file names |
| Line breaks | SVG does not wrap. One line is one `<text>` or `<tspan>`. A Korean syllable is about 0.9 of the font size wide, a Latin letter about 0.55. Leave 20 px of padding |
| Arrows | One `<marker>` with `markerUnits="userSpaceOnUse"`, line 2.5, end about 9 px before the target |
| Corners and lines | Radius 12 to 18, borders 1 to 1.5 |

Colours, light background:

| Part | Fill | Line | Text |
| --- | --- | --- | --- |
| Page | `#F7F7F5` | | title `#252B35`, secondary `#636A75` |
| Card, the default | `#FFFFFF` | `#DEE0E2` | body `#363A40` |
| Main | `#EAF0F6` | `#2E6DA4` | `#193C5A` |
| Second kind | `#EFEEF6` | `#5B54A8` | `#322E5C` |
| Result, allowed | `#ECF4F1` | `#3F8F72` | `#234F3F` |
| Caution | `#FAF4E8` | `#B08434` | `#6B4C12` |
| Failure, blocked | `#FAEDEB` | `#B45A50` | `#7A2F27` |
| Dark panel | `#193C5A` | | `#FFFFFF`, secondary `#C9D8E6` |

Start with white cards on the page colour and blue for what matters. Bring in another colour only for a part that
plays a different role, and use it the same way everywhere. When an icon helps readers find their place, reuse a path from `node <this skill>/scripts/skin.mjs icons --json`.

**Words.** Short titles, then one or two short lines. Write the way a colleague would say it, in the language of the
source. Avoid internal codes the reader has not met.

## 3. Render, look, fix

Requires Node.js 18 or later and a Chromium browser.

```bash
node <this skill>/scripts/render.mjs figure.svg --review     # writes figure.png at 2x, then measures the drawing
```

| Last line | Exit | Meaning |
| --- | --- | --- |
| `source lint failed` | 5 | No PNG was written. Fix the lines marked `ERROR` |
| `check-figure: 0 defect(s)` | 0 | No visible fault was measured |
| `NOT FINISHED` | 7 | `DEFECT`: something a reader would see, such as text cut off or an arrow through a label |
| `NOT CHECKED` | 8 | A PNG exists but nothing measured it. Render again, or say that it was only checked by eye |

`note small-text` means under 9 px when the figure is shown 800 px wide. Enlarge it, or cut words.
`note box-on-arrow` is fine if that box is the arrow's label.

A clean check cannot tell whether the figure is right or worth having. **Open the PNG at the size it will be shown** and
answer these honestly. Fix the problems you find. If you change the SVG, render and look again.

1. Cover the title. Does the drawing still tell you the point, and could it belong to any other document? Can a
   reader whose case differs from the example still use it?
2. Follow the arrows from the start. Is it clear who acts, what passes and when?
3. Does your eye land first on the part that matters?
4. Does anything look off: small text, a break in mid-phrase, a lonely word, uneven edges, a large empty box, an icon
   that suggests the wrong thing, wording nobody would say aloud?
5. Check the claims, labels and numbers against the source. Same actor, same condition, same unit? When you redraw an
   existing figure, go through its conditions, exceptions and numbers one by one. Each belongs in the new figure, in the
   text beside it, or in your note on what you left out. The measured check cannot see what is missing.

## 4. Hand over

Give the SVG and PNG paths, one sentence on what the figure shows, and anything you assumed or deliberately left
out. Call a new figure finished only when the final `--review` run exits 0 and you have checked that PNG against the
source. Otherwise say what failed or remains unchecked.

Save where the user asked, or beside the document being illustrated. Do not overwrite unrelated files.

## Other routes

| Situation | Read |
| --- | --- |
| Slide or social frame | 1600x900 or 1080x1350, same text sizes or larger |
| Hand-drawn or sketchnote look | [`references/sketch.md`](references/sketch.md) with [`references/manual-route.md`](references/manual-route.md) |
| Export or check an existing SVG | `scripts/render.mjs`, `scripts/check-figure.mjs` |
| Fixed TypePack scenes with receipts | [`references/types/selection.md`](references/types/selection.md), [`references/PROMPT-GALLERY.md`](references/PROMPT-GALLERY.md) |
| Brand palette, tokens, page frames | [`references/design-kernel.md`](references/design-kernel.md) |
| Placing a finished PNG on a notebook, wall or screen, only when asked | [`references/presentation/contract.md`](references/presentation/contract.md) |
| Node.js 18+ or a Chromium browser is missing | [`references/manual-route.md`](references/manual-route.md) section 0. Ask before installing anything |

If a sandbox blocks the browser, `render.mjs` prints the exact command to approve. Do not switch to another
renderer or touch up PNG pixels.
