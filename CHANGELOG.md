# Changelog

Notable changes to this repository. Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

Granular, per-change entries begin at the first public release. Earlier development history is in the git log.

## Unreleased

### Examples

- Record a comparison of `github-release-guide` `0.10.0` with agents that did not use it. Both tested runtimes made
  nearly the same decisions without the skill; release-tag protection was the one clear difference. The package,
  installation pins, and support labels are unchanged.
- Add three context-sensitive Korean editing/preservation pairs (F37–F39) for `writing-quality-editor`, with
  isolated inputs, semantic correction criteria, exact no-edit controls, and six bounded first-run observations.
  This is a repository-only fixture addition; the 0.19.0 package, installation pins, and support claims are unchanged.

## 2026-12-26

### Skills

- `svg-infographic` `0.14.0` — turn a finished SVG into PowerPoint shapes that can still be edited, with
  `scripts/to-pptx.mjs`. Colours in new figures are quieter: tint only what carries the point, without outlines and text
  in the same hue. Existing maturity and runtime support are unchanged.

- `svg-infographic` `0.13.0` — replace the scene-type workflow with a short one: decide the point, draw the SVG
  directly, measure the drawn result, hand it over. A one-line request is enough. `render.mjs --review` opens the figure
  in the browser and reports text that leaves its box, overlapping text, and arrows through labels. TypePacks, sketch,
  and projection still work, and existing maturity and runtime support are unchanged.

## 2026-12-23

### Skills

- `svg-infographic` `0.12.1` — stop at source lint when an SVG is malformed XML or not UTF-8. Such a file passed lint
  and rendered to a PNG that held only a broken-image icon while the command reported success. SVGs that already
  displayed are unaffected. Existing maturity and runtime support are unchanged.
- `github-release-guide` `0.10.0` — let the user approve eligible release steps together after reviewing one complete
  list, with a recheck and verification at every step. Name deployments and publications that a push or tag starts,
  extend first-public checks beyond repository files, compare attached files while the Release is a draft, and accept
  an observed immutable Release as tag protection. Existing maturity and runtime support are unchanged.

### Playbooks

- Accept an observed immutable Release as release-tag protection in the recurring protection checkpoint and the
  settings template, and re-verify the plan limits on 2026-12-23.

## 2026-10-27

### Skills

- `writing-quality-editor` `0.19.0` — treat recurring defensive commentary as an editing problem; explain purpose,
  status, and requirements directly while preserving material constraints and necessary negative rules.
  Add bounded synthetic drafting/revision comparisons and a targeted duplicate-removal check. Existing maturity
  and runtime support are unchanged.

## 2026-10-24

### Skills

- `docs-claim-check` `0.11.0` — finalize the instruction-loading contract and Stable maturity within the existing
  Claude Code scope. Load only the catalog-designated SKILL.md before assessment, disclose the outcome, and
  retain the prohibition on assessment commands and edits. Two bounded Claude cases passed; Codex validation
  remains on hold. Preserve earlier failures and output limits; no runtime support is added. This minor
  release supersedes the unpublished 0.10.1 documentation-only draft. Published installation
  pins now point to 0.11.0.

- `writing-quality-editor` `0.18.0` — preserve conditions, scope, and certainty when combining Korean
  draft material; keep provisional App UI wording within established action and consequence boundaries.
  Promote maturity to Stable after bounded validation and owner acceptance. Existing runtime support,
  language scope, and documented limitations remain unchanged.

## 2026-09-13

### Skills

- `writing-quality-editor` `0.17.0` — connect a run's observed facts to what that run could not assess;
  document bounded comparison results and remaining quotation, heading, and no-edit limitations.

- `writing-quality-editor` `0.16.0` — address internal review language in reader-facing prose during drafting
  and final review. Clarify direct explanation, author-approved context, and appropriate internal-instruction boundaries.

- `docs-claim-check` `0.10.0` — harden evidence applicability, outcome judgments, designated-path input, and truthful
  boundary reporting; align user guides and synthetic examples. Beta maturity and Claude Code support remain
  unchanged. Preserve initial failures, corrective results, and unresolved output-contract defects in the validation record.

## 2026-09-12

### Skills

- `svg-infographic` `0.12.0` — reuse settled visual choices and file-creation authorization during preflight, including
  source-first key-message selection. Preserve separate tool-installation and host-permission checks; add
  independent decision scenarios and clarify private execution receipts in the validation ledger.
- `writing-quality-editor` `0.15.0` — add a conditional reader-question flow check for multi-paragraph drafts,
  document assessment, and justified structural revision; add technical-article, review-reply, and edit-cost
  guidance while preserving local-edit and no-edit boundaries.
- `street-portrait-artist` `0.2.0` — separate identity, treatment, and requested variation; add an Editorial Watercolor
  treatment with optional stronger simplification or a controlled tidy finish, plus a cartoon Paper-Cut Illustration mode with flat colors,
  economical facial marks, source-framing, and preservation limits. Clarify gentle ink interpretation and
  scene-rich watercolor without making distortion or blank backgrounds mandatory. Experimental maturity and the
  existing runtime-support scope remain unchanged. Add a public-safe synthetic Paper-Cut gallery result.

### Maintainer Workflow

- Added a repository-specific change and release follow-up procedure with shared agent entry points and a PR
  checklist. It requires root changelog/document alignment and version announcements, records blog disposition,
  and keeps social drafts optional with user-owned posting. Existing versioning and release gates remain canonical.
- Added the owner's standing follow-up for skill-package changes: inspect `codex-personal` and `claude-personal`,
  synchronize every adopted copy from the exact merged commit or release tag, verify package parity, then commit
  and push each changed personal repository without repeating the same instruction. New adoption, destructive
  overwrite, force-push, pull-request merge, and broader changes remain outside this authorization.

