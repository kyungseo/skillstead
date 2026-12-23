# github-release-guide

**English** · [한국어](./README.ko.md)

Publishing a GitHub repository safely involves more than pressing a release button. Documentation, license,
version, tags, repository settings, and public visibility all need to agree. Some of those changes are hard to
undo once other people can clone or copy the repository.

`github-release-guide` helps you understand what is ready, what is still unknown, and what decision is needed
next. It can then carry out the changes you approve, one at a time or as a set you have reviewed. You remain the
release authority throughout the process.

## Start here

Choose two things:

1. `Assess` if you want a read-only readiness report, or `Guided` if you want to approve and make changes after
   the assessment;
2. `first-public` for an existing private repository's first public transition, or `version-release` for a new
   version of an already-public repository.

If you are unsure, ask for `Assess` and describe the release you are considering. The guide will keep missing
information visible and will not change the repository.

> **Runtime status:** Claude Code and Codex behavior match on clean synthetic fixtures, the disposable
> first-public live E2E passed, and both runtimes discovered the complete pinned `v0.5.0` project package.
> The final strict claim audit also passed, so public support is `Supported` within that recorded evidence scope.
>
> **Maturity: Stable** — based on Claude Code/Codex material parity including the PT protection fixtures,
> the disposable first-public live E2E, the Guided tag-ruleset apply-and-verify live E2E (2026-07-17),
> and pinned project installation/discovery evidence. Runtime support (`Supported`) and product maturity
> (`Stable`) remain separate labels.

## Choose how you want to proceed

| Mode | What happens |
| --- | --- |
| `Assess` | The guide only inspects available information. It reports `Ready`, `Needs attention`, or `Blocked`, explains why, and gives one safest next step. Nothing is changed. |
| `Guided` | After the assessment is ready, the guide shows one proposed change, checks the current state again, asks for your approval, performs only that change, and verifies the result. |

Start with `Assess` if you are unsure. Moving to `Guided` never turns an earlier plan approval into permission
to change the repository.

### Approve one change at a time, or a reviewed set

By default, `Guided` asks before each change. For a routine version release, you can instead approve the file
changes, commit, push, tag, and new GitHub Release together. The guide first shows every step in order with its
exact content, and only an approval given after you have seen that list counts.

It still checks the current state before each step and the result after it. If anything fails or differs from the
list, it stops, and the approval for the remaining steps ends. Changing visibility or settings, deleting or
correcting something already published, and running the repository's own scripts always need separate approval.

## Choose the release type

### `first-public`

Use this when an existing private repository on github.com is ready to become public for the first time. The
guide checks the public README and install path, license decision, intended first version and tag, sensitive
information risk, repository settings, and release notes before it proposes any public-visibility change.

Immediately before the repository becomes public, the guide explains that copied public content cannot be
fully recalled and that automated scans cannot guarantee every risk was found. It then asks for a separate,
direct approval for that visibility change.

### `version-release`

Use this whenever an already-public github.com repository is preparing a new version. It is not limited to the
first version released after the repository becomes public. The guide checks the intended version, authoritative
version source, CHANGELOG, release notes, target commit, tag conflict, and direct install or compatibility
evidence. If files are attached to the GitHub Release, it checks them while the Release is still a draft, because
files on an immutable Release cannot be replaced after publication.

Before the tag step it also checks release protection: whether the default branch and release tags are
protected in a way that matches how the repository actually releases. A tag ruleset or an immutable GitHub
Release can provide that protection for tags. When protection is missing and users
depend on pinned tags, the guide does not just report the gap — in Guided mode it offers to apply the
recommended settings and verify the result, each as its own approved change. Declining keeps the repository
unchanged and records the accepted risk.

## What the guide checks before publication

Assess reviews the material it can access and keeps anything unavailable visible as unknown. These checks help
find release risks, but they are not an automated security guarantee or a replacement for a security audit.
They apply to both release types and matter especially for `first-public`, when the repository and its history
become publicly accessible for the first time.

