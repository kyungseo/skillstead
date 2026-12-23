> **Latest** refers to the most recently published individual skill release, not a catalog version.

## github-release-guide 0.10.0 — Approve a Release From One Complete List

You can now approve a routine release once. In Guided mode, the guide shows every step in order with its exact
content: file changes, commit, push, tag, and the new GitHub Release. After you approve that list, it still checks
the current state before each step and the result after it. If anything fails or differs from the list, it stops and
the remaining approval ends.

Approving one change at a time stays the default. Changing visibility or settings, deleting or correcting something
already published, and running repository scripts always need separate approval.

Other changes:

- Before asking for approval, the guide names what a push or tag starts automatically, such as a site deployment or
  a workflow that publishes the Release.
- For a first public release, it also checks Actions run history and logs, issue and pull request text, and commit
  author emails. Unread logs block the visibility change until you decide.
- Files attached to a Release are compared while it is still a draft, then downloaded and compared again.
- An immutable GitHub Release now counts as tag protection when the guide has observed it.
- Install instructions that pin a version move to the new tag only after that tag resolves.

Claude Code and Codex matched the final answer key on 25 synthetic scenarios, 14 of them new, after wording and
fixture corrections. These check decisions, not a live batch release. Stable maturity and supported runtimes are
unchanged. To update, replace the complete `skills/github-release-guide/` folder; no migration is required.

### 한국어

이제 평소처럼 새 버전을 낼 때 한 번만 승인해도 됩니다. Guided는 파일 수정, 커밋, 원격 저장소 전송(push), 태그 생성,
새 GitHub Release 공개까지 모든 단계의 순서와 정확한 내용을 먼저 보여줍니다. 목록을 보고 승인하면, 단계마다
실행 직전의 상태와 실행한 결과를 확인하며 진행합니다. 실패하거나 목록과 다른 점이 나오면 멈추고, 남은 단계의
승인은 효력을 잃습니다.

기본은 지금처럼 하나씩 승인하는 방식입니다. 공개 범위나 설정을 바꾸는 일, 이미 공개한 것을 지우거나 고치는 일,
저장소의 스크립트를 실행하는 일은 언제나 따로 승인받습니다.

함께 바뀐 점:

- push나 태그로 사이트 배포나 Release 공개가 자동으로 시작된다면, 승인받기 전에 알려줍니다.
- 저장소를 처음 공개할 때 Actions 실행 기록과 로그, 이슈와 PR의 글, 커밋 작성자 이메일도 확인합니다. 읽지 않은
  로그가 남아 있으면 사용자가 결정할 때까지 공개 전환을 막습니다.
- Release에 첨부한 파일은 초안 상태에서 대조하고, 공개한 뒤 내려받아 다시 대조합니다.
- 변경할 수 없게 설정된 Release(immutable release)를 확인하면 태그가 보호된 것으로 인정합니다.
- 버전을 고정한 설치 안내는 새 태그를 확인한 뒤에 바꿉니다.

Claude Code와 Codex는 문구와 시험 자료를 보완한 뒤 가상 시나리오 25개(새 시나리오 14개 포함)에서 최종 정답표와
일치했습니다. 판단을 시험한 결과이며, 묶음 승인으로 실제 릴리스를 진행한 결과는 아닙니다. Stable 성숙도와
지원 실행 환경은 그대로입니다. 업데이트하려면 `skills/github-release-guide/` 폴더 전체를 교체하세요. 따로 옮기거나
바꿀 설정은 없습니다.

- [Package / 패키지](https://github.com/kyungseo/skillstead/tree/github-release-guide/v0.10.0/skills/github-release-guide)
- [Install / 설치 안내](https://github.com/kyungseo/skillstead/blob/main/docs/INSTALL.md)
- [Changelog / 변경 기록](https://github.com/kyungseo/skillstead/blob/github-release-guide/v0.10.0/skills/github-release-guide/CHANGELOG.md)
- [Changes / 변경 비교](https://github.com/kyungseo/skillstead/compare/github-release-guide/v0.9.1...github-release-guide/v0.10.0)

GitHub source archives contain the whole repository snapshot; install the selected skill folder.
GitHub 소스 압축 파일에는 저장소 전체가 들어 있습니다. 설치 대상은 선택한 스킬 폴더입니다.