## 2026-09-07

### Validation

- Read the SVG artifact surface revision from the current package preflight instead of a stale fixed value; mismatched revisions and unavailable identity still fail the release gate.

### Skills

- `docs-claim-check` `0.9.2` — documentation patch; clarifies what the claim review returns and removes repeated explanations in the English and Korean guides.
- `github-release-guide` `0.9.1` — documentation patch; clarifies the Korean explanations of execution approval, exposed-tag corrections, and release automation checks.
- `street-portrait-artist` `0.1.2` — documentation patch; explains photo roles, face shape, expression, and drawing choices in familiar terms across the English and Korean guides.
- `svg-infographic` `0.11.1` — documentation patch; clarifies the introductory guide and aligns the documented Codex personal installation path with the catalog installation guide.
- `writing-quality-editor` `0.14.1` — documentation patch; clarifies when to use each writing mode and separates editing principles from measured results. The guides distinguish earlier runtime evidence from the newer Korean drafting path.

### Documentation

- Put the skill selection table before the catalog galleries and clarified the writing and portrait guides.
- Reviewed English/Korean guides, corrected the missing portrait entry and inconsistent Codex installation path,
  and distinguished historical four-skill evidence from the current catalog and the newer Korean drafting path.
- Published the five documentation patches with matching package versions and installation pins. Runtime instructions
  and maturity labels are unchanged.

## 2026-09-06

### Skills

- `writing-quality-editor` `0.14.0` — added a dedicated Korean new-draft contract with instructions to check for required facts and conditional contract loading. Missing-material handling was inconsistent in limited checks, including an inferred purpose in an explicit package-load run. The established editing, assessment, adaptation, and non-Korean drafting contract is retained. The skill remains Beta; automatic discovery after installation and other-runtime behavior for the new path remain unverified.

## 2026-08-30

### Repository

- **Faster installation paths.** Reworked the bilingual installation guide around a top-level skill index and
  copy-ready prompts pinned to each skill's current release. Direct installation commands and support evidence remain
  available as reference material, and the Codex personal install path now matches `~/.codex/skills`.
- **Node 24 workflow runtime.** Updated every remaining `actions/checkout` pin to the verified `v7.0.1` commit,
  removing the deprecated Node.js 20 action runtime while preserving immutable action references.
- **Explicit release target recovery.** Generalized the legacy-named target
  record beyond initial `0.1.0` releases so an owner-authorized immutable
  binding can recover a reviewed protected tag without moving or recreating it.
- **Repairable PR tag validation.** Pull requests now run M3 against the checked-out merge candidate, while
  `main` pushes, tag events and the periodic workflow continue to validate the actual `origin/main` state. A
  validator repair can therefore prove its post-merge result without weakening continuous checks on published state.
- **Durable first-release target binding.** When review amendments make a new skill's `0.1.0` tag target later
  than its atomic introduction commit, M2 and M3 now share one strict immutable target record. Tags without such
  a record keep their prior expected-target rule, while record mutation, deletion and tag repointing fail closed.
- **Reviewable first-release window.** M2 still requires a new skill package and both catalog rows to be introduced
  atomically, while allowing continuous pre-tag review amendments before the first `0.1.0` tag target.
- **Change-scoped event validation.** Pull requests and `main` pushes keep the fast repository-wide checks while
  running heavy suites only for their observed inputs. SVG package and example inputs run both the SVG and validator
  suites; workflow, classifier, unreadable and non-ancestor changes fail closed to both, and the daily run stays full.
  Event-specific aggregate names isolate the required PR check from skipped create/delete jobs. Four deterministic
  process shards distribute every validator test ID across isolated runners in event and periodic workflows.

### Verification

- **Validator shard evidence.** A sequential module baseline ran 297 tests in approximately 573.5 seconds, with
  `test_gallery.py` alone consuming 456.6 seconds. After sharding, 304 tests passed exactly once across four isolated
  local processes in 140.7, 185.5, 182.9 and 159.3 seconds, for an observed wall time of approximately 185.5 seconds.
  On GitHub-hosted runners, the four shards completed in 2m05s, 3m08s, 3m27s and 2m35s; the 3m27s wall-clock
  bottleneck was approximately 61–68% shorter than the prior 8m54s–10m59s single-validator runs. The event aggregate
  remained `validate / pull_request` and passed as the protected required check.
- **Bounded portrait runtime evidence.** ChatGPT and Codex each produced and delivered a `1122 x 1402 px` portrait from
  the published package and reported exact `1080 x 1350 px` export unavailable. The result establishes runtime support
  and honest fallback behavior, not exact-size capability or broad visual-quality maturity.
- **Initial portrait evidence boundary.** At the `0.1.0` publication point, the synthetic gallery documented the
  intended two-mode visual direction and exact `1080 x 1350 px` files while fresh runtime evidence remained pending.
  The later runtime evidence above changes the current support status without rewriting that historical Release note.

### Skills

- `street-portrait-artist` `0.1.1` — construction-first relational caricature, more selective watercolor scene
  reduction, and Supported ChatGPT + Codex runtime claims. Release metadata now also records why the path-default
  minor bump was adjusted to a patch without changing package behavior. Maturity remains Experimental.

## 2026-08-29

### Repository

- **Locale-matched catalog links.** Skill names in the Korean catalog now open each package's Korean README directly;
  the catalog validator accepts folder links or explicit README links only when the target matches the catalog locale.
- **Street Artist public package.** Added the self-contained `street-portrait-artist` package, bilingual guides,
  public-safe synthetic Twin Portrait gallery, and repository-only behavior fixtures without publishing private
  portrait inputs or outputs.

### Skills