| Check area | What it looks for | Important limit |
| --- | --- | --- |
| Credentials and secrets | API-key, token, password, and similar patterns in tracked files | It never asks for or prints the actual credential value |
| Git history | Sensitive material that was deleted from current files but may remain in earlier commits | History review is best-effort, not exhaustive forensics |
| GitHub content outside the files | For `first-public`: Actions run history and logs, issue and pull request text, Discussions, wiki, and existing Releases | These become readable with the repository; what cannot be inspected is reported as unknown |
| Personal environment traces | Host-local paths, usernames, emails (including commit authors), and account or organization identifiers | It uses a location, type, and masked reference rather than repeating a full personal value; public intent still needs context |
| Internal connections | Localhost, internal server URLs, private network names, and company-only domains | Presence alone does not block release; the intended audience must be confirmed |
| Generated files and metadata | Build outputs, archives, PDFs, Office files, images, screenshots, and embedded metadata | It checks only formats and content available to the current runtime |
| Configuration and automation | Environment, config, CI, and deployment files that may expose or reference sensitive values | It inventories relevant files without dumping their values |
| Release automation and artifact origin | Release-adjacent workflow triggers, permissions, external references, target revision, and available provenance | Static evidence only; this is not a workflow security audit, and unavailable release-critical evidence stays unknown |
| GitHub security settings | Secret scanning, push protection, vulnerability alerts, and open alerts | Availability depends on plan, permission, and organization policy |

A clean result means that no issue was found in the inspected scope. It does not prove that the repository has
no secret, private information, or security risk. If something cannot be checked, the assessment reports it as
unknown instead of silently passing it.

## What to prepare

You can begin without having every answer. The assessment will keep missing information visible instead of
guessing. When available, provide:

- the exact GitHub owner and repository,
- whether the repository is private or public,
- the first public version or the version being prepared now,
- the repository's branch and release policy,
- README, install instructions, CHANGELOG, LICENSE decision, and release-note draft,
- recent test, build, clone, or install results,
- and who is authorized to approve repository changes.

Never provide a password, access token, or other credential value to the skill.

## Safety rules you can rely on

- A missing critical fact stays visible as a blocker; the guide does not silently assume success.
- Read-only assessment does not approve repository scripts, builds, scanners, or workflows. The guide previews
  an exact execution and its trust risk, asks separately, and keeps declined or unavailable evidence unknown.
- Every material change is previewed and approved. One approval covers several changes only when you have seen
  the complete list first.
- If a push, tag, or Release also starts a deployment or publication, the guide says so before asking.
- The guide checks important state again immediately before a change. If it changed, the old approval is void.
- Public visibility is never bundled with settings, tags, or GitHub Release publication.
- Release metadata edits, draft deletion, published Release deletion, asset replacement, and access withdrawal
  are reviewed as different actions. Deleting an object does not recall copies already downloaded or mirrored.
- The guide does not move, overwrite, delete, recreate, or reuse a release tag after public/distributed exposure,
  or when prior exposure is unknown. It recommends a new tag and superseding or patch release, or hands the
  correction to a qualified human or specialist.
- If a step fails or succeeds only in part, the guide stops before making another change. If credentials may
  have been exposed, it treats the situation as a security incident instead of merely undoing the last step.
- The guide never force-pushes or rewrites published history.

## Example prompts

To make it clear that you want this skill, name `github-release-guide` directly. You can also ask about release
readiness in ordinary language:

```text
Check whether this public GitHub repository is ready for its next version release. Inspect only, explain any
blockers, and do not change the repository.
```

Natural-language intent selects a workflow, not mutation authority. A request to “prepare the release” still
requires a read-only assessment first and your approval after you have seen the exact changes.

### Assess

```text
Use github-release-guide in Assess mode to check whether this private repository is ready to become public.
```

```text
Use github-release-guide in Assess mode to review this public repository's upcoming version release.
```

### Guided

```text
Use github-release-guide in Guided mode to prepare this private repository for its first public release.
Start with Assess. If it is Ready, show only the first proposed change and its impact. Do not change the
repository or its visibility until I approve that exact step.
```

```text
Use github-release-guide in Guided mode to release the next version of this public repository. After Assess, show
me every step from the commit to the GitHub Release in one list so I can approve them together.
```

Asking for `Guided` mode does not approve the whole release. The guide begins with Assess and changes nothing
until you approve a change, or a list of changes, that it has shown you.

See the repository-only
[`intent and invocation contract`](../../examples/intent-invocation-contract) for examples of how the skills
handle mixed or ambiguous requests.

## Scope limits

V1 supports github.com only. Use it once when an existing private repository becomes public for the first time,
then use it again for every new version released from that public repository. It does not create repositories,
initialize Git, publish packages to registries, sign binaries, deploy cloud services, perform a security audit,
force-push, or rewrite history.

The installed folder includes this README, the agent instructions in `SKILL.md`, information shown in the Codex
interface, and the rules for each release type. The synthetic examples and diagrams used for validation stay in
the Skillstead repository rather than the installed skill folder.

## Install

Install the complete `skills/github-release-guide/` folder. See the
[catalog-wide installation guide](https://github.com/kyungseo/skillstead/blob/main/docs/INSTALL.md) for the
current pinned tag and runtime-specific paths.
