# 임달이 종이새 엔딩 이미지

2026-12-03. 사용자의 ‘기존 캐릭터 콘셉트를 보고 이미지를 생성’ 요청으로 built-in `image_gen`을 사용했다. 원본 마스코트와 v02 시트의 형태를 참고한 새 장면이며 기존 자산은 덮어쓰지 않았다.

- [PNG 마스터](../assets/generated/imdali-paper-bird-v01.png): 1254×1254, 투명 알파 유지.
- [웹용 WebP](../public/brand/imdali-paper-bird-v01.webp): 960×960, 70,654 bytes. `cwebp -q 86 -alpha_q 100 -m 6 -resize 960 0`으로 생성했다.
- 정체성 원본: 기존 `medisudal/packages/design-system/assets/mascot/CONCEPT.md`와 `labdali-reference-original.png`. 큰 머리·짧은 몸·오트밀 털·크림 주둥이·민트 V넥 스크럽·본인 왼쪽 가슴 플라스크 배지·낮은 도톰한 꼬리를 유지한다. 컨셉 시트 `imdali-concept-sheet-v02.png`는 보조 참고다.
- 새 장면: 종이새를 한 손에 올리고 다른 손으로 작게 인사한다. 합격이나 실제 접수 완료를 뜻하지 않는다. 배경과 문구는 이미지에 넣지 않고 페이지에서 제공한다.
- PNG SHA-256: `a4b656d8f341a4a3e0e5ac09a71ac686225806ca265c1f12819b9f3e47af2c85`.
- WebP SHA-256: `e8b9690a3e297fc5c38a44edd7885f8db10c3a632044557223d1a23f5f7c1190`.

## 생성 프롬프트

```text
Use case: illustration-story.
Asset type: transparent-background ending hero illustration for the existing Medisudal Korean medical-career landing page.
Input images: Image 1 is the original strict character identity reference; Image 2 is the expanded model sheet for secondary pose/style reference. Do NOT copy any text or sheet layout from either reference.
Create ONE polished full-body illustration of exactly the SAME otter mascot, Imdali, warmly welcoming the visitor while a small white-and-mint folded origami bird rests on one outstretched rounded paw. The other paw gives a modest welcoming wave. It is a quiet supportive colleague moment after helping prepare a job application, not celebrating guaranteed hiring. Three-quarter view slightly facing left, looking gently toward the viewer, stable standing pose, character centered and occupying about 78% of the square canvas. Full ears, paws, and low thick tail visible with clean generous transparent margins. Bird clearly readable beside the chest, about one quarter of head width, not blocking the face or flask badge.
Identity lock: broad rounded oatmeal-beige head about half of total body height, approximately two-head-tall proportions, cream lower muzzle, tiny dark-brown bean eyes, small rounded warm-brown nose, short whiskers and a few cheek freckles, tiny semicircular ears, two or three small rounded hair tufts. Warm gentle smile, no giant anime eyes. Short rounded arms and legs, mittenlike paws, thick low tapered otter tail, beige bare feet.
Clothing: muted light mint short-sleeved V-neck scrub top and matching short pants. Small bright-green badge with a clear WHITE LAB FLASK on the CHARACTER'S LEFT chest, viewer's right. Clinical laboratory technologist identity, not a physician or nurse.
Style: match the reference's soft 2D illustrated treatment, warm brown hand-drawn contour, delicate muted color, restrained shading and subtle paper-like texture within the painted subject. Fur approximately #E9BC94, cream muzzle #FDE9CD, outline #6B4B36, scrubs #95D9A8. Charming and carefully finished, no plastic 3D or photoreal fur. Tiny soft contact shadow only under the feet, with genuine alpha falloff.
Background: ACTUAL TRANSPARENT ALPHA. No environment, hospital, frame, card, circle, aura, aurora, solid white rectangle, or checkerboard baked into the artwork. The website supplies its own aurora background and HTML text. No letters, logos, watermark, old character names, stethoscope, white coat, nurse cap, medical cross, large front teeth, extra limbs, beaver tail, or mouse tail. Produce a high-resolution square PNG cutout suitable for 480px web display, preferably 2048px master.
```