- `street-portrait-artist` `0.1.0` — one shared Impression Map for a relationship-driven, near-monochrome Street
  Caricature or a lyrical Romance Watercolor portrait from supplied references. Maturity was Experimental and
  runtime support was `Validation pending` when this initial Release was published.

## 2026-08-25

### Repository

- **Skill-scoped pull-request validation.** Independent Skill changes keep the fast repository-wide checks without
  paying for the unrelated `svg-infographic` regression suite. SVG package and example inputs run both the SVG and
  validator suites; workflow, classifier and unclassifiable-path changes fail closed to both.
- **Fork-safe Pages deployment.** Pushes publish Pages automatically only from `kyungseo/skillstead`. Fork owners may
  opt in with a manual dispatch after enabling Pages in their own repository.

### Skills

- `writing-quality-editor` `0.13.0` — document-wide transfer from user examples to the same reader-friction defect
  class, clearer explanatory relationships and causation boundaries, and stronger preservation of already-natural
  no-edit alternatives. Maturity remains Beta.

### Verification

- **Hosted routing evidence.** PR #82 ran both heavy suites and the stable `validate` aggregate successfully. A
  disposable WQE-only PR #83 then confirmed that both unrelated heavy suites skip while the shared checks and stable
  aggregate remain green; it was closed without merge. The merge-push full validation and canonical Pages deployment
  also passed. A live fork-push run remained unavailable because no maintainer-controlled fork existed, so the fork
  boundary remains backed by the focused workflow contract and documented manual-dispatch prerequisite.
- **Reader-friction and no-edit evidence.** Repository tests passed `282/282`, the repository validator reported
  `0 finding(s)`, and hosted PR #85 passed. Answer-key-blind isolated runs with Claude Fable 5 and Codex passed the
  new English and Korean transfer fixtures plus causation-boundary coverage; both runtimes preserved the F29 and
  F35 A no-edit controls byte-for-byte in three independent runs. This is bounded amendment-level evidence rather
  than a full-matrix maturity promotion.

## 2026-08-22

### Skills

- `writing-quality-editor` `0.12.0` — stronger same-language Korean revision boundaries for honorific and formality
  retention, intentional fragments, quotation and citation attachment, embedded source instructions, and exact
  no-edit output for direct short-text requests. Maturity remains Beta.

### Verification

- **Korean editing boundary evidence.** Five synthetic fixtures extend the set from 28 to 33 scenarios. Repository
  tests passed `272/272`, the repository validator reported `0 finding(s)`, and the hosted pull-request checks
  passed. The two measured runtimes did not cover the new fixtures to the same extent, and separate regression
  misses remain recorded rather than being promoted into a Stable claim.

## 2026-08-21

### Gallery

- **Presentation projections.** The gallery now places one verified canonical infographic on the three bundled
  presentation surfaces: paper notebook, gallery wall, and portrait monitor. Each projection remains a separate
  derived PNG with its own verification receipt; the editable SVG and exact canonical 2× PNG stay unchanged.

### Skills

- `svg-infographic` `0.11.0` — explicit opt-in presentation projection with three restrained starter surfaces,
  optional signatures, strict local raster manifests, bounded rect/quad geometry, registered print/display
  blending, and deterministic build/verify receipts. Projection requests without a surface use paper notebook;
  ordinary requests still produce only the canonical SVG/PNG pair.

### Verification

- **Projection receipts and cross-environment checks.** Repository validation rechecks selected gallery projections
  against their manifests and receipts. Same-environment runs retain the byte-regeneration oracle, while
  cross-environment validation checks invariant geometry, content identity, surface identity, signature state,
  and output integrity without requiring platform-identical PNG bytes.

## 2026-08-16

### Gallery

- **A published gallery.** `gallery/index.html` is now the single human-facing surface for browsing what
  `svg-infographic` produces — six featured outputs and the nine TypePacks with their evidence, in English,
  Korean or side by side. It is built from the verified artifacts rather than hand-kept: the counts, evidence
  facets and per-artifact notes on the page are derived from the receipts and re-checked against them, so those
  fields cannot drift from what was built. Prose the page carries around them is not machine-checked.
- **README contact sheet.** The image at the top of the README is generated from the same featured selection the
  gallery uses, so the two cannot drift apart. A render receipt records the sources it was built from; a stale
  sheet is caught rather than silently shown.
- **Evidence is stated per artifact, not per page.** TypePack artifacts carry receipts; the transitional legacy
  featured entries carry lint, layout and typography results only. The gallery says which is which instead of
  averaging them into one claim.
- **Full page localization.** Language selection now changes the page prose, Featured metadata, TypePack selection
  signals, detail labels, alt text and document language independently from the single/side-by-side artifact view.
  Korean display signals live in the repository gallery and must exactly match the package's TypePack ids.

### Skills

- `svg-infographic` `0.10.0` — nine TypePacks with generated receipts, semantic architecture primitives,
  fail-closed icon selection, compact/regular topology variants, and canonicalization v2 for clean release
  provenance. These are representative core types, not an exhaustive catalog.

### Verification

- **The package suite now runs in CI.** Its font-subsetting fixtures used to skip themselves whenever the pinned
  toolchain was absent — which is what CI looked like, so those fixtures had never actually run there. CI now
  supplies the pinned `fontTools`/`brotli` and refuses to skip. Three defects that had been invisible surfaced
  and were fixed: text measurement that depended on a font installed on one machine, a build clock leaking into
  artifact bytes, and a test writing into the tree another test was scanning.
- **Gallery drift and repository validation** run on every pull request alongside the existing checks.

## 2026-08-09

### Repository

