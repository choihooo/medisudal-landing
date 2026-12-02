# 기관 로고 생성 기록

2026-12-02, built-in `image_gen` 사용. CLI/API fallback은 사용하지 않았다. 최종 자산은 [organizations-atlas.png](../public/brand/organizations-atlas.png), 해시와 파일 정보는 [출처 기록](organization-assets.json)에 있다.

20개 기관의 독립 이미지 파일 대신 **5열×4행의 단일 투명 스프라이트 자산**으로 생성했다. 원본 픽셀은 수정하지 않고 CSS background-position으로 각 셀을 표시한다. 실제 기업·병원의 로고가 아닌 가상 체험용 마크다. 아래 행의 순서대로 공고 번호 01–20에 연결한다.

| 행 | 왼쪽부터 오른쪽까지의 마크 |
| --- | --- |
| 1 | 의료 구름, 연결된 돌봄 고리, 새싹 원형 마크, 바다 파도와 하트, 강과 검사 물방울 |
| 2 | 떠오르는 해, 씨앗을 감싼 잎, 병원과 잎, 등대와 파도, DNA 꽃 |
| 3 | DNA 나선, 분자 노드, 현미경, 진단 렌즈 고리, 센서 타일 |
| 4 | 새싹 방패, 진단 스트립, 의료 데이터 클라우드, 캡슐과 씨앗, 맥박 하트 |

## 최초 생성 프롬프트

Use case: logo-brand. Create ONE production sprite-atlas image for a Korean healthcare job book UI. The single image must be a perfectly regular 5-column by 4-row grid of exactly 20 ORIGINAL distinct institutional brand symbols, on a truly transparent background. Landscape ratio 5:4, ideally 1280x1024; 20 identical square cells with centers at x=10%,30%,50%,70%,90% and y=12.5%,37.5%,62.5%,87.5%. Each symbol occupies ONLY the centered 55% of its own cell, generous clear transparent gutters, identical optical size. No words, no letters, no numbers, no grid lines, no watermark, no captions, no enclosing tile backgrounds, no shadow. This is a single CSS background-position sprite asset: strict row-major alignment is crucial. Style: sophisticated but friendly medical brand marks, flat vector-like solid shapes, rounded corners, clean negative space, recognisable at 48px, two colors per mark chosen from rich forest green #058556, deep mint #05745a, sea teal #187b86, soft green #90d8b9, subdued blue #4f83a6, warm ochre #bd934c. Avoid red crosses and real brand resemblance. Row 1 left to right: (1) cloud with a subtle caring medical plus negative space, (2) two interlocking circular care loops, (3) spring sprout enclosed in a round medical seal, (4) flowing sea wave with a caring heart, (5) abstract river bridge combined with two lab droplets. Row 2: (6) soft sunrise rays around a round center, (7) forest leaf protecting a seed, (8) friendly outlined modern hospital pavilion with a leaf, (9) rounded lighthouse and wave, (10) six-petal botanical DNA rosette. Row 3: (11) elegant looped DNA helix, (12) hexagonal molecule with connected circular nodes, (13) symmetrical cellular lens / microscope motif, (14) two gently intersecting diagnostic scan rings, (15) four rounded tiles forming a precise health-tech sensor. Row 4: (16) round shield enclosing a sprout, (17) open fan of three petal-shaped diagnostic strips, (18) flowing letter-free cloud-data nodes, (19) stylized capsule orbiting a small seed, (20) pulse ribbon integrated into a rounded heart. Each mark must be visually distinct; no text. Keep the full background including cell gutters transparent.

## 최종 편집 프롬프트

Use case: precise-object-edit. Clean this ONE 5-column by 4-row healthcare-logo sprite atlas for production use. KEEP all 20 distinct symbol identities, their row-major order, flat rounded style, and a transparent background. REMOVE ALL scattered colored pixel debris, ghost outlines, grain, speckles, glow, shadows, stray partial shapes and scribbles outside the crisp solid logo silhouettes. Use completely flat solid colors, exceptionally clean vector-like edges. Re-align centers precisely in a 5:4 canvas: x=10%,30%,50%,70%,90%; y=12.5%,37.5%,62.5%,87.5%. Each symbol contained in middle 58% of its cell, equal optical size, generous fully transparent margins. Absolutely no text, no letters, no numbers, no tile backgrounds, no grid. The background and gutters must be uniform fully transparent, not green or cyan noise. Use only forest green #058556, teal #187b86, soft mint #90d8b9, muted blue #4f83a6 and warm ochre #bd934c, no saturated lime, electric blue or red.
