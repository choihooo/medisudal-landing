# R15 독립 변경 검토 C

최종 수정 빌드: JS `index-CZz5dfVQ.js` / CSS `index-Dz8uh8Fd.css`. 아래 마지막 절의 제한 재검토도 **통과**했다.

최초 빌드 판정: **검사한 범위 통과.** 새봄의료원 1개 경로에서 키보드 읽기·다음 행동 이동·비대상 조작 차단을 직접 확인했다. 전체 재평가와 점수 산정은 하지 않았다.

- 버전: `feat/job-card-kanban`, 기준 HEAD `158fa1e`의 작업 빌드. 실제 로드 JS `index-PlzH_O3b.js`, CSS `index-CXun66Ou.css` 일치.
- 환경: 2026-12-03, Aside CLI persistent REPL의 새 탭, `http://127.0.0.1:4179/`, 기존 preview PID `51012` 재사용. `prefers-reduced-motion: reduce` 확인.
- 화면: 요청 390×844, 실측 CSS viewport **390×843**, DPR 0.8. 브라우저 줌에 따른 높이 1px 차이는 구현 담당에게 알리고 해당 실측으로 검사를 진행했다. 추가 뷰포트 검사는 하지 않았다.

## 키보드 이동과 읽기 스크롤 — 통과

| 상태 | 직접 조작 | 관찰 결과 |
| --- | --- | --- |
| 초안 생성 후 | Tab, Shift+Tab | `문서에 적용` ↔ `대화와 초안 읽기`로 초점 이동. 읽기 영역에서 Tab으로 다시 적용 버튼에 도달했다. |
| 초안 읽기 | 읽기 영역 초점에서 PageUp, PageDown | `scrollTop` 307.5 → 0 → 307.5. `scrollHeight` 774, `clientHeight` 466. |
| 문서 적용 후 | Tab, Shift+Tab | `작성본 읽기` ↔ `작성 완료`로 초점 이동. |
| 작성본 읽기 | 읽기 영역 초점에서 PageUp, PageDown | `scrollTop` 152.5 → 0 → 152.5. `scrollHeight` 676, `clientHeight` 523. 스크롤 후 본문 동일. |

스크롤 수치는 키 입력 직후 진행 중인 값을 판정에 사용하지 않고 이동 종료 후 기록했다. 초점은 `document.activeElement`로 함께 확인했다.

## 비대상 조작과 본문 보호 — 통과

DOM에서 얻은 실제 표시 좌표의 중앙을 클릭했다. 강제 DOM 클릭은 사용하지 않았다.

- `버리기` (209.08, 607.70): 제안 내용과 적용 단계 유지, 읽기 영역 초점 유지.
- 경험 입력기 (171.01, 747.29): 값은 빈 문자열, 제안 내용과 읽기 영역 초점 유지.
- `Q2` (126.99, 170.29): Q1 선택 `true`, Q2 선택 `false`, 본문 동일.

`작성본 읽기` 영역에 초점이 있는 상태에서 `R15_READ_ONLY_TEST`를 타이핑했다. 작성본의 입력 전후 `innerText`가 정확히 같고 초점도 읽기 영역에 유지됐다.

## 마지막 CTA 도달 — 통과

키보드 Enter로 `문서에 적용`, 이후 `작성 완료`를 실행했다. 줄인 모션에서 새봄의료원 엔딩과 `수달이와 시작하기` 링크가 표시되고 링크로 초점이 이동했다. 링크 목적지는 `https://medisudal.vercel.app/jobs`이며 **클릭하지 않았다**.

## 근거와 미확인

- [초안 읽기 스크린샷](../../.impeccable/review/r15/c/01-generated-reading.png), [작성본 읽기 스크린샷](../../.impeccable/review/r15/c/02-document-reading.png), [초점·스크롤·상태 기록](../../.impeccable/review/r15/c/focus-scroll.json).
- 대표 차단 대상 3개만 검사했다. 문항 추가·서식 개별 버튼, 실기기·IME, 일반 모션·물리·다른 뷰포트·외부 목적지 동작은 미확인이다.
- A/B 결과를 읽지 않았고, 구현 소스·서버·커밋은 변경하지 않았다. 브라우저 파일 저장의 세션 루트 제한은 세션 내부 저장 후 위 근거 폴더로 복사하여 처리했다.

## 수정 빌드 제한 재검토 — 통과

2026-12-03 같은 C 전용 Aside REPL 탭에서 `http://localhost:4179/`로 재진입했다. 실제 로드 JS `index-CZz5dfVQ.js`, CSS `index-Dz8uh8Fd.css`를 확인했다. 실측 CSS viewport **390×843**, DPR 1, reduced motion은 `true`였다. 새봄의료원 1개 경로만 진행했다.

### 새 적용 버튼과 키보드 읽기

- 실제 `data-guide="apply"` 버튼은 읽기 영역 밖 `.guided-chat-actions`에 있고 크기는 316×44px였다. Tab/Shift+Tab으로 `문서에 적용` ↔ `대화와 초안 읽기`가 순환했다.
- 초안 읽기 영역에서 PageUp/PageDown 후 `scrollTop`은 208 → 0 → 207로 이동했다. `scrollHeight` 657, `clientHeight` 449.
- 문서 적용 후에도 `작성본 읽기` ↔ `작성 완료`로 Tab/Shift+Tab이 이동했다. PageUp/PageDown은 `scrollTop` 153 → 0 → 153, `scrollHeight` 675, `clientHeight` 522였다.

### 작성본 직접 클릭 후 타이핑

작성본 DOM은 `contenteditable="false"`, `isContentEditable=false`, `aria-readonly="true"`였다. 화면에 보이는 본문 좌표 (108, 386.59)를 직접 클릭한 뒤 `R15_DIRECT_READ_ONLY_TEST`를 타이핑했다. 클릭·타이핑 후 초점은 `작성본 읽기`에 유지됐고, 입력 전후 작성본 `innerText`는 정확히 같았다. 이후 키보드 스크롤 후에도 본문은 같았다.

### 마지막 CTA와 근거

Tab으로 `작성 완료`에 도달해 Enter로 진행했고, 새봄의료원 엔딩의 `수달이와 시작하기` 링크로 초점이 이동했다. 링크 목적지는 `https://medisudal.vercel.app/jobs`이며 클릭하지 않았다.

[직접 클릭·입력 후 화면](../../.impeccable/review/r15/c/03-retest-direct-readonly.png)과 [수정 빌드 초점·스크롤·본문 비교 기록](../../.impeccable/review/r15/c/retest-focus-scroll.json)을 저장했다. 이번 재검토는 새 적용 버튼, 키보드 읽기, 직접 클릭 후 본문 보호, 엔딩 초점만 확인했다. 다른 비대상 조작의 전수 재검사·전체 재채점·추가 뷰포트 검사는 하지 않았다. 구현 소스와 커밋은 변경하지 않았다.