- **Gallery examples regenerated.** Rebuilt all fourteen `svg-infographic` examples in English and Korean with
  `svg-infographic` `0.9.0`, so the published SVG and PNG reflect the current authoring contracts. The previous set
  had drifted — nine of fifteen examples shipped an SVG and a PNG built from different revisions — and three Korean
  variants carried English labels their own documented prompt did not ask for. Two examples grew taller to fit the
  new title-rail and connector budgets; the other twelve kept their original canvas.
- **Gallery preview source.** Added a composite SVG that references the six featured example exports, so the preview
  can be re-rendered instead of rebuilt from scratch. Sketch examples were re-subset per file, because an embedded
  font subset only carries the glyphs present when it was made.

### Skills

- `svg-infographic` `0.9.0` — opt-in source layout contracts for panel headers, icon-text cards, and one-line or
  two-line page-title rails, with deterministic failures for provable geometry drift and warnings for unsupported
  source geometry.
- `writing-quality-editor` `0.11.0` — local-first revision for wording and naturalness requests, smallest complete
  span boundaries, ambiguity holds for discretion/approval/notification meaning, and proportional direct
  short-text output. Important documents still require final delta review because agent output is non-deterministic.

## 2026-07-30

### Repository

- **User documentation path.** Added concise English and Korean entry points for choosing, installing, and
  requesting a skill, then reorganized the catalog, installation, validation, versioning, playbook, and package
  guides around the first-use path without changing the underlying contracts.
- **Accuracy corrections.** Aligned support-state wording with the catalog, separated release failure recovery
  states, and identified `scripts/render.mjs` as the canonical SVG renderer while keeping `render.sh` as its
  optional Bash wrapper.

### Skills

- `docs-claim-check` `0.9.1` — first-use claim/evidence guidance and the current pinned-tag installation path.
- `github-release-guide` `0.9.0` — release-object exposure and mutability boundaries, focused
  release-automation and artifact-provenance applicability, and approval-gated repository-code execution.
- `github-release-guide` `0.8.2` — first-use mode/profile guidance and distinct Korean recovery states.
- `svg-infographic` `0.8.3` — first-use request guidance and canonical renderer clarification.
- `writing-quality-editor` `0.10.1` — first-use input guidance and clearer read-only assessment requests.

## 2026-07-29

### Repository

- **Reusable skill-development playbook.** Added bilingual package standards, a maintainer procedure, validation
  examples, and reusable templates for scenarios, expected outcomes, evidence ledgers, release notes, and
  role-based cross-review relay.
- **Lifecycle evidence and validation.** Added strict retirement and major-version approval records, fail-closed
  current-tree and first-parent history checks, reserved-identity protection, and positive and negative fixtures
  for lifecycle boundary failures.
- **Bilingual documentation currentness.** Aligned the `VALIDATION` language switcher with the `VERSIONING` and
  `INSTALL` form, corrected the `svg-infographic` package tree to match the folder an install actually copies,
  and pointed the Korean skill READMEs at the Korean install guide.

### Skills

- `svg-infographic` `0.8.2` — package tree correction and Korean install link.
- `writing-quality-editor` `0.9.1` — Korean install link.
- `writing-quality-editor` `0.10.0` — clarified the priority between the target audience and the source
  register, separated the invariant ledger from author voice and register, and gave `Revise` a bounded
  structural strategy alongside local edits.

## 2026-07-28

### Repository

- **Intent and invocation contract.** Added canonical-name, intent-only, ambiguity, collision, and host-workflow
  precedence examples for all four skills. `docs-claim-check` now asks for missing target text before any tool
  use. `WQE` is now a natural-language convenience alias while the canonical `writing-quality-editor` name
  remains the most predictable selector.
- **Approachable pinned installation.** Added an agent-assisted installation prompt and a Claude Code project
  TL;DR to both INSTALL manuals. The detailed runtime matrix remains available, remote install scripts remain
  prohibited, and all eight clone examples now pin `github-release-guide/v0.8.1`.
- **Per-skill release cutover.** Added the immutable cutover record and four local baseline Release notes for
  `docs-claim-check/v0.8.0`, `github-release-guide/v0.8.0`, `svg-infographic/v0.8.0`, and
  `writing-quality-editor/v0.8.0`. The cutover preserves `skills/**` and the catalog `Version` values.
- **Namespaced installation pin.** Updated both INSTALL manuals and all seven clone examples from catalog
  `v0.8.0` to `github-release-guide/v0.8.0`.
- **Fail-closed cutover validation.** M2 now has an exact-record-only baseline branch, while M4 treats the English
  and Korean INSTALL pin inventories as one ordered surface. Added fixtures for record/plan near misses, retry
  attempts, inventory reduction, language-only stale pins, missing mirrors, and namespaced version drift.
- **Current public documentation.** Updated the root catalog explanation and English/Korean VERSIONING and
  VALIDATION manuals for active per-skill releases, dual-INSTALL authority, abort/retry controls, and forward-only
  recovery.

## [0.8.0] — 2026-07-24

### svg-infographic

- **Claude Code and Codex support.** The skill is now `Supported` on both runtimes within the recorded evidence
  scope. The same three frozen briefs passed in fresh Claude Code and macOS Codex CLI contexts, and a fresh Codex
  App task corrected and rendered the actual bilingual fixture in a Windows 11 ARM64 VM. The Windows
  result applies to that VM configuration rather than every Windows machine or filesystem; Linux rendering
  remains unverified.
- **Cross-shell canonical renderer.** `scripts/render.mjs` now provides the lint-first Chromium pipeline directly
  from Bash, PowerShell, or CMD with no npm dependency. It discovers documented Chrome and Edge locations,
  isolates each render in its own browser profile, verifies a complete PNG and exact output dimensions, and
  cleans up renderer-owned state. `render.sh` remains as a thin Bash wrapper.
