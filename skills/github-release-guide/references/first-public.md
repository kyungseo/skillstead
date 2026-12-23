# First-Public Release Profile

Use this profile only for an existing private repository on github.com. Repository bootstrap and Git
initialization are outside v1.

## Entry gate

Confirm all of the following before Guided:

- Canonical GitHub repository identity and private visibility
- Usable local Git repository and matching GitHub remote
- Default branch and release path
- Owner or delegated authority for visibility and settings
- Authentication, organization SSO, permission, and policy capability
- Selected documentation language, release-communication language, and claim-audit profile

If any prerequisite is unavailable, perform only the possible partial Assess and keep Guided Blocked.

## Assess sequence

1. Classify the release surface using `assessment.md`.
2. Confirm the intended first public version/tag and whether pinned install or setup instructions require
   the tag to exist before visibility changes.
3. Check the clean baseline according to repository convention: worktree, active/release-blocking work,
   stale public status, backlog exposure, README/manual/examples, LICENSE disposition, CONTRIBUTING
   disposition, and generated artifacts.
4. Perform a best-effort sensitive-information and history-risk sweep, including the GitHub-side content in
   `assessment.md` such as Actions logs and pull request text. A clean scan is not proof that nothing
   sensitive exists.
5. Apply the separate workflow-automation and artifact-provenance axes in `assessment.md`. Classify each axis
   from its own evidence and do not infer one from the other. Then review repository-defined
   dependency/test/build evidence and GitHub security alerts.
   Block unresolved critical alerts; record unavailable features and accepted risks explicitly.
6. Review description, topics, About URL, feature toggles, merge methods, automatic branch deletion,
   rulesets/protection at the property level (including release-tag ruleset applicability for the planned
   release convention), bypass, security settings, and profile pinning intent.
7. Prepare public positioning, release title/notes, limitations, install/quick-start evidence, and optional
   announcement. Do not publish an announcement unless requested.

## Guided sequence

Follow the shared state machine. Approve each unit separately, or use one release batch for eligible steps
among 1-4. Steps 6-8 always need their own approval:

1. Make and verify approved release-surface file changes.
2. Commit or merge the public-ready state.
3. Push the approved commit/ref.
4. Create and push a required tag. Verify pinned instructions can resolve it before visibility changes.
5. Re-run the clean baseline, critical-alert check, target identity, remote head, tag, and visibility checks.
6. Present the private-to-public consequences in `assessment.md` and the best-effort scan limitation. Ask
   for a separate explicit acknowledgment immediately before mutation.
7. Change visibility only after that acknowledgment; do not batch settings or release publication with it.
8. Verify public visibility immediately, then preview and apply each settings unit separately.
9. Publish the GitHub Release after its own preview, recheck, and approval. With attached files, follow the
   draft-first steps in `assessment.md`.
10. Run post-public verification and record the observed evidence and accepted risks.

Before visibility changes, a pushed tag may still be a `limited remote surface` only when evidence shows no
public or distributed exposure. Once the repository is public, or whenever prior exposure is unknown, treat
the tag as public. Follow the release-object rules in `assessment.md` for any tag or Release correction and
for a later return to private.

## Post-public verification

Verify directly where capability allows:

- Public clone from a fresh temporary location
- Documented install/quick start and repository-defined validation commands
- README rendering, links, images, examples, LICENSE display, and public-facing limitations
- Default branch, description/topics, Issues/Discussions, merge policy, rulesets/protection, release-tag
  ruleset state matching the planned release convention (or a recorded not-applicable disposition),
  long-lived branch deletion safety, vulnerability alerts, secret scanning, push protection, and open alerts
- Tag target, GitHub Release title/notes, pinned install link, and any compare/detail links
- Attached files, downloaded without signing in, against the approved digests
- Release-critical artifact origin or provenance evidence that the repository uses or claims

Record settings that are unavailable because of plan, account, permission, or policy, with a reason and
revisit trigger.

## Incident boundary

If public exposure reveals a credential or sensitive content, stop ordinary rollback. Tell the user to
rotate or revoke the credential and obtain specialist help for any history rewrite. Returning to private
does not undo exposure.
