---
name: svg-infographic
description: Draw technical and structured figures as editable SVG plus a crisp PNG. Use whenever the user asks for a figure, diagram, infographic or picture of how something works, even in one short line with no other detail ("draw this", "add a diagram to this doc"). Finds the point in the source material, shows the flow or relation that carries it, and checks the drawn result. Can turn a figure into editable PowerPoint (PPTX) shapes. Covers architecture and topology, process and data flows, feedback loops, before/after and side-by-side comparisons, responsibility boundaries, stage tables, layers, roadmaps, decision matrices and social one-pagers. First-class Korean/CJK text. Optional hand-drawn sketch preset. Not for photo or illustration work, data-accurate statistical charts, mascots or logos.
license: LICENSE.txt
metadata:
  version: 0.14.0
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

| Part | Fill | Small marks in that colour: dot, check, bar, icon |
| --- | --- | --- |
| Page | `#F7F7F5` | |
| Card, the default | `#FFFFFF`, border `#DEE0E2` | |
| Area holding several cards | `#F0F2F5` | |
| Main | `#E2ECF9` | `#2E6DA4` |
| Result, allowed | `#E7F5ED` | `#329568` |
| Caution, outside, changed | `#F9EFE4` | `#AD7227` |
| Failure, blocked | `#FDECEB` | `#BB625D` |
| Another party | `#F1EFFC` | `#8272BF` |
| Dark panel, one or two at most | `#193C5A`, text `#FFFFFF` and `#C9D8E6` | |

Text is `#252B35` for titles and names, `#363A40` for body, `#636A75` for secondary, on tinted boxes too. Arrows are
`#5B7186`.

- **Colour says where to look.** Start with white cards and grey lines. Tint only what carries the point: blue for the
  main part, and usually one other colour for what differs, such as where it stops or what changes. When the point is
  that several parts belong together, such as two places that may be written to, give them the same tint. When every
  step has its own colour, nothing stands out.
- **A tinted box needs no outline and no coloured text.** Fill, border and wording in the same hue, repeated in several
  hues, is what makes a figure look noisy. Colour an arrow only when it is blocked or is the point itself.
- **Several states in a list or table** get a small coloured mark with a word next to it, not a coloured box each.
- **Several figures in one document** use the same colour for the same meaning. If the document already has figures,
  open one or two first and match their colours, text sizes and lines.

When an icon helps readers find their place, reuse a path from `node <this skill>/scripts/skin.mjs icons --json`.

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

**For PowerPoint**, when the figure should stay editable there, convert the finished SVG to shapes:

```bash
node <this skill>/scripts/to-pptx.mjs figure.svg [more.svg ...] --out figures.pptx --font "Malgun Gothic"
```

Each SVG becomes one slide holding one group, with the title and description as its name and alt text. Boxes, lines,
arrows and text boxes can be edited, and the group can be copied into another deck.

- The figure fills the slide. If it will sit beside other content, set `--width` to the width it will take there, in
  points. A 16:9 slide is 960 x 540. PowerPoint does not scale text when a group is resized, so convert again for another
  width. A width that makes the figure taller than the slide is refused with the largest one that fits.
- `--font` is a font the people opening the file have. Without it, the first ordinary font named in the SVG is used.
  Code keeps the monospace font named in the SVG, except that Consolas replaces the ones only a Mac has.
- A light page colour becomes the slide background and does not travel with a copied group. A dark one does.
- It writes over a file of the same name. If someone may have edited that file in PowerPoint, choose another name.
- Exit 4 means nothing was written, because the figure uses a gradient, pattern, image, clip path or text on a path.
  Replace the named parts with flat shapes in the SVG and convert again. Pass on any `left out` or `could not measure here`
  note to the user.
- If you can open or render the slide, compare it with the PNG before handing it over. Another font can make a label
  wider than its box. If you cannot, say the slide was not looked at.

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