- **Visible connector and filter checks.** Source lint evaluates visible arrowhead size against every resolved
  shaft width, reports unverified marker geometry instead of silently passing it, and detects provable filter
  regions that can collapse painted connectors. Unsupported filter dimensions remain warnings for 2× visual
  review rather than speculative hard errors.
- **Fresh-context and gallery validation.** Claude Code and Codex produced materially equivalent results for the
  frozen topology, approval-flow, and sketch briefs. The 28 existing gallery PNGs remained byte-identical in the
  recorded regression rerender.

## [0.7.1] — 2026-07-23

### svg-infographic

- **Source lint before rendering.** A checker built on the Node.js standard library, with no npm dependencies,
  now reports dangling SVG references, invalid root/viewBox values, missing explicit marker units, extreme
  arrowhead footprints, obvious bounds violations, and high-confidence Latin/Korean text overflow with file
  locations, measured values, and suggested fixes. Ambiguous transform, font, and near-threshold cases remain
  visible as warnings instead of false passes.
- **Fail-closed render gate.** `scripts/render.sh` runs the source lint before opening a browser. Hard errors stop
  with exit 5; a missing or pre-18 Node.js runtime stops with an actionable exit 6. Node.js 18+ is now a
  prerequisite for the automated lint-and-render workflow, not for skill installation, SVG authoring, or manual
  PNG verification. When it is missing, the skill asks before installing it through the detected package manager.
  Users who decline retain the full manual source checklist and direct Chromium 2× render/visual-QA path; only
  automated source lint is omitted.
- **Connector guidance.** The flat preset now includes a gentle single-bend `Q`/`C` curve recipe, perpendicular
  box entry/exit guidance, and an open-V stroked arrowhead as the default. New diagrams aim for a visible head
  near three times the shaft width; intentional legacy footprints require an explicit exception.
- **Gallery regression.** All 28 English/Korean gallery SVGs pass with zero hard lint errors. Existing marker
  visuals are preserved through explicit user-space sizing and reviewed legacy exceptions. The CI/CD artifact
  promotion approval pill was widened in both languages and its 2× PNGs were regenerated.
- **Support boundary unchanged.** Public Codex support for `svg-infographic` remains unclaimed until the separate
  pinned-package and fresh-runtime validation gates pass. Windows and Linux browser rendering also remain
  unverified.

## [0.7.0] — 2026-07-18

### writing-quality-editor (new skill, Beta)

- **Natural, preservation-first writing.** Adds new-document `Compose`, read-only `Assess`, same-language `Revise`,
  and cross-language `Adapt` modes for README files, onboarding, release notes, manuals, app UI, error messages,
  gallery copy, and similar user-facing prose. The contract protects facts, intent, author voice, conditions,
  numbers, identifiers, limitations, risks, approvals, and next actions.
- **Intent-based mode selection.** Users can ask naturally to write, review, fix, supplement, improve, translate,
  or make text sound natural without naming the skill or a mode. Selection follows the requested outcome and
  mutation boundary rather than a fixed synonym list; a bare review request defaults to read-only `Assess`.
- **Host workflow precedence.** Repository workflows retain ownership of artifact classification, path, indexing,
  lifecycle, and approval. The writing skill may improve prose inside that contract but cannot treat a document
  label such as `brief` as permission to bypass the host workflow; F21 covers this boundary.
- **First-pass composition.** `Compose` writes directly from a supplied brief and evidence packet so users do not
  need a separate draft-then-polish cycle. It may create structure and prose, but not product facts, capabilities,
  evidence, compatibility, metrics, procedures, or experience that the user did not supply. A familiar artifact
  format is not permission to add an unsupplied next action.
- **Research-backed composition.** When the user supplies no materials, `Compose` may gather traceable public
  evidence first. A dedicated procedure requires opened primary sources, evidence cutoff dates, direct citations,
  scope preservation, and separation of measured facts, source claims, disagreement, and synthesis.
- **English↔Korean adaptation beyond literal translation.** `Adapt` may change sentence boundaries, information
  order, idioms, and explanation density so the result reads naturally in the target language, while a parity
  audit blocks invented claims and hidden ambiguity. Locale-neutral design is separated from the initial
  localization profile under behavioral validation: English↔Korean (`ko-KR` for Korean output).
- **No detector gaming.** AI-detector optimization, provenance concealment, fake experience, random synonyms,
  and unnecessary rewriting of already-natural text are explicit non-goals.
- **Portable package and fixtures.** The self-contained skill includes English/Korean READMEs, UI metadata, a
  profile-aware review rubric, dedicated EN↔KO and research-backed Compose references. Twenty-one scenarios and a
  separate answer key cover seven document profiles, meaning drift, over-editing, `needs-human`, and protected
  identifiers. Cross-runtime behavior, repository dogfood, and clean merge-commit installation/discovery pass;
  runtime support remained Pending until pinned `v0.7.0` installation/discovery and the post-release claim closeout.
- **Post-release verification.** The published `v0.7.0` package passed fresh project installation, package-equality,
  and skill-discovery checks on Claude Code and Codex. The final claim closeout passed; runtime support is now
  `Supported` for both runtimes within the recorded evidence scope.
- **Fresh-context contract correction.** The first Claude Code behavior leg passed six of eight high-signal
  scenarios and exposed repeatable misses in ambiguous destructive UI and actorless release procedures. The
  strengthened contract passed the post-fix regression set on both runtimes, bounded R2 approved the result, and
  the later Compose, intent-inference, and host-workflow amendments passed their fresh-context gates without a
  formal R3.
- **User-supplied enrichment boundary.** Facts and examples supplied or explicitly approved by the user may be
  integrated within the requested scope; the skill still must not infer adjacent claims. F15 checks both
  over-refusal and invention while preserving the supplied limit, local-storage fact, and authentication condition.
