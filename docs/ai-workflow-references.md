# 출품작의 AI 활용 조사

2026-12-02, 공개 갤러리의 14개 출품작을 기준으로 조사했다. 13개 GitHub 저장소의 기본 브랜치 파일 목록·README·관련 작업 문서·최근 커밋을 확인했다. 개인정보 건강검진의 저장소 링크는 데모 주소와 같아 별도 소스 저장소를 확인하지 못했다. 타인의 프로그램이나 검증 스크립트는 실행하지 않았다.

현재 기본 브랜치에서 `AGENTS.md`와 `CLAUDE.md`가 확인된 저장소는 다다익선 오마주 한 곳이다. 지침 파일이 공개되지 않았다는 사실로 AI를 사용하지 않았다고 판단할 수는 없다. 일부 저장소는 배포본만 공개하고 있다.

## 참고한 작업 방식

| 작품 | 공개 근거에서 확인한 방식 | 이 작업에 적용할 점 |
| --- | --- | --- |
| 다다익선 오마주 | AGENTS를 공통 규칙·문서 인덱스로 두고 영역별 규칙을 분리했다. CLAUDE는 AGENTS를 참조하며 역할 분담·검증 예산을 추가한다. 모델별 용도 문서는 구현·자산·조사를 분담했다고 설명한다. | 공통 원본과 각 심사 역할을 분리하고, 역할 문서에 제품 기획을 복제하지 않는다. |
| 글자의 집 | 실행 계획에 작업 파일·인터페이스·실패 테스트·구현·독립 리뷰·브라우저 확인을 함께 기록했다. 검증한 환경과 실기기 미검증을 구분한다. | 평가에서 재현 행동과 검증 범위를 남기고, 수정 뒤 같은 문제를 다시 확인한다. |
| 건조에서 갈린다 | 현재 브랜치에서는 정리됐지만 과거 커밋에 인수인계·재개·채점 프롬프트가 있다. 목표·현 상태·기존 자산·실패 사례·재검증 항목을 다음 세션에 전달한다. | 이어받기 기록에 완료·미완료·재현 방법을 남긴다. 자체 채점 공식을 공식 심사 기준으로 쓰지는 않는다. |
| 중력을 뒤집으면 | README에 Claude·Codex와 설계·제작했다고 명시한다. 물리·모션·효과·통합·QA를 분리하고 움직임 리뷰에 전후 값과 관찰 환경을 기록했다. | 물리 라이브러리 유무보다 실제 동작과 화면 결과를 확인한다. |
| CLI Manager | AI로 만드는 과정을 구체적으로 밝히지는 않는다. 별도 글쓰기 규칙에서 검증되지 않은 수치·후기 금지, 예시 표시, 모바일에서 가능한 행동을 명시한다. | 사실과 예시, 실제 가능한 CTA를 구분한다. |

위 작업 규칙은 타인의 환경과 시행착오에 맞춘 것이다. 특정 모델명, 호출 횟수 상한, 외부 링크 금지 해석, 점수 계산식을 그대로 가져오지 않는다.

## 14개 출품작 확인 범위

