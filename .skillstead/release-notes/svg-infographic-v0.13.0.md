> **Latest** refers to the most recently published individual skill release, not a catalog version.

## svg-infographic 0.13.0 — One-Line Requests, Checked on Screen

"Draw a figure for this" is now enough. The agent reads the material, picks the one point the figure should make, and
draws the SVG directly. Earlier versions started from a list of scene types and often returned rows of similar boxes.

After rendering, the figure is opened in the browser and measured. The check reports:

- text that leaves its box or the canvas
- text drawn on top of other text
- arrows or outlines that run through a label

`render.mjs --review` exits with 7 when it finds a visible defect and 8 when it could not measure the figure. Such a
figure is not handed over as finished. The check cannot tell whether the content is right, so read the figure before
you publish it.

Also in this version:

- When an existing figure is redrawn, its conditions and numbers are compared with the new one.
- The icon set has 49 line icons.
- `skin.mjs` no longer cuts off long output when it is piped to another program.

The agent no longer lists defaults and waits for an answer before drawing. If you want a specific reader, size, language
or folder, put it in the request. TypePacks, the sketch preset, and presentation surfaces work as before. To update,
replace the complete `skills/svg-infographic/` folder.

The new workflow was run on macOS with Claude Code and Codex. It has not been run separately on Windows for this release.

### 한국어

이제 "이 내용으로 그림 그려 줘" 한 줄이면 됩니다. 에이전트가 자료를 읽고 그림에서 말할 요점 하나를 정한 뒤 SVG를
직접 그립니다. 이전 버전은 정해진 장면 종류에서 시작해서 비슷한 상자만 늘어놓은 그림이 자주 나왔습니다.

그린 뒤에는 브라우저에서 그림을 열어 재고, 다음과 같은 결함을 알려 줍니다.

- 상자나 화면 밖으로 나간 글자
- 서로 겹친 글자
- 라벨을 지나는 화살표나 테두리

`render.mjs --review`는 눈에 보이는 결함을 찾으면 7, 재지 못하면 8로 끝납니다. 이런 그림은 완성이라고 전달하지
않습니다. 내용이 맞는지는 이 검사로 알 수 없으니 공개하기 전에 그림을 직접 읽어 보세요.

이 밖에 바뀐 점입니다.

- 있던 그림을 다시 그릴 때 조건과 숫자가 빠지지 않았는지 대조합니다.
- 선 아이콘이 49개로 늘었습니다.
- `skin.mjs`의 긴 출력이 다른 프로그램으로 넘길 때 잘리던 문제를 고쳤습니다.

이제 그리기 전에 기본값을 나열하고 답을 기다리지 않습니다. 읽을 사람, 크기, 언어, 저장할 폴더를 정하고 싶으면
요청에 함께 적어 주세요. TypePack, 손그림 프리셋, presentation surface는 전과 같이 동작합니다. 업데이트하려면
`skills/svg-infographic/` 폴더 전체를 교체하세요.

새 작업 순서는 macOS에서 Claude Code와 Codex로 실행해 보았습니다. 이번 버전을 Windows에서 따로 실행해 보지는
않았습니다.

- [Package / 패키지](https://github.com/kyungseo/skillstead/tree/svg-infographic/v0.13.0/skills/svg-infographic)
- [Changelog / 변경 기록](https://github.com/kyungseo/skillstead/blob/svg-infographic/v0.13.0/skills/svg-infographic/CHANGELOG.md)
- [Changes / 변경 비교](https://github.com/kyungseo/skillstead/compare/svg-infographic/v0.12.1...svg-infographic/v0.13.0)

The versioned unit is `skills/svg-infographic/`. GitHub source archives contain the whole repository snapshot, not a standalone skill package.
GitHub 소스 압축 파일에는 저장소 전체가 들어 있습니다. 설치 대상은 `skills/svg-infographic/` 폴더입니다.