- **No-edit gate correction.** The first Codex behavior leg reproduced preference-driven churn on already-natural
  F12 text. `Revise` now requires a concrete reader problem before any wording, sentence, punctuation, or formatting
  change and returns the source exactly when all candidate changes are Neutral.

### svg-infographic

- **Connector and containment hardening.** Visual bounds now include strokes, shadows, and outlying children;
  pill and badge widths are derived from label width plus padding; and connector planning budgets the real marker footprint,
  a readable shaft, and the target gap. Tight corridors may use a compact arrow, a transition glyph, or a layout
  reflow instead of forcing a clipped standard arrow.
- **Catalog dogfood.** The English/Korean catalog overview was re-rendered after applying the new rules. Both SVGs
  parse cleanly, use matching geometry, and export to 2800 × 1800 PNGs without clipped labels, escaped cards, or
  head-only arrows. The bounded verification is recorded in
  [`examples/catalog-overview-validation-evidence-20260718.md`](examples/catalog-overview-validation-evidence-20260718.md).

### Repository

- Root English/Korean READMEs add `writing-quality-editor` to the priority catalog with evidence-bounded Beta
  and runtime labels. The catalog impact map now represents all four skills.
- **Public-release playbook bilingualization.** Eight Korean-primary source documents are preserved as `.ko.md`
  mirrors, while natural English candidates use the canonical filenames. Every pair has a visible language
  switch, same-language internal links, matching checklist decisions, and an atomic-parity maintenance rule. The
  owner approved the English authority flip after independent parity review. PR #18 merged as `7b65d70`, which is
  the DR-810 anchor; the English documents are now canonical and the Korean documents are atomic-parity mirrors.

## [0.6.0] — 2026-07-17

### github-release-guide (Beta → Stable)

- **Maturity promoted to Stable.** Basis: Claude Code/Codex material parity including the new PT
  protection fixtures (corrective reruns 0/0/0 and 0/1/0), the disposable first-public live E2E, the
  Guided tag-ruleset apply-and-verify live E2E (2026-07-17, disposable repository), and pinned project
  installation/discovery evidence. Runtime support (`Supported`) and maturity (`Stable`) remain
  separate labels.
- **Release protection checks.** The version-release profile now checks default-branch and release-tag
  protection before the tag step (applicability derived from the repository's actual release convention;
  severity split by release-critical tag-pinned consumer paths). In Guided mode the skill offers to apply
  the recommended settings and verify the result, each as its own approved repository-settings change;
  declining records the accepted risk. A shared protection-settings mutation safety rule keeps legacy
  protection in place until a replacement ruleset is verified.

### Repository

- **Playbooks protection baseline.** The canonical public-release playbook gained a release tag ruleset
  baseline (applicability/severity split), a new `recurring-release-protection-checkpoint.md` for every
  post-public version release, an overlap-first legacy-migration procedure, and a definite GitHub plan
  availability statement (verified 2026-07-17).

- **Playbooks area (`playbooks/public-release/`).** The canonical public-release playbook — six Korean
  checklists and templates for taking a private repository public and verifying it afterward — moved here
  from a standalone private repository as an unmodified snapshot import (no git history). These are
  maintainer reference documents, not installable skills; the `github-release-guide` skill continues to
  mirror their rules in its own self-contained package. The documents are now covered by this repository's
  Apache-2.0 license. Provenance details are recorded in `playbooks/README.md`.
- **Independent installation.** The root README (EN/KO) now states explicitly that each skill is
  self-contained and can be installed independently by copying only that skill's complete folder.

## [0.5.0] — 2026-07-16

### github-release-guide (new skill, Beta)

- **New skill: `github-release-guide`.** Provides a read-only `Assess` mode and an approval-gated `Guided`
  mode for an existing private github.com repository's first public transition and every version release after
  that repository is public.
- **Change-by-change approval.** File edits, commit or merge, push, tag creation and push, public visibility,
  repository settings, GitHub Release publication, and corrective work each require their own preview and
  approval. The guide checks the current state again immediately before the change; if the state differs, the
  earlier approval no longer applies.
- **Safer first publication.** The repository is never made public in the same batch as another change. Because
  public copies cannot be fully recalled and automated scans cannot guarantee every risk was found, the guide
  explains those limits and asks for direct approval immediately before changing visibility. It then checks the
  public clone, installation, links, settings, tags, and GitHub Release result.
- **Licensing and language decisions.** A missing or undecided LICENSE stops the release. Choosing no license is
  allowed only after the guide explains the practical consequence and risk in plain language, states that it is
  not legal advice, and asks for separate approval. Documentation and release-note languages are decided from
  the user's instruction and repository convention rather than assumed to be the same.
- **Claims must match evidence.** Public installation, version, compatibility, and runtime claims need direct
  evidence. A repository that explicitly chooses the stricter internal policy must also supply the required
  external claim-audit result.
- **Portable package and fixtures.** Runtime-neutral `SKILL.md`, user-friendly English/Korean READMEs, three
  one-level references, Codex UI metadata, and repository-only synthetic scenarios/answer key/worked outputs.
  At release publication, clean Claude Code/Codex material parity and the disposable live first-public E2E had
  passed; public support remained pending pinned `v0.5.0` install verification and the final strict claim audit.
- **Post-release verification.** The published `v0.5.0` package passed pinned project installation and discovery
  in both Claude Code and Codex. The final strict claim audit passed; runtime support is now `Supported` within
  that recorded evidence scope.
- **Bilingual impact diagrams.** Two editable SVG + dimension-verified 2× PNG pairs explain how to choose a
  mode and release type, and how each change moves through preview, recheck, approval, execution, and verification
  in English and Korean.

### Catalog and installation

- Root English/Korean READMEs now lead with a three-skill priority catalog and per-skill problem, value, use
  case, detail/installation link, impact visual, maturity, and evidence-scoped runtime support.
