# svg-infographic

[English](./README.md) · **한국어**

한 줄로 요청하면 수정할 수 있는 SVG와 화면 검사를 거친 2× PNG를 만듭니다. 아키텍처, 작업과 데이터 흐름,
변경 전후 비교, 선택지 비교표, 로드맵과 공유용 한 장 요약에 적합합니다. 완성한 그림은 PowerPoint에서 고칠 수 있는
도형으로도 바꿀 수 있습니다. Claude Code와 Codex에서 사용할 수 있습니다.

에이전트가 자료를 읽고 그림에서 무엇을 말할지 정한 뒤 SVG를 직접 그립니다. 그린 그림은 브라우저에서 열어
실제로 재 봅니다. 상자를 벗어난 글자, 겹친 글자, 라벨을 지나는 화살표가 있으면 고친 뒤에 완성으로 전달합니다.

## 빠르게 시작하기

자료를 가리키고 그림을 요청하면 됩니다. 다이어그램 종류를 정하지 않아도 됩니다.

```text
svg-infographic으로 이 README의 "동작 방식"을 설명하는 그림을 그려 줘.
```

읽을 사람, 언어, 크기, 저장할 폴더는 중요할 때만 알려 주세요. 따로 정하지 않으면 에이전트가 정해서 문서 옆에
저장하고, 무엇을 가정했고 무엇을 뺐는지 알려 줍니다.

## 실행 환경 지원

**Supported: Claude Code + Codex.** 지금의 작업 순서는 macOS에서 Claude Code와 Codex로 실행해 보았습니다.
Windows에서는 이전 버전을 Windows 11 ARM64 VM의 Codex App으로 확인했으며, 이 결과가 모든 Windows PC에
해당하는 것은 아닙니다. Linux 브라우저 렌더링 경로는 문서화했지만 아직 직접 검증하지 않았습니다.

## 잘 맞는 작업

- 텍스트 설명을 아키텍처 / 토폴로지 다이어그램으로 정리
- 문서, 슬라이드, 소셜 포스트에 넣을 기술 한 장 요약
- 마이그레이션 또는 현대화 Before / After 비교
- 프로세스, 데이터, 요청 경로 플로우
- 한국어/CJK 텍스트가 깨지면 안 되는 다이어그램

## 동작 방식

1. **요점 정하기** — 요청한 부분과 그 근거가 되는 자료를 읽고 그림에서 말할 요점 하나를 정합니다. 결론이 달라지는
   조건은 남기고, 나머지 내용은 본문에 맡깁니다.
2. **그리기** — 핵심 관계가 가장 잘 보이는 배치를 고르고, 칸의 좌표를 계산한 뒤 SVG를 씁니다.
3. **렌더링과 자동 검사** — `scripts/render.mjs figure.svg --review`가 원본을 검사하고 2× PNG를 저장한 다음, 그려진
   그림을 브라우저에서 잽니다. 종료 코드 7은 눈에 보이는 결함을 찾았다는 뜻이고, 8은 자동 검사를 끝내지 못했다는
   뜻입니다. 두 경우에도 PNG는 저장되므로 결과를 확인한 뒤에 사용하세요.
4. **보고 대조하기** — PNG를 열어 주장, 라벨, 숫자를 원문과 대조합니다. 있던 그림을 다시 그릴 때는 조건이나 숫자가
   빠지지 않았는지도 확인합니다.
5. **전달하기** — 두 파일의 경로, 그림이 보여 주는 내용 한 문장, 가정하거나 뺀 내용을 알려 줍니다. 결함이 남았거나
   검사하지 못한 그림은 완성이라고 하지 않고 그 상태를 그대로 알립니다.

이 검사는 눈에 보이는 결함을 찾습니다. 내용이 맞는지는 판단하지 못하므로 공개하기 전에 그림을 직접 읽어 보세요.

### PowerPoint에서 고칠 수 있게 바꾸기

“`svg-infographic`으로 이 그림을 PowerPoint에서 고칠 수 있는 도형으로 바꿔 줘.”처럼 요청하면 그림마다 슬라이드 한
장이 든 `.pptx`를 만듭니다. 상자, 선, 글상자를 PowerPoint에서 바로 고칠 수 있고, 그림 전체가 묶음 하나라서 쓰던
슬라이드에 복사해 붙이면 됩니다.

