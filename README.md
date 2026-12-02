# 메디수달 랜딩

공고 카드 한 장에서 첫 지원 준비까지 이어지는 랜딩톤용 독립 저장소입니다.

20개의 병원·검사센터·헬스케어 기업 공고를 좌우로 계속 넘겨봅니다. 가운데 카드는 정면으로 펼쳐지고, 옆 카드는 책처럼 서 있습니다. 마음에 드는 카드를 누르면 같은 카드가 화면을 한 바퀴 돌아 **내 공고 칸반**에 담깁니다. 다음 버튼만 조작하는 안내를 따라 **자소서 쓰러가기 → 자소서 만들기 → 문서에 적용 → 작성 완료**로 진행합니다. 마지막에는 종이 한 장이 새로 접혀 선택한 기관에 도착하고 **‘의료기사 지원, 수달이와 함께할래요?’**와 실제 메디수달 [공고 페이지](https://medisudal.vercel.app/jobs)로 가는 버튼이 나타납니다.

공고·기관·문항·응답은 로컬 예시이며 실제 AI API·로그인·서버 저장·지원서 전송은 없습니다. 첫 화면에 가상 공고 체험임을 표시하고 실제 접수 완료 상태는 만들지 않습니다. 새로고침하면 초기화됩니다. 첫 화면에서는 공고를 자유롭게 고릅니다. 한 장을 고른 뒤에는 그 공고로 끝까지 이어지며, 뒤로가기·문항 편집·복사·다운로드 분기는 없습니다.

책 버전은 `158fa1e` 기준 커밋에 보존했습니다. 카드·칸반·채팅·종이새·오로라 버전은 이후 변경입니다. 이 저장소와 Vercel의 `medisudal-landing` 프로젝트는 기존 메디수달 서비스와 별도로 관리합니다.

## 안내

- [랜딩 기획](docs/landing-brief.md), [제품 맥락](PRODUCT.md), [디자인 방향](DESIGN.md)
- [작업 규칙](AGENTS.md), [심사 기준](docs/judging.md), 심사 역할 [A](.agents/judges/judge-a.md)·[B](.agents/judges/judge-b.md)·[C](.agents/judges/judge-c.md)
- [출품작 AI 활용 조사](docs/ai-workflow-references.md), [해외 HR 사례](docs/hr-landing-references.md)

## 실행과 검사

Node.js 22.18 이상, pnpm 10.28.1을 사용합니다.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm lint
pnpm format:check
pnpm build
pnpm preview
```

개발은 `http://127.0.0.1:4178`, 빌드 미리보기는 `http://127.0.0.1:4179`입니다. 같은 저장소에서 실행 중인 서버를 재사용합니다. 미리보기는 `dist/`를 제공하므로 변경 후 빌드해야 합니다.

## 디자인 시스템과 라이브러리

`@medisudal/ui`는 기존 메디수달 디자인 시스템의 수정하지 않은 컴파일 산출물입니다. `vendor/medisudal-ui-0.1.0.tgz`를 상대 파일 의존성으로 설치하여 원본 저장소 없이 빌드할 수 있습니다. [원본 경로·전체 파일 해시](docs/design-system-provenance.json)를 보존합니다. 원본 서비스와 디자인 시스템의 파일·프로세스는 변경하지 않습니다.

- 공개 JobCard·ChatPanel·ChatMessage·ChatComposer·ChatEditProposal·DocumentEditor·ActionButton·ActionLink·Tabs·TextField·Badge·아이콘·토큰·폰트·자산을 사용합니다. 유사 UI를 복제하지 않습니다.
- JobCard에는 기존 5×4 로고 스프라이트 중 각 기관의 로고를 CSS로 표시합니다. 공개 API에 ReactNode 로고 슬롯이 없어 기존 장식 영역만 연결했습니다. 상태 배지 하나를 지원하는 API에는 두 번째 공개 Badge를 기존 footer에 portal로 연결합니다. 원본 컴포넌트는 수정하지 않습니다.
- Motion 14.14.0은 탐색 카드의 측면→정면 회전 스프링, 실측한 카드·칸반 경계 사이의 1.8초 비행과 마지막 종이새의 4.2초 접힘·비행을 보간합니다. SVG는 이 장면에 필요한 도형을 작성한 것이며, 자체 애니메이션 루프나 물리 적분은 없습니다. 줄인 모션에서는 같은 최종 상태로 즉시 이동합니다.
- 전체 오로라 배경도 기존 Motion을 사용합니다. CSS 그라디언트·마스크로 만든 두 빛띠의 transform·opacity만 장면 변경 때 보간하고 정지합니다. 작성 화면에서는 즉시 옅게 정지하며 줄인 모션에서도 위치 변화 없이 최종 구성을 표시합니다. 별도 캔버스·WebGL·애니메이션 의존성은 추가하지 않았습니다.
- Driver.js 1.14.0(MIT)은 공고를 고른 뒤부터 다음 행동의 스포트라이트·힌트 위치·배경 클릭 차단·Tab 순환을 처리합니다. 실제 대상이 생긴 뒤 안내를 시작하고 React의 제안·작성 상태로 연결합니다. 강조 구멍은 버튼 경계·모서리에 맞추고 초점선을 안쪽에 두어 스크롤 패널에서 잘리지 않게 합니다. 추가 런타임 의존성이 없고 배포 ESM 약 47KB·CSS 약 7.5KB입니다. React 19·Vite 8 환경에서 빌드하며 힌트에는 DS 토큰·폰트를 적용합니다.
- Embla 8.6.0 loop가 좌우 드래그·스냅·20↔1 연결을, wheel-gestures 2.3.0이 휠 제스처의 시작·관성을 판별합니다. 기존 연결 함수는 제스처마다 한 번만 넘깁니다. 방향키·Home·End로 탐색하고 Enter·Space로 선택할 수 있습니다. 가장자리에서 잘리는 카드는 숨기고, 측면 카드도 클릭하면 그 기관으로 진행합니다.

데스크톱은 문서와 채팅을 함께, 모바일은 대화·작성본 탭으로 보여줍니다. 안내 대상이 있는 탭으로 이동하며, 다른 문항·입력·편집 조작은 안내가 차단합니다. Q1·Q2·+ 등 기존 제품 UI는 유지합니다. DS Seed Tabs의 display 우선순위에 맞춰 `.letter-chat.mds-chat-panel`에 flex 배치를 명시합니다.

안내 중에도 대화·초안·작성본은 읽을 수 있습니다. Driver.js의 공개 `allowedElements`로 해당 스크롤 영역을 허용하고 내부 조작은 CSS로 막습니다. 포커스 가능한 읽기 영역에서 기본 휠·터치·키보드 스크롤을 사용합니다. Seed의 정지 상태 탭 transform이 허용 영역을 오버레이 아래에 가두지 않도록 안내 중 채팅 콘텐츠의 transform만 해제합니다.

초안에서 PageUp 뒤 PageDown의 기본 동작이 멈추는 브라우저 재현이 있어, 읽기 영역 자체에 초점이 있을 때 두 페이지 키를 기본 `scrollBy`에 연결했습니다. 한 번에 읽기 높이에서 48px를 남기고 이동해 앞 문장과의 연결을 유지합니다. 버튼·Tab 입력에는 적용하지 않습니다.

제안 본문은 실제 `ChatEditProposal`을 사용합니다. 공개 API에 외부 적용 버튼 슬롯이 없어 안내 중 내부 동작 버튼을 숨기고, 대화 스크롤 밖에 공개 `ActionButton`으로 적용 버튼을 배치합니다. 차단된 입력기 자리를 잠시 사용하며 안내 말풍선 공간과 44px 버튼 높이를 확보합니다. `DocumentEditor`는 현재 공개 API에 읽기 전용 옵션이 없어 렌더링된 편집 표면에 `contenteditable=false`를 적용하고 입력 이벤트를 차단합니다. 지연 로드·표면 교체는 `MutationObserver`로 처리하고 정리 시 원래 속성을 복구합니다. 디자인 시스템 패키지와 원본 소스는 수정하지 않습니다.

작성 화면과 Plate 편집기는 지연 로드합니다. 문서 편집기 청크 크기와 CSR에서 사용하지 않는 의존성의 `use client` 지시문 경고가 빌드 로그에 남습니다. 빌드 성공은 실기기 성능 검증이 아닙니다.

엔딩의 큰 임달이는 사용자 요청으로 기존 캐릭터 원본과 제작 기준을 참고해 built-in `image_gen`으로 생성했습니다. 투명 PNG 마스터와 960px WebP(70,654 bytes)를 별도로 보존합니다. [이미지·프롬프트·해시](docs/imdali-ending-prompt.md).

## 코드와 검증

- `JobBrowser`·`OpportunityCard`: 실제 DS 공고 20장과 지원 조건, 좌우 순환 탐색.
- `CardFlight`·`Kanban`: 화면 한 바퀴 비행과 내 공고.
- `LetterWorkspace`·`GuidedAction`: DS 대화·문서, 명시적 제안 적용, 다음 행동 안내.
- `Submission`·`PaperDelivery`: 종이새 전달과 실제 서비스 초대.
- `AuroraBackground`: 모든 장면을 잇는 정지 가능한 오로라 배경.
- `state.ts`·`tests/`: 단일 안내 순서·제안·완료 조건, 이전 공고·문항 보존과 휠 제스처 회귀 검사. 실제 배치·동작은 브라우저에서 확인합니다.

엔딩에서 겹치던 큰 공고 카드 제거는 [R17 기록](docs/reviews/17-validation.md)에 연결합니다.

오로라·임달이 엔딩과 페이지 키 수정은 [R16 기록](docs/reviews/16-validation.md), 안내 중 읽기·말풍선 배치·적용 버튼 수정은 [R15 기록](docs/reviews/15-validation.md), 여러 공고의 탐색 복원과 안내 경계 수정은 [R13 기록](docs/reviews/13-validation.md), 선택 뒤 단일 흐름과 종이새 엔딩은 [R12 기록](docs/reviews/12-validation.md)에 연결합니다. 과거 채팅 패널은 [R10](docs/reviews/10-validation.md), 문항 탭은 [R9](docs/reviews/09-validation.md), 순환 탐색은 [R8](docs/reviews/08-validation.md), 다중 공고·제출 준비는 [R7](docs/reviews/07-validation.md) 기록입니다. 현재 버전에 과거 점수를 이월하지 않습니다. 내부 점수는 공식 심사 예측이 아닙니다.

[외부 자료 고지](THIRD_PARTY_NOTICES.md)와 `public/licenses/`를 참조하세요. 자체 코드·브랜드 자산의 오픈소스 재사용 라이선스를 부여하지 않았습니다. 기존 20개 로고의 [스프라이트](public/brand/organizations-atlas.png)·[생성 출처와 해시](docs/organization-assets.json)·[프롬프트](docs/organization-logo-prompts.md)를 보존합니다.
