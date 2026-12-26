> **Latest** refers to the most recently published individual skill release, not a catalog version.

## svg-infographic 0.14.0 — Figures You Can Edit in PowerPoint

A figure pasted into a deck as a picture cannot be corrected there. Now you can ask for the same figure as PowerPoint
shapes. You get a `.pptx` with one slide per figure, where the boxes, lines, arrows and text boxes can be edited. The
whole figure is one group, so you can copy it into your own deck.

- Say how wide the figure will be on the slide. PowerPoint does not scale text when you resize a group.
- Name a font installed on the computers that will open the file, such as Malgun Gothic.
- A light page colour becomes the slide background, so it does not come along when you copy the group.
- Gradients, patterns, images, clip paths and text on a path cannot be converted. The script names them and stops
  without writing a file. Some filter effects, such as the hand-drawn wobble, are left out, with a note.

New figures also use quieter colours. Only the parts that carry the point are tinted, and a tinted box no longer has an
outline and text in the same hue. In a document that already has figures, new ones follow their colours and text sizes.

To update, replace the complete `skills/svg-infographic/` folder. Existing SVG files are not changed.

The converter was checked on macOS with more than 200 figures: every character was present in the slides, the files
passed an Office Open XML schema check, and the slides were compared with the original figures in LibreOffice. In Microsoft
PowerPoint for Mac, a four-slide file was opened, edited, copied to another slide, saved and reopened without problems.
The converter has not been run on Windows, and the files have not been opened in PowerPoint there.

### 한국어

슬라이드에 그림을 이미지로 넣으면 거기서는 고칠 수 없습니다. 이제 같은 그림을 PowerPoint 도형으로 달라고 요청할 수
있습니다. 그림마다 슬라이드 한 장이 든 `.pptx`를 만들며, 상자, 선, 화살표, 글상자를 바로 고칠 수 있습니다. 그림
전체가 묶음 하나라서 쓰던 슬라이드에 복사해 붙이면 됩니다.

- 슬라이드에서 차지할 폭을 함께 알려 주세요. PowerPoint에서는 묶음을 줄여도 글자 크기가 줄지 않습니다.
- 맑은 고딕처럼 파일을 열 컴퓨터에 설치된 글꼴을 지정하세요.
- 밝은 바탕색은 슬라이드 배경이 되므로, 그림을 복사할 때 함께 옮겨지지 않습니다.
- 그러데이션, 무늬, 이미지, 잘라내기(clip path), 곡선을 따라 쓴 글자는 바꾸지 못합니다. 이런 요소가 있으면
  어느 것인지 알려 주고 변환을 멈춥니다. 손그림의 흔들림 같은 일부 필터 효과는 빼고 만든 뒤, 무엇을 뺐는지 알려 줍니다.

새로 그리는 그림의 색도 차분해졌습니다. 요점이 되는 부분에만 바탕색을 쓰고, 그 상자에 같은 색 테두리와 글자를 겹쳐
쓰지 않습니다. 이미 그림이 있는 문서에서는 있던 그림의 색과 글자 크기에 맞춥니다.

업데이트하려면 `skills/svg-infographic/` 폴더 전체를 교체하세요. 이미 만든 SVG 파일은 바뀌지 않습니다.

변환은 macOS에서 그림 200장 이상으로 확인했습니다. 글자가 모두 슬라이드에 들어 있었고, 파일은 Office Open XML 형식
검사를 통과했으며, LibreOffice에서 원래 그림과 비교했습니다. Mac용 Microsoft PowerPoint에서는 슬라이드 네 장짜리 파일을
열어 글자를 고치고, 그림을 다른 슬라이드에 복사하고, 저장한 뒤 다시 열어 문제가 없음을 확인했습니다. Windows에서는
변환기를 실행하거나 PowerPoint로 파일을 열어 보지 않았습니다.

- [Package / 패키지](https://github.com/kyungseo/skillstead/tree/svg-infographic/v0.14.0/skills/svg-infographic)
- [Changelog / 변경 기록](https://github.com/kyungseo/skillstead/blob/svg-infographic/v0.14.0/skills/svg-infographic/CHANGELOG.md)
- [Changes / 변경 비교](https://github.com/kyungseo/skillstead/compare/svg-infographic/v0.13.0...svg-infographic/v0.14.0)

The versioned unit is `skills/svg-infographic/`. GitHub source archives contain the whole repository snapshot, not a standalone skill package.
GitHub 소스 압축 파일에는 저장소 전체가 들어 있습니다. 설치 대상은 `skills/svg-infographic/` 폴더입니다.