- 슬라이드에서 차지할 폭을 함께 알려 주세요. PowerPoint에서는 묶음을 줄여도 글자 크기가 줄지 않습니다.
- 맑은 고딕처럼 파일을 열 컴퓨터에 설치된 글꼴을 지정하세요. 그 글꼴이 없으면 다른 글꼴로 바뀌어 글자 폭이나 줄
  위치가 달라질 수 있습니다.
- 그러데이션, 무늬, 이미지, 잘라내기(clip path), 곡선을 따라 쓴 글자는 바꾸지 못합니다. 이런 요소가 있으면
  어느 것인지 알려 주고 변환을 멈춥니다. 손그림의 흔들림 같은 일부 필터 효과는 빼고 만든 뒤, 무엇을 뺐는지 알려 줍니다.
- 밝은 바탕색은 슬라이드 배경이 되므로, 복사하는 묶음에는 들어가지 않습니다.

변환에는 [`scripts/to-pptx.mjs`](./scripts/to-pptx.mjs)를 사용합니다. PNG를 만들 때와 같이 Node.js 18 이상과 Chromium
계열 브라우저가 필요하고, PowerPoint가 설치되어 있지 않아도 됩니다.

### 완성한 그림을 템플릿에 배치하기

요청하면 검사를 마친 PNG를 4:5 비율의 노트, 갤러리 벽, 세로형 모니터 템플릿에 배치해 별도 PNG로 저장합니다.
“`svg-infographic`으로 지금 설명한 내용을 그려 줘. 결과는 노트 템플릿으로 보여 줘.”처럼 요청하면 됩니다.
템플릿을 고르지 않으면 노트를 사용합니다. 원래 SVG와 PNG는 그대로 남습니다.

우측 하단에 서명을 표시하려면 “`kyungseo.github.io`를 서명으로 넣어 줘”처럼 원하는 문구를 함께 알려 주세요.
서명은 생략할 수도 있습니다. 먼저 **[presentation 예제](../../gallery/index.html)** 를 보고, CLI·custom manifest·검증
상세가 필요한 개발자는 [`presentation contract`](./references/presentation/contract.md)를 참고하세요.

## 그릴 수 있는 그림

| 내용 | 자주 맞는 형태 |
| --- | --- |
| 시스템이나 구성 요소와 그 연결 | 사이를 오가는 경로. 무엇이 오가는지 헷갈리는 곳에는 이름을 붙임 |
| 순서가 있는 단계, 승인, 인계 | 순서대로 놓은 단계와, 조건을 적은 갈림길 |
| 한 질문에 대한 여러 선택지 | 같은 열을 가진 행 |
| 이전 판과 새 판 | 같은 부분은 나란히 맞추고 바뀐 부분을 드러냄 |
| 계층, 범위, 포함 관계 | 쌓거나 겹친 영역과 각 사례의 위치 |
| 단계와 일정 | 로드맵이나 타임라인 |
| 몇 개의 숫자 | 같은 눈금의 막대, 또는 비교 대상 옆에 크게 쓴 숫자 하나 |

정해진 목록이 아니라 출발점입니다. 여러 형태를 함께 쓰거나 다른 형태로 그릴 수도 있습니다.

생성 기록(receipt)이 남는 고정된 장면이 필요하면 TypePack을 사용할 수 있습니다.
[`references/types/selection.md`](./references/types/selection.md)를 참고하세요.

## 프롬프트 예시

가지고 있는 것부터 주면 됩니다.

- **주제만 있을 때** — 일반적인 지식으로 그리고, 무엇을 가정했는지 알려 줍니다.
- **문서, 메모, 코드가 있을 때** — 요점을 찾아 그립니다. 해석에 따라 그림이 달라질 때만 묻습니다.
- **이미 그림이 있을 때** — 다시 그리고, 조건과 숫자가 그대로 있는지 확인합니다.

이 스킬을 쓰고 싶다는 점을 분명히 하려면 `svg-infographic` 이름을 직접 말하세요. 이름 없이도 원하는
산출물을 자연스럽게 설명할 수 있습니다.

```text
이 전환 계획을 수정 가능한 기술 SVG와 2× PNG로 만들어 줘.
```

