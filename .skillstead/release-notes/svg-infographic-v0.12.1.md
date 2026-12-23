> **Latest** refers to the most recently published individual skill release, not a catalog version.

## svg-infographic 0.12.1 — Stop Before Rendering a Broken SVG

Writing `R&D` in a diagram without escaping the `&` makes the SVG malformed. Earlier versions passed such a file and
reported a successful render, but the PNG held only a broken-image icon. The check now stops, and it names the line
and the fix.

It also stops on:

- a raw `<`, or a tag that is unclosed or does not match
- HTML-only references such as `&nbsp;`
- a missing `xmlns` or an undeclared prefix such as `xlink:`
- a file that is not saved as UTF-8

SVGs that already displayed as an image give the same result as before. Diagram types, Stable maturity, and supported
runtimes are unchanged. To update, replace the complete `skills/svg-infographic/` folder; no migration is required.

The check was compared with Chrome 159 on macOS. It has not been run separately on Windows for this release.

### 한국어

그림에 `R&D`처럼 `&`를 그대로 쓰면 SVG 문법이 깨집니다. 이전 버전은 이런 파일을 통과시키고 변환도 성공했다고
알렸지만, PNG에는 깨진 이미지 아이콘만 있었습니다. 이제 검사에서 멈추고 몇 번째 줄을 어떻게 고칠지 알려 줍니다.

다음 경우에도 멈춥니다.

- `<`를 그대로 썼거나, 태그를 닫지 않았거나 짝이 맞지 않을 때
- `&nbsp;`처럼 HTML에서만 쓰는 표기가 있을 때
- `xmlns`가 없거나 `xlink:` 같은 접두어를 선언하지 않았을 때
- 파일을 UTF-8로 저장하지 않았을 때

정상으로 보이던 SVG의 결과는 그대로입니다. 다이어그램 종류, Stable 성숙도, 지원 실행 환경도 바뀌지 않습니다.
업데이트하려면 `skills/svg-infographic/` 폴더 전체를 교체하세요. 따로 옮기거나 바꿀 설정은 없습니다.

macOS의 Chrome 159와 비교해 확인했습니다. 이번 버전을 Windows에서 따로 실행해 보지는 않았습니다.

- [Package / 패키지](https://github.com/kyungseo/skillstead/tree/svg-infographic/v0.12.1/skills/svg-infographic)
- [Changelog / 변경 기록](https://github.com/kyungseo/skillstead/blob/svg-infographic/v0.12.1/skills/svg-infographic/CHANGELOG.md)
- [Changes / 변경 비교](https://github.com/kyungseo/skillstead/compare/svg-infographic/v0.12.0...svg-infographic/v0.12.1)

The versioned unit is `skills/svg-infographic/`. GitHub source archives contain the whole repository snapshot, not a standalone skill package.
GitHub 소스 압축 파일에는 저장소 전체가 들어 있습니다. 설치 대상은 `skills/svg-infographic/` 폴더입니다.