- Install documentation now distinguishes Claude Code and Codex global/project projections, uses pinned
  `v0.5.0` examples, documents clean replacement updates, and lists the installed README pair.

## [0.4.0] — 2026-07-14

### docs-claim-check (new skill, Beta)

- **New skill: `docs-claim-check`.** Checks whether the claims in public-facing documentation — READMEs, release notes, install/usage docs — are supported by the evidence the user provides (manifests, logs, tag lists, CI output, user-run command output). Advisory only: its behavioral contract prohibits command execution during an assessment and the generation of fixes or replacement text; it does not substitute for code review. These are procedural guardrails, not technical sandbox enforcement.
- **Per-claim confidence contract.** Composite statements are split into atomic claims; each claim gets exactly one label — `verified` / `unsupported` (with a reason: `missing-evidence` / `contradicted` / `insufficient-coverage`) / `stale-suspected` / `needs-human` — via a fixed decision tree. `verified` requires the claimed outcome to be directly observed in the evidence, and is always scoped to the reviewed input.
- **Auditable output format.** Every claim-assessment output begins with an **Input Scope Reviewed** section (documents, reviewed evidence with available version/timestamp context, requested-but-missing evidence, exclusions with reasons, a literal `Commands executed during the assessment: none` line, and claim-coverage counts) and ends with fixed Boundary Notes. This keeps the intended scope of `verified` explicit and auditable.
- **Contract test material.** `examples/docs-claim-check/` ships a fully synthetic fixture set ("AcmeTask", a fictitious product) covering every label, every `unsupported` reason, composite-claim splitting, and all three boundary refusals, plus a worked example output and an answer key for contract verification.
- **Beta model validation.** Contract fixtures passed on Claude Code with Fable and Sonnet (2026-07-14). Row decomposition and coverage bookkeeping may vary by model; material claim coverage, label semantics, evidence boundaries, and output-contract compliance are the compatibility criteria.
- Bilingual skill READMEs (EN/KO), root catalog row, and install docs included.

### Install docs

- The manual-install tree for `svg-infographic` now lists the skill's `README.md`/`README.ko.md` (previously omitted).
- The Update section documents the `cp -R` merge behavior (files removed upstream may remain) and the clean-update path.
- Clarified that any skill present in the checked-out ref installs the same way, and that a pinned tag contains only the skills that existed at that tag.

## [0.3.1] — 2026-07-13

### svg-infographic

- **Maturity: Stable.** The skill catalog status graduates from Beta after fourteen bilingual examples, multiple iterative public releases, compute-first layout and pre-render checks, dimension-verified 2× export, and an opt-in sketch preset. This is a skill-contract maturity label, not a platform-verification claim: macOS rendering is verified; Windows/Linux render verification remains pending.
- **New example (14th): `agent-system-sketch`.** A tidy hand-drawn component map showing an Orchestrator connected to Context, Memory, Tools, Guardrails, and Evaluation, with a feedback edge from evaluation back to the center. English + Korean use identical geometry, subset-embedded Nanum Pen Script, editable SVG, and 2× PNG.
- **Gallery preview recuration.** The root preview now uses two large sketch heroes (`incident-response-sketch`, `agent-system-sketch`) above four structurally distinct supporting examples (`zero-trust-onion`, `agent-waiting-swimlane`, `cloud-infra-topology`, `agent-task-matrix`). The previous fixed 3×2 treatment is replaced by an editorial 2-hero + 4-supporting composition in EN/KO.

## [0.3.0] — 2026-07-11

### svg-infographic

- **Sketch preset (opt-in) — "tidy hand-drawn."** A new `references/sketch.md` preset: paper background with grain, an OFL Korean handwriting font embedded as a base64 data URI, rough `feTurbulence`/`feDisplacementMap` strokes, underline highlighter, and open-V hand arrowheads — while the layout stays computed (the standard layout pass and pre-render checklist apply unchanged). Deliberately **not** an imitation of image-model sketchnotes: no mascots/character art, no faked organic misalignment; crisp layout with a hand-drawn surface.
- **Font strategy: subset, don't bundle.** The font is downloaded at render time and subset to the glyphs actually used (`pyftsubset`, when `fonttools` is available) — the example SVG is ~99 KB instead of ~4 MB full-embed. Full embed remains a documented fallback with a size warning; the font file is not vendored into the repo (OFL notice recorded per example).
- **New example (13th): `incident-response-sketch`** — an incident-response loop (detect → triage → respond → recover → retro, minor-issue branch to the backlog, prevention loop back) in English + Korean with identical geometry, subset-embedded handwriting, and the prompts included.
- **Boundary update:** hand-drawn/sketchnote styles move from "not for" to **supported as the opt-in sketch preset**; mascots, character art, and scene illustration remain out of scope. Frontmatter description, skill/root/gallery READMEs (EN/KO), and install docs updated accordingly.
- Sketch-specific rules hardened from dogfooding this release: icon–label group **containment clamp**, annotation clearance vs long loop edges, highlighter as underline (not a block), subset-gotcha (re-subset after any text edit) added to the verify list.

## [0.2.0] — 2026-07-10

### svg-infographic