```text
svg-infographic으로 이 클라우드 아키텍처를 깔끔한 토폴로지 다이어그램으로 그려줘:
Application Gateway -> APIM -> AKS -> PostgreSQL.
```

```text
svg-infographic으로 이 모놀리스-마이크로서비스 전환 계획을 Before / After 인포그래픽으로 바꿔줘.
```

```text
svg-infographic으로 이 4가지 레이어를 설명하는 한국어 4:5 소셜 인포그래픽을 만들어줘.
```

여러 스킬이 섞이거나 요청이 모호할 때 어떻게 처리하는지는 저장소 전용
[`intent와 invocation 계약`](../../examples/intent-invocation-contract/README.ko.md)의 예시에서
확인할 수 있습니다.

## 상세 프롬프트 예시

읽을 사람, 내용, 모양을 직접 정하고 싶을 때는 조금 더 긴 프롬프트를 쓰면 좋습니다.

```text
svg-infographic으로 아래 내용을 한국어 기술 인포그래픽으로 만들어줘.

주제: AI 코드 리뷰 루프

대상 독자: PR 리뷰 파이프라인 동작을 훑어보는 엔지니어
핵심 메시지: 루프 안의 AI 리뷰어가 사람 승인 전에 위험한 변경을 잡아낸다
(핵심 메시지를 주면 제목이 주제 라벨이 아니라 결론을 앞세울 수 있다)

목표:
- 개발자가 PR을 올린 뒤 AI agent가 리뷰하고, 사람이 승인하고, 변경사항이 다시 반영되는 흐름을 한눈에 보여준다.
- 문서나 소셜에 공유할 수 있는 깔끔한 flat technical infographic 스타일로 만든다.

구성:
1. Developer opens PR
   - 코드 변경
   - 테스트 결과 첨부
2. AI Review Agent
   - diff 분석
   - 위험 지점 표시
   - 테스트 누락 확인
3. Human Reviewer
   - 판단이 필요한 코멘트 확인
   - false positive 정리
4. Patch & Verify
   - 수정 반영
   - 테스트 재실행
5. Merge Ready
   - 승인 완료
   - PR merge

표현 방식:
- 왼쪽에서 오른쪽으로 흐르는 process flow
- 각 단계는 둥근 카드로 표현
- 각 카드에는 간단한 line icon을 넣기
- AI Review Agent 단계는 강조 색상으로 표시
- 하단에 작은 legend를 넣기:
  - solid arrow = normal path
  - dashed arrow = feedback loop

출력:
- docs/images에 저장해줘.
- SVG 원본과 2x PNG를 모두 만들어줘.
- 한국어 글자가 깨지지 않는지 확인해줘.
- 스타일, 폰트, 색상은 스킬 기본값을 써줘.
```