| 작품 | 지침 파일 | AI 활용에 관한 공개 근거 |
| --- | --- | --- |
| [YOU ARE HERE](https://github.com/biyott/landing-2026-you-are-here) | 현재 기본 브랜치에서 미발견 | README는 AI 이미지·음원을 쓰지 않았다고 설명한다. 코딩 AI의 사용 여부와 절차는 확인하지 못했다. |
| [모카번은 유죄다](https://github.com/wp230/MOKABUN) | 미발견 | AI 생성·후가공 자산과 직접 촬영 사진 26장을 함께 사용했다고 설명한다. 교차 검토를 반영했다는 커밋이 있으나 검토 주체·모델은 미확인이다. |
| [PET 알갱이에서 투명 컵까지](https://github.com/kn0831-gyu/pet-sheet-to-cup) | 미발견 | AI 코딩 도구로 작성·개선하고 공정 구조·물리·렌더링을 직접 검수했다고 README에 명시한다. 모델과 프롬프트는 미확인이다. |
| [CLI Manager](https://github.com/woorichicken/parallax-landingthon) | 미발견 | `docs/writing.md`에 문구·예시·모바일 행동 규칙이 있다. 소개하는 제품이 AI 도구를 관리한다는 사실과 이 랜딩의 제작 도구는 구분해야 한다. |
| [다다익선 오마주](https://github.com/yoonsooc/dadaikseon-homage) | AGENTS·CLAUDE 및 영역별 규칙 | 모델별 역할, 작업 보고서, 검증 비용 조정, 출처 오류 수정 기록까지 공개한다. 사용량 숫자는 제작자 집계이며 독립 검증하지 않았다. |
| [따숨교육](https://github.com/song0328/ddasum-landing) | 공개 배포 레포에서 미발견 | 원본·작업 기록은 비공개 레포에 있다고 명시한다. 공개 커밋에 Claude 공동 작성 표기가 있다. 이 표기만으로 대화 내용이나 모델 실행을 검증한 것은 아니다. |
| [블링](https://github.com/haema3/bling-github-pages) | 미발견 | OpenAI ImageGen으로 캐릭터·기능 이미지를 제작하고 한국어 예시·JS·CSS에 AI를 활용했다고 명시한다. |
| [중력을 뒤집으면](https://github.com/zxcrldnjs93-jpg/floor-is-ceiling) | 미발견 | Claude·Codex 공동 설계·제작 설명, 물리·모션별 검증 코드와 움직임 리뷰가 있다. |
| [냈지](https://github.com/JieunCindyShin/nadge-landing) | 미발견 | README에 Claude 활용을 명시한다. 공개 커밋은 파일 업로드 중심이라 세부 작업 과정은 알기 어렵다. |
| [Lv.523 비서](https://github.com/jadenChoo/hackathon-parallax-202611) | 미발견 | 페이지 자체가 AI의 실수를 규칙으로 고쳐 간 경험을 설명한다. 실제 AGENTS 파일이나 523회 대화 원문은 공개된 파일에서 확인하지 못했다. |
| [음악사](https://github.com/mymh121-spec/parallax-hackathon-landing) | 미발견 | 표지의 바이올린·악보를 AI 생성 이미지로 명시한다. 코딩 AI의 역할과 절차는 미확인이다. |
| [건조에서 갈린다](https://github.com/baekjoohoon/electrode-process) | 현재 브랜치에서 미발견 | 과거 커밋의 HANDOFF·RESUME·JUDGE 프롬프트에서 세션 이관과 검증 방법을 확인했다. 현재 유지 중인 지침으로 취급하지 않는다. |
| [글자의 집](https://github.com/keepoki/hangul-house) | 미발견 | `docs/superpowers`의 명세·실행 계획에 에이전트 작업, 실패 테스트, 독립 리뷰, 검증 근거를 기록했다. 모델명은 이 계획에서 확인되지 않는다. |
| [개인정보 건강검진](https://hackathon.parallax.kr/rounds/cmw91br1o0009pj5gyr5e85pp/submissions/cmwu30qec00m9114p3t4vuloy) | 소스 레포 미확인 | 갤러리 설명에 AI와 설계하고 사람이 검수했다고 적혀 있다. 저장소 링크는 데모와 동일하다. |

## 주요 원문

- [다다익선 AGENTS](https://github.com/yoonsooc/dadaikseon-homage/blob/f85b706d1637275fcfc9c57cc3e0697a124e18b8/AGENTS.md), [CLAUDE](https://github.com/yoonsooc/dadaikseon-homage/blob/f85b706d1637275fcfc9c57cc3e0697a124e18b8/CLAUDE.md), [모델별 용도](https://github.com/yoonsooc/dadaikseon-homage/blob/f85b706d1637275fcfc9c57cc3e0697a124e18b8/docs/model-use-cases.md)
- [글자의 집 실행 계획](https://github.com/keepoki/hangul-house/blob/a82e393b7695c4631ba42cad554cd63b4efac228/docs/superpowers/plans/2026-11-20-adaptive-gallery.md)
- [건조에서 갈린다 인수인계 프롬프트](https://github.com/baekjoohoon/electrode-process/blob/2576299361bd0a37b4dd9e061cbcefa163f6320b/docs/HANDOFF-PROMPT.md), [재개 프롬프트](https://github.com/baekjoohoon/electrode-process/blob/7351bd322388b9ffe84f2a6781c84f00fe4fa07e/docs/RESUME-PROMPT.md), [자체 채점 프롬프트](https://github.com/baekjoohoon/electrode-process/blob/accb129cac7ec43cb7655bb3a80b34923544d39a/docs/JUDGE-PROMPT.md)
- [중력을 뒤집으면 움직임 리뷰](https://github.com/zxcrldnjs93-jpg/floor-is-ceiling/blob/9368cd5e20465b8e55b83892b974c1043162b0b6/proto/motion/review-v06R.md)
- [CLI Manager 글쓰기 규칙](https://github.com/woorichicken/parallax-landingthon/blob/2ebe4d662522867afb7630ff214c1154cce92cfd/docs/writing.md)
