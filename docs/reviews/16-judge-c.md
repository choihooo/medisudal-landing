# R16 독립 변경 검토 C

최종 판정: **수정 빌드 제한 재검토 통과.** JS `index-CxnKtUHX.js` / CSS `index-G9bYU06l.css`에서 초안 PageDown 실패가 해소됐고 작성본 Tab 이동·입력 차단도 유지됐다. 아래 마지막 절에 재검토 근거를 추가했다.

최초 판정은 부분 통과(초안 PageDown 실패 1건)였다. 전체 재채점은 하지 않았다.

- 최초 실제 로드 빌드: JS `index-XQufQYyB.js`, CSS `index-G9bYU06l.css`.
- 환경: 2026-12-03, `http://localhost:4179/`, 기존 Aside C 전용 persistent REPL 탭. 실측 **390×843**, DPR 1, `prefers-reduced-motion: reduce` 확인. 기존 preview를 사용했고 서버를 실행·재시작하지 않았다.
- 범위: 새봄의료원 선택부터 마지막 CTA까지 한 대표 경로. 초안 PageDown 무응답만 같은 경로의 초안 단계에서 한 번 추가 재현했다. A/B 결과는 읽지 않았다.

## 최초 지적 — 초안 PageDown 무응답 (수정 확인 완료)

**실패 관찰:** 초안 생성 → Tab으로 `대화와 초안 읽기`에 초점 → PageUp → PageDown. PageUp은 `scrollTop` 208 → 0으로 이동했으나 PageDown 후에도 0이었다. `scrollHeight` 657, `clientHeight` 449여서 아래에 읽을 내용이 남아 있다.

같은 새봄 경로의 초안 단계로 다시 진입해 재현했다. 재현 때 `document.hasFocus()=true`, `visibilityState=visible`, `activeElement`는 `대화와 초안 읽기` 영역이었다. PageUp 208 → 0, PageDown 0 유지가 다시 기록됐다. 키 입력 직후가 아닌 다음 도구 호출에서도 0이었다. 예상은 읽기 영역의 아래 내용으로 이동하는 것이다. **원인은 확인하지 않았으며 구현 코드는 수정하지 않았다.**

## 배경과 키보드 이동 — 통과

- `.aurora-background`는 `aria-hidden=true`, `position: fixed`, `pointer-events: none`이고 390×843을 덮었다. 자식 `.aurora-light`도 `pointer-events: none`이었다. 칸반·작성 화면·엔딩에서 실행 중인 배경 애니메이션은 0이었다.
- 초안 생성 후 Tab/Shift+Tab은 `문서에 적용` ↔ `대화와 초안 읽기`로 이동했다.
- 적용 후 Tab/Shift+Tab은 `작성 완료` ↔ `작성본 읽기`로 이동했다. 작성본에서는 PageUp/PageDown이 `scrollTop` 153 → 0 → 153으로 작동했다. `scrollHeight` 675, `clientHeight` 522.

## 작성본 직접 클릭·타이핑 — 통과

작성본은 `contenteditable=false`, `isContentEditable=false`, `aria-readonly=true`였다. 본문 좌표 (108, 386.59)를 직접 클릭하고 `R16_DIRECT_READ_ONLY_TEST`를 타이핑했다. 클릭과 입력 후 초점은 `작성본 읽기`에 유지됐고 입력 전후 `innerText`가 정확히 같았다. 이후 스크롤 후에도 본문은 같았다.

## 줄인 모션 엔딩·기관 표시·CTA — 통과

`작성 완료`에서 Enter로 진행한 첫 관찰부터 새 임달이·종이새 이미지와 `새봄의료원 지원 준비를 함께했어요.` 문구가 보였다. `/brand/imdali-paper-bird-v01.webp`는 로드 완료, `naturalWidth=960`, opacity 1, transform none이었다. 실행 중인 문서 애니메이션은 0이었고 다음 관찰에서도 이미지 위치·크기·표시 상태가 같았다.

`수달이와 시작하기` 링크에 초점이 이동했다. 목적지는 `https://medisudal.vercel.app/jobs`이며 **클릭하지 않았다**.

## 근거와 미확인

- [직접 클릭·입력 후 작성본](evidence/r16/c/01-direct-readonly.png), [줄인 모션 엔딩](evidence/r16/c/02-reduced-ending.png), [빌드·초점·스크롤·본문·엔딩 기록](evidence/r16/c/focus-scroll.json).
- 일반 모션, 다른 폭, 실기기·IME, 비대상 조작의 전수 재검사, 외부 목적지 동작은 미확인이다. 기존 다른 검토의 점수·통과 결과를 이 빌드에 이월하지 않았다.

## 수정 빌드 제한 재검토 — 통과

2026-12-03 같은 Aside C 탭에서 새 빌드를 다시 로드했다. JS `index-CxnKtUHX.js`, CSS `index-G9bYU06l.css`, 실측 390×843, DPR 1, reduced motion `true`를 확인했다. 새봄의료원 경로에서 아래 두 항목만 재검사했다.

### 초안 PageUp → PageDown

`대화와 초안 읽기`에 Tab으로 초점을 두고 탭 활성 상태(`hasFocus=true`, `visibility=visible`)를 확인했다. PageUp은 `scrollTop` 208 → 0, 이어지는 PageDown은 **0 → 208**로 즉시 이동했다. `scrollHeight` 657, `clientHeight` 449였고 초점은 읽기 영역에 유지됐다. 최초 재현된 PageDown 무응답은 이번 빌드에서 해소됐다.

### 작성본 Tab 이동·입력 차단

문서 적용 후 Tab으로 `작성본 읽기` → `작성 완료`, Shift+Tab으로 다시 읽기 영역에 이동했다. 작성본의 `contenteditable=false`, `isContentEditable=false`, `aria-readonly=true`도 유지됐다. 보이는 본문 좌표 (108, 233.59)를 직접 클릭하고 `R16_FIXED_READ_ONLY_TEST`를 입력한 전후의 `innerText`는 정확히 같았다. 클릭·입력 후 초점은 읽기 영역에 유지됐다.

[수정 빌드 재검토 기록](evidence/r16/c/fixed-keyboard.json)에 버전·스크롤·초점·본문 비교를 저장했다. 통과 후 엔딩이나 다른 뷰포트로 검사를 확대하지 않았다. 외부 CTA는 클릭하지 않았으며 구현 코드·서버·커밋은 변경하지 않았다.
