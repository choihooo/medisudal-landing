# 메디수달 랜딩

메디수달의 첫 취업 준비를 **공고 책 한 권 안에서** 체험하는 랜딩톤용 독립 저장소입니다.

예시 병원·검사센터·헬스케어 기업 20곳의 서가를 좌우로 드래그하거나 휠·트랙패드로 넘기고, 원하는 책 표지를 한 번 클릭해 엽니다. 책 안에서 공고 담기 → 임달이와 경험 대화 → 자소서 제안 적용·직접 편집 → 제출 단계 보기 → 지원 완료 체험 기록까지 이어집니다. 마지막 **내 준비 요약 저장하기**는 현재 작성본과 체험 상태를 실제 텍스트 파일로 내려받습니다. 별도 헤더·풀페이지 구간 스크롤·서가 하단 이동 버튼·초록 바닥 선은 없습니다. 서가는 화면 너비를 사용하고, 경계에 걸친 책은 IntersectionObserver로 감지해 가려 반쪽 표지가 남지 않게 합니다. 이동과 감쇠는 계속 Embla·Motion이 처리합니다.

공고·기관·문항·AI 응답은 로컬 체험용 예시입니다. 실제 AI API·로그인·서버 저장·지원서 전송은 연결하지 않았습니다. 공고·문항별 글과 대화는 책을 닫아도 유지되며, 새로고침하면 초기화됩니다. 공개 배포와 대회 제출은 아직 하지 않았습니다.

## 안내

- [랜딩 기획](docs/landing-brief.md), [제품 맥락](PRODUCT.md), [디자인 방향](DESIGN.md)
- [AI 작업 규칙](AGENTS.md), [심사 기준](docs/judging.md), 심사 역할 [A](.agents/judges/judge-a.md)·[B](.agents/judges/judge-b.md)·[C](.agents/judges/judge-c.md)
- [14개 출품작 AI 활용 조사](docs/ai-workflow-references.md), [해외 HR 랜딩 사례](docs/hr-landing-references.md)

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

개발 서버는 `http://127.0.0.1:4178`, 빌드 미리보기는 `http://127.0.0.1:4179`입니다. 실행 중인 같은 저장소의 서버를 재사용합니다. 미리보기는 `dist/`를 제공하므로 코드 변경 후 `pnpm build`가 필요합니다. Vite·TypeScript·React로 정적 파일을 만들고, 자산 경로는 상대 경로로 빌드합니다.

## 실제 디자인 시스템과 라이브러리

`@medisudal/ui`는 사용자가 지정한 기존 메디수달 디자인 시스템의 **변경하지 않은 컴파일 산출물**입니다. `vendor/medisudal-ui-0.1.0.tgz`를 파일 의존성으로 설치합니다. 원본 저장소에 의존하는 실행 경로나 소스 상대 import 없이 이 저장소만으로 설치·빌드할 수 있습니다. 원본 경로·아카이브와 파일 해시는 [출처 기록](docs/design-system-provenance.json)에 있습니다. 원본 프로젝트의 코드와 프로세스는 변경하지 않았습니다.

- 디자인 시스템 공개 exports에서 ChatPanel·ChatMessage·ChatComposer·ChatEditProposal·DocumentEditor·ActionButton·Select·Checkbox·Badge·아이콘을 사용합니다. 토큰·Pretendard·로고·임달이 자산도 패키지에서 가져옵니다. 별도의 유사 채팅 UI를 만들지 않습니다.
- [Embla Carousel 8.6.0](https://www.embla-carousel.com/docs/v8/get-started/module)과 [wheel-gestures 2.3.0](https://github.com/xiel/wheel-gestures)이 서가의 드래그·휠·관성·스냅을 처리합니다. 연속된 휠 입력과 관성의 시작·끝은 wheel-gestures가 판단하며, `src/book-wheel.ts`가 한 제스처당 Embla의 이전/다음 책 이동을 한 번만 호출합니다. 세로 마우스 휠과 가로 트랙패드를 모두 받습니다. 일반 드래그 플러그인의 이동량 제한만으로 한 권 이동을 보장할 수 없어 이 작은 연결 함수를 둡니다. 드래그가 끝나면서 책이 의도치 않게 열리지 않도록 Embla의 클릭 억제를 사용합니다.
- [Motion 14.14.0](https://motion.dev/docs/react-animation)이 책 표지의 입체 자세와 스프링, 책 열기·닫기 전환을 담당합니다. 범용 물리 적분이나 제스처 추적을 직접 구현하지 않습니다.
- 키보드 좌우·Home·End로 책을 고르고 Enter·Space로 엽니다. 책을 닫으면 해당 표지로 초점을 돌립니다. 움직임 줄이기에서는 공간 전환을 즉시 완료합니다.

데스크톱은 펼친 책의 문서와 채팅 두 페이지를 함께 보여줍니다. 좁은 화면은 같은 책의 공고·자소서·대화·지원 탭으로 전환합니다. 긴 내용은 책의 페이지 안에서만 스크롤하고 입력창과 주요 행동은 책 안에 유지합니다. 실제 디자인 시스템의 Seed Tabs 기본 display가 레이아웃을 덮어쓰는 경우를 막기 위해 앱의 `.book-chat.mds-chat-panel`에 flex 배치를 명시합니다. 원본 컴포넌트나 토큰을 수정하는 방식은 사용하지 않습니다.

책 작업 화면과 Plate 기반 문서 편집기는 별도 청크로 지연 로드합니다. 문서 편집기 청크의 크기 경고와 CSR 번들에서 사용하지 않는 의존 패키지 `use client` 지시문 경고는 빌드 로그에 남아 있습니다. 빌드 성공을 실기기 성능 검증으로 해석하지 않습니다.

## 코드와 검증

- `src/Shelf.tsx`: 책 서가와 직접 열기, 좌우 탐색.
- `src/BookWorkspace.tsx`: 책 안 문서·대화·지원 흐름. 제안은 ‘문서에 적용’을 눌러야 작성본에 반영됩니다.
- `src/state.ts`: 공고·문항별 작성본과 대화, 제안 적용·취소, 제출 확인 조건, 다운로드 내용.
- `src/main.tsx`·`src/styles.css`: 앱 연결과 책 레이아웃. 공유 UI의 디자인 값은 패키지 토큰을 소비합니다.
- `tests/state.test.mjs`: 사용자 작성본 보존, 명시적 제안 적용, 체험 기록 조건, 다운로드 내용 검사. 실제 제스처·배치는 브라우저로 별도 확인합니다.

빌드·검사·브라우저 검증은 `docs/reviews/`의 해당 회차 기록에 구분합니다. 에이전트 점수는 공식 심사 예측이 아닌 내부 개선용입니다. [외부 자료 고지](THIRD_PARTY_NOTICES.md)와 배포에 포함되는 `public/licenses/`를 참조하세요. 자체 코드·브랜드 자산에는 오픈소스 재사용 라이선스를 부여하지 않았습니다.

기관별 표지는 [로고 20개 스프라이트](public/brand/organizations-atlas.png)를 사용합니다. built-in image_gen으로 만든 하나의 투명 이미지에서 CSS로 각 셀을 선택합니다. [생성 기록·해시](docs/organization-assets.json), [프롬프트](docs/organization-logo-prompts.md)를 보존합니다. 임달이는 기존 디자인 시스템의 채팅 안내 자산으로 유지합니다.
