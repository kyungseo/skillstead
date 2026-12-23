# Changelog — github-release-guide

Notable changes to the `github-release-guide` skill package.

This file is the version history for **this skill only**. Versions follow
[SemVer](https://semver.org/) and are released independently of the other skills in this catalog.

Released entries use the heading form `## [X.Y.Z] — YYYY-MM-DD`, newest first. An optional
`## [Unreleased]` section may sit above them. This is a parser contract, not a style preference —
automated checks read the topmost released heading to confirm it matches `metadata.version` in
`SKILL.md`. The full grammar is documented at
[`docs/VERSIONING.md`](https://github.com/kyungseo/skillstead/blob/main/docs/VERSIONING.md).

## [0.10.0] — 2026-12-23

### Added

- Release batch: after seeing every step with its exact target and content, the user can approve the file change,
  commit, push, tag, and new GitHub Release together. Each step is still rechecked and verified, and any failure
  or difference ends the approval for the remaining steps. One-by-one approval stays the default. Visibility,
  settings, deletion or correction, and repository code execution always need separate approval.
- Previews now name what a push, merge, tag, or Release publication starts automatically, such as a site
  deployment or a workflow that publishes the Release.
- First-public checks now cover Actions run history and logs, issue and pull request text, and commit author emails.
- Releases with attached files are checked as a draft before publication and downloaded again afterward.

### Changed

- An immutable GitHub Release now counts as release-tag protection when it is observed on the pinned tag.
- Install instructions that pin a version are updated after the new tag resolves. An earlier change needs the user's
  explicit decision or an existing repository convention, with the gap disclosed.
- A step whose approval has ended or whose preview was incomplete is reported as `Blocked` until a corrected preview
  is approved.
- Visibility warnings list GitHub's side effects, including erased stars and watchers.
- Merged repeated tag, Release correction, visibility, and execution rules into one place each. Prohibited tag
  operations are unchanged.
- Added 14 synthetic scenarios. Claude Code and Codex matched the answer key on these and 11 affected existing
  scenarios after two corrective reruns; no release batch has run on a live repository yet.

## [0.9.1] — 2026-09-07

### Documentation

- Clarified Korean explanations of execution approval, published-tag corrections, and release-automation checks. Approval rules and runtime behavior are unchanged.

## [0.9.0] — 2026-07-30

- Separated consumer exposure from platform mutability for Release-object corrections and made metadata edits,
  draft deletion, published Release deletion, asset mutation, and access withdrawal distinct actions.
- Refused move, overwrite, deletion, recreation, or reuse of public, distributed, exposure-history, or
  exposure-unknown release tags while preserving an exact approval gate for confirmed limited-remote correction.
- Added RO1–RO8 answer-key-blind Claude Code/Codex parity evidence, including immutable-release deletion,
  forward correction, non-recall acknowledgment, and broad-request denial behavior.
- Limited release-automation review to release/tag workflows, artifact producers or publishers, and
  release-critical elevated-permission paths, with static trust and provenance classification rather than
  a workflow security-audit claim.
- Split workflow-automation and artifact-provenance applicability so manual or producer-unknown artifacts
  retain provenance handling without expanding unrelated workflow review.
- Separated read-only repository state from repository-code execution safety; scripts, builds, scanners, and
  workflows now require an exact execution preview and separate approval, while declined or unavailable
  evidence remains unknown or a named blocker.
- Extended no-value-output hygiene to PII while preserving masked identifying references, and added RA1–RA7
  fixtures for applicability, trust, provenance, execution refusal, and non-universal attestation behavior.

## [0.8.2] — 2026-07-30

- Added a first-use path for choosing `Assess` or `Guided`, selecting a release profile, and installing the
  complete package from the current pinned tag.
- Clarified the Korean safety guidance so mutation failure, partial success, and credential incidents remain
  distinct recovery states.

## [0.8.1] — 2026-07-28

- Added canonical-name and intent-only release examples that distinguish read-only readiness assessment from
  approval-gated repository mutations.
- Added repository-only collision fixtures for release requests that also involve public-claim or prose work.

## [0.8.0] — 2026-07-24

**Per-skill versioning baseline.** This is not a functional release, and no feature of this skill changed
here. `0.8.0` is the point at which the version number became this skill's own rather than one shared
with the whole catalog — the number carries over from catalog release `v0.8.0` so that the two histories
line up.

The package contents are **not** identical to that catalog release. This entry is where the baseline
artifacts below were added, so the tree deliberately differs. The date is the catalog release date this
baseline continues from; per-skill release dates begin after cutover.

Changes to this skill before that point are recorded in the repository's catalog changelog and are not
reproduced in this file. This skill appears under catalog versions `v0.5.0`, `v0.6.0` — see
[the catalog changelog](https://github.com/kyungseo/skillstead/blob/main/CHANGELOG.md).

- Declared `metadata.version` in `SKILL.md`.
- Bundled the Apache-2.0 licence text as `LICENSE.txt` so it travels with a folder-only install.