더 많은 실제 프롬프트는 [예제 갤러리](https://github.com/kyungseo/skillstead/tree/main/examples/svg-infographic)에서
볼 수 있습니다. **각 예제 폴더의 README에는 결과물을 만들 때 사용한 영문·한국어 프롬프트가 그대로
들어 있습니다.** 필요한 결과와 가까운 예제를 골라 활용하면 됩니다.

## 바꿀 수 있는 기본값

에이전트는 아래 기본값을 묻지 않고 사용합니다. 다르게 하고 싶은 것만 요청에 적으면 됩니다.

| 항목 | 기본값 | 변경 가능 |
| --- | --- | --- |
| 스타일 | 평면형, 밝은 배경 | dark mode, 브랜드 스타일, 손그림 **sketch 프리셋** |
| 색상 | 흰 카드, 핵심 부분은 파랑. 달라지는 부분에 보통 한 가지 색을 더함 | 브랜드 색상 |
| 아이콘 | 위치를 찾는 데 도움이 되는 곳에만 line icon | 없음, 지정 아이콘 |
| 폰트 | Pretendard -> Apple SD Gothic Neo -> Malgun Gothic / Noto Sans KR 폴백 | 지정 폰트 |
| 크기 | 폭 1200~1280px, 높이는 내용에 맞춤 | 슬라이드 1600×900, 소셜 1080×1350, 원하는 크기 |
| 언어 | 원문의 언어 | 한국어, 영어, 두 언어 함께 |
| Footer | 없음 | 출처, 날짜, 작성자 한 줄 |

## 출력

지정한 곳에 저장하고, 지정하지 않으면 설명할 문서 옆에 저장합니다. 관련 없는 파일은 덮어쓰지 않습니다.

- `*.svg` — 문서와 HTML에 쓰는 수정 가능한 원본
- `*.png` — 슬라이드, 썸네일, 소셜 게시물에 쓰는 2× 출력본
- `*.pptx` — 요청할 때만 만드는, 고칠 수 있는 PowerPoint 도형

## 요구 사항과 Node가 없을 때의 진행 방법

스킬을 설치하거나 Agent가 스킬을 발견하는 데는 Node.js가 필요하지 않습니다. 편집 가능한 SVG도
Node 없이 작성할 수 있습니다. 자동 lint부터 PNG 검증까지 전체 workflow를 사용하려면 다음 도구가
필요합니다.

- `scripts/check-svg.mjs`와 표준 렌더러 `scripts/render.mjs` 실행을 위한 Node.js 18 이상
- PNG 출력을 위한 Chrome, Edge 또는 Chromium

선택형 `scripts/render.sh` wrapper를 사용하려면 Bash가 필요합니다(Windows에서는 Git Bash). Windows
PowerShell이나 CMD에서는 `node scripts/render.mjs`를 바로 실행할 수 있습니다.

검사기는 Node.js 표준 라이브러리만 사용하므로 `npm install`이나 별도의 npm package는 필요하지
않습니다. Agent는 작업을 시작할 때 설치된 Node 버전을 확인합니다. Node 18 이상이 없으면 현재
환경의 package manager에 맞는 정확한 설치 명령을 보여주고, Node를 대신 설치한 뒤 자동 검증을
계속할지 묻습니다. 사용자 승인 없이 시스템을 변경하거나 원격 `curl | sh` installer를 실행하지
않습니다.

설치를 원하지 않아도 이전 버전의 품질 기준은 유지합니다. Agent가 전체 수동 원본 점검을 수행하고,
Chrome, Edge 또는 Chromium을 직접 실행해 2× PNG를 만든 뒤 크기와 실제 화면을 확인합니다. 결과를
전달할 때는 자동 source lint를 실행하지 않았다는 사실과, 수동 원본 점검 및 PNG 검증을 통과했다는
사실을 구분해서 알려줍니다. 운영체제에서 PNG 크기를 읽을 방법을 찾지 못한 경우에도 그 제한을
따로 밝힙니다. Chromium 계열 browser도 없을 때만 두 제한을 명시한 SVG-only 초안으로 마무리합니다.

## 설치

Claude Code 또는 Codex의 skills 디렉터리에 패키지를 복사합니다. Claude Code는 전역
`~/.claude/skills/` 또는 프로젝트의 `.claude/skills/`를 사용하고, Codex는 전역
`~/.codex/skills/` 또는 프로젝트의 `.agents/skills/`를 사용합니다. 여러 파일로 구성된 패키지이므로
폴더 전체를 복사해야 합니다.

```text
<skills-dir>/svg-infographic/
├── SKILL.md                  # 핵심 작업 절차(진입점)
├── README.md                 # 영어 안내 문서
├── README.ko.md              # 이 문서
├── CHANGELOG.md              # 이 스킬의 릴리스 이력
├── LICENSE.txt               # Apache-2.0 전문(패키지와 함께 이동)
├── assets/
│   ├── fonts/                # 번들 서체와 OFL 고지(Pretendard, Hi Melody)
│   └── presentation-surfaces/ # 선택형 3종 raster 배경
├── references/
│   ├── manual-route.md       # 고정 장면, page frame, sketch 순서, Node.js 없이 작업하기
│   ├── design-kernel.md      # 토큰, page frame, 브랜드 색상 계약
│   ├── archetypes.md         # 다이어그램 유형별 골격, 시각 표현 지침, 점검 항목
│   ├── authoring.md          # 상세 규칙, 아이콘 모음, 수동 렌더링 대안
│   ├── sketch.md             # 선택형 정돈된 손그림 프리셋(종이·손글씨·거친 선)
│   ├── PROMPT-GALLERY.md     # TypePack별 요청 문구와 생성 명령
│   ├── package-surface.yaml  # 어떤 파일이 어떤 digest에 속하는지 — 구성원 SSoT
│   ├── language-policy.yaml  # English-canonical이어야 하는 범위
│   ├── delivery/             # 폰트 전달 정책(portable / system)
│   ├── skins/                # palette profile, 파생 규칙, PageFrame, registry
│   ├── typography/           # 서체 family·face·라이선스
│   ├── types/                # TypePack manifest, 타입별 spec과 입력
│   ├── media/                # canonical skin contact sheet
│   ├── presentation/         # projection 계약과 strict surface manifest
│   └── legacy/               # 대체된 계약의 출처 보존본
└── scripts/
    ├── generate.mjs          # TypePack 생성과 receipt 검증(진입점)
    ├── check-svg.mjs         # source lint gate, --palette-profile 포함
    ├── check-figure.mjs      # 그려진 그림을 브라우저에서 재는 검사
    ├── check-layout.mjs      # layout container·binding·reservation gate
    ├── check-language.mjs    # normative surface의 English-canonical 가드
    ├── compose.mjs           # 다중 fragment 합성과 receipt
    ├── skin.mjs              # profile resolve·validate, manifest, delivery, typography-check
    ├── preflight.mjs         # digest 계산과 패키지 무결성
    ├── measure-text.mjs      # 브라우저 텍스트 측정(번들 서체, fail-closed)
    ├── render.mjs            # lint → browser 렌더링 → 2× PNG. --review는 결과까지 잰다
    ├── projection.mjs        # 선택형 검증 surface projection + receipt
    ├── render.sh             # render.mjs를 호출하는 얇은 Bash wrapper
    ├── font-probe.mjs        # 런타임 폰트 로드·computed 확인
    ├── font-subset.py        # OFL 준수 subsetter(빌드 전용, fontTools·brotli 고정)
    ├── route-orthogonal.mjs  # connector 배선(lib)
    ├── to-pptx.mjs           # SVG → 고칠 수 있는 PowerPoint 도형
    ├── text-metrics.mjs      # 글자 폭 추정(lib)
    ├── treatment.mjs         # surface treatment resolver(lib)
    ├── residual-disposition.mjs  # residual floor 판정(lib)
    ├── preflight-lib.mjs     # digest helper(lib)
    ├── run-tests.sh          # 전체 suite. SVGINFO_STRICT=1이면 skip을 거부한다
    ├── *.test.mjs            # 위 각 script에 대응하는 suite
    └── fixtures/ …           # 영역별 fixture 트리(layout, skin, compose, legacy)
```

macOS, Linux와 Windows에서 전역 또는 프로젝트 경로에 설치하는 명령은
[`docs/INSTALL.ko.md`](https://github.com/kyungseo/skillstead/blob/main/docs/INSTALL.ko.md)를 참고하세요.

## 예제

전체 갤러리:

**https://github.com/kyungseo/skillstead/tree/main/examples/svg-infographic**

토폴로지, 계층·온니언 모델, 변경 전후 비교, 프로세스 흐름, 로드맵, 의사결정 매트릭스,
CI/CD 아티팩트 승격, 이슈 트래커 승인 흐름과 스킬 자체 소개를 영문·한국어 예제로 제공합니다.

저장소에는 TypePack 카탈로그를 훑어볼 수 있는 갤러리도 있습니다. 타입마다 한국어·영어 canonical
예제와 그것을 만든 프롬프트, 그리고 근거가 되는 receipt 정보를 함께 보여줍니다.

**https://github.com/kyungseo/skillstead/blob/main/gallery/index.html**

둘 다 참고용입니다. 이 스킬은 이 디렉터리의 파일만으로 동작합니다.

## 범위

이 스킬은 평면형 구조 시각 자료에 적합합니다. 요청하면 **sketch 프리셋으로** 종이 배경, 한국어
손글씨 폰트, 거친 선과 형광펜을 사용한 "정돈된 손그림" 느낌도 만들 수 있습니다. 이 경우에도 배치는
계산한 값을 따릅니다. 다음 작업에는 적합하지 않습니다.

- 사진 또는 일러스트 중심 마케팅 그래픽
- 막대, 선, 산점도, 히트맵 같은 통계 차트
- 마스코트, 캐릭터, 장면 일러스트 (sketch 프리셋에서도 제외)

PNG export를 사용할 수 없는 환경에서는 SVG를 먼저 제공하고 한계를 명시합니다.