- **Multi-file package.** The skill grows from a single `SKILL.md` into a package — `SKILL.md` (core workflow) + `references/archetypes.md` (archetype catalog) + `references/authoring.md` (detailed rules, icon set, manual render fallback) + `scripts/render.sh`. Install stays the same folder copy.
- **Layout pass — compute before you draw (new, required).** Canvas regions, grid arithmetic (last-edge formula applied *before* drawing), and per-box text budgets are fixed numerically before any SVG is written. This targets the render-and-fix loop at its source.
- **Pre-render checklist (new).** A mechanical source-level self-check before every render: containment arithmetic, `<use>`/`marker` reference resolution, text budgets, on-accent contrast classes, EN/KO geometry parity, root sanity.
- **Archetype catalog systematized.** Nine archetypes under one schema — choose-when signal, layout skeleton (wireframe), premium recipe, per-type checks: layer stack, nested/onion, topology/component, flow (+ swimlane variant), approval/sequence-lite, before/after, roadmap/timeline, cards/KPI grid, decision/risk matrix. The v0.1.1 premium visual language (band containers, pill section headers, white icon cards, badge system, footer summary cards) is now the documented default recipe.
- **`scripts/render.sh`.** One command for browser discovery (Chrome/Edge/Chromium — macOS, Linux, and Windows Git Bash paths with `cygpath` URL handling), wrapper generation, 2× headless render, and automatic PNG dimension verification. Manual per-OS commands (incl. native PowerShell) remain documented as fallback; Windows/Linux render verification is still pending.
- **Authoring rules reorganized by principle** (containment, text, connectors, panels, emphasis/corner decorations, color/contrast, icons) — all v0.1.x failure-prevention rules preserved, now grouped for use while authoring instead of appended as incident notes.
- **Sketch-style spike (Tier 2 groundwork):** verified in headless Chrome — OFL Korean handwriting font (Nanum Pen Script) embedded as a base64 data URI renders cleanly at 30–60px with mixed EN/KO, and `feTurbulence`/`feDisplacementMap` rough borders + highlighter strips work. A hand-drawn preset remains out of scope for this release (font subsetting required before productizing; full TTF embed is ~4MB of SVG source).
- **Two new examples — the v0.2.0 dogfood outputs, example count 10 → 12.** Both were generated fresh with the hardened workflow and passed the quality bar on the first render (English + Korean with identical geometry, source SVG + 2× PNG, prompt and provenance included):
  - `zero-trust-onion` — a nested/onion model of zero-trust access rings around a least-privilege data core.
  - `agent-waiting-swimlane` — a two-lane swimlane (agent states / user actions) with labelled cross-lane alert and approval arrows.
- **Docs:** skill README (EN/KO) gains a five-step "How It Works" walkthrough and a "Supported Archetypes" table; the three-stage review (pre-render source check → PNG verify → message) replaces the old two-axis description; install docs show the multi-file package layout; root README and gallery (EN/KO) updated for twelve examples; `docs/INSTALL.md` updated for v0.2.0.

## [0.1.2] — 2026-07-10

### Repository

- **Visible language toggle on every bilingual README pair.** The root, `skills/svg-infographic`, and `examples/svg-infographic` README pairs now show an inline `English · 한국어` switch directly under the title, replacing the previously invisible HTML-comment cross-links. Readers can discover and switch to the other language straight from the rendered page. Titles and body content are unchanged.

## [0.1.1] — 2026-07-09

### svg-infographic

- **All ten examples redrawn to a refreshed, higher-fidelity visual style** — band containers with pill section headers, white icon cards, numbered step badges, emphasized key steps, and footer rule/summary cards. English + Korean, re-rendered to 2× PNG.
- **Two new synthetic examples**, English + Korean, source SVG + 2× PNG, each with its prompt and provenance — example count **8 → 10**:
  - `ci-cd-artifact-promotion` — a build-once / promote-the-same-digest release-candidate model (build → promote → release fix).
  - `issue-tracker-cicd-approval-flow` — an issue key threading commit → build → test → approval → prod deploy, with a parallel issue-state rail and the approval gate as a state transition.
- **Gallery preview** refreshed to a curated 3×2 six-example montage with labelled cells.
- **SKILL.md guidance upgrade (lightweight):** input-mode classification (brief-first / source-first / research-first), archetype selection from the content signal, conclusion-first titles, an optional 3×3 zone layout aid, an expanded rendering + message review checklist, and an optional attribution/footer layer policy. No engine/DSL — the skill stays a lightweight guide.
- **Usage docs & bilingual gallery:** skill README (EN/KO) usage aligned to the new guidance; a Korean examples gallery (`examples/svg-infographic/README.ko.md`) added with cross-links; per-example provenance simplified to a short, consistent line.
- **Render smoke:** all ten examples verified on macOS; Windows/Linux render paths remain documented and pending.

## [0.1.0] — 2026-07-08

### svg-infographic

- Author technical/structured SVG infographics and diagrams from a description, with SVG as the primary editable vector asset and crisp **2× PNG** preview/export when a headless Chromium browser is available.
- **Rendering:** Chrome / Edge / Chromium paths are documented for macOS, Windows, and Linux; v0.1.0 PNG export is smoke-tested on macOS, with Windows/Linux render verification pending.
- **Archetypes:** cloud/network topology, layer & nested "onion" models, icon cards, before/after comparison, process/data flow, roadmap, qualitative risk and decision matrix — each with a mini recipe.
- **Icon-first:** reusable line-icon set in soft tinted circles; number badges only when sequence matters.
- **First-class Korean/CJK** text with cross-platform font fallback (Apple SD Gothic Neo / Malgun Gothic / Noto Sans KR).
- CSS-variable color tokens (recolor in one place), canvas presets, vertical-centering, text-wrapping, and connector-routing rules.
- **Examples** covering several archetypes (English + Korean, source SVG + 2× PNG, each with its prompt and provenance): `technical-infographic`, `before-after-migration`, `process-flow`, `roadmap`, `cloud-infra-topology`, `skill-overview`, `ai-code-review-loop`, `agent-task-matrix`.

### Repository

- Multi-agent catalog positioning, with Claude Code as the supported v0.1.0 runtime.
- GitHub install guide (clone + copy, latest or pinned tag, update, uninstall) — no remote script executed.
- Apache-2.0 license.
