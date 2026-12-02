# 외부 자료와 자산

이전 책·순환 탐색 버전의 라이선스도 함께 보존한다. 현재 실행 경로와 라이브러리 사용 범위는 [README](README.md)를 따른다.

- Pretendard Variable: 길형진(Kil Hyung-jin), SIL Open Font License 1.1. 원본을 변경하지 않고 자체 호스팅한다. [라이선스 전문](public/fonts/OFL.txt).
- 로고, 임달이 채용·글쓰기 이미지, 파비콘, 기본 팔레트: 사용자가 보유한 기존 메디수달의 채택 자산. [사본 경로와 SHA-256](docs/asset-provenance.json). 다른 출품작의 이미지나 소스는 사용하지 않았다.
- 빌드 도구: Vite(MIT), TypeScript(Apache-2.0). 개발 검사 도구의 버전은 package.json과 pnpm-lock.yaml에 고정한다. 각 패키지의 라이선스는 설치 패키지에 포함된다.
- Embla Carousel 8.6.0: MIT. 공고 카드의 가로 드래그·관성·정렬·순환 연결에 사용한다. npm 배포본에 전문이 없어 동일 버전 태그의 원본을 포함했다. [라이선스 전문](public/licenses/embla-carousel.txt), [공식 문서](https://www.embla-carousel.com/docs/v8/get-started/module), [동일 버전 원본](https://github.com/davidjerleke/embla-carousel/blob/v8.6.0/LICENSE).
- Motion 14.14.0: MIT. 카드의 측면 회전은 스프링으로, 비행 경로·SVG 접힘·종이새 비행은 키프레임으로 보간한다. [공식 문서](https://motion.dev), [소스와 라이선스](https://github.com/motiondivision/motion).
- Driver.js 1.14.0: MIT. 다음 행동의 스포트라이트·힌트·입력 차단에 사용한다. [공식 문서](https://driverjs.com), [배포본 라이선스 전문](public/licenses/driver-js.txt).
- 런타임에 포함된 [Motion](public/licenses/motion.txt), [Framer Motion](public/licenses/framer-motion.txt), [motion-dom](public/licenses/motion-dom.txt), [motion-utils](public/licenses/motion-utils.txt), [tslib](public/licenses/tslib.txt)의 라이선스 전문을 빌드에 함께 포함한다.
- 이 페이지의 코드 작성과 검토에 AI를 사용한다. 공고 기관·경험·문장은 체험을 위한 가상 예시이며 채용이나 실제 경력을 주장하지 않는다.

자체 코드와 브랜드 자산에는 별도의 오픈소스 라이선스를 부여하지 않았다. 서드파티의 라이선스와 자체 자산의 권리를 혼동하지 않는다.

## 책·채팅 UI 전환에서 추가한 의존성

- `@medisudal/ui` 0.1.0: 사용자가 지정한 기존 메디수달 디자인 시스템의 컴파일 패키지를 변경 없이 사용한다. 원본 저장소를 변경하거나 별도의 서비스 코드를 가져오지 않았다. [아카이브·파일 해시](docs/design-system-provenance.json), [패키지의 원본 고지](public/licenses/medisudal-ui-notices.md). 자체 UI·브랜드는 `UNLICENSED`이며 외부 라이브러리의 라이선스를 대체하지 않는다.
- React·React DOM 19.3.1: MIT. 실제 디자인 시스템의 React 컴포넌트를 렌더링한다.
- Embla Carousel Wheel Gestures 8.1.0·wheel-gestures: MIT. 가로 휠·트랙패드 입력을 캐러셀에 연결한다. [Wheel Gestures 플러그인 전문](public/licenses/embla-carousel-wheel-gestures.txt), [업스트림 원본](https://github.com/xiel/embla-carousel-wheel-gestures/blob/master/LICENSE).
- 디자인 시스템의 편집기는 Plate·Slate(MIT), 채팅·선택 동작은 SEED Design(Apache-2.0), 아이콘은 Lucide(ISC)를 사용한다. 패키지에 포함된 SEED·Lucide·UI SDK의 전문과 고지를 `public/licenses/`에 그대로 포함한다.
- [설치된 프로덕션 의존성의 라이선스·고지 모음](public/licenses/dependency-notices.txt)은 설치 패키지에 포함된 전문을 결합한 것이다. 트리 셰이킹으로 브라우저에 포함되지 않는 전이 의존성도 포함한다. npm 배포본에 전문이 빠진 Embla 계열은 기존 Embla 전문, `@udecode/react-hotkeys`는 Plate 전문, react-compiler-runtime은 React 전문, SEED date/time/wheel-picker는 SEED 전문을 함께 참조한다.
- 설치 패키지에 전문이 없는 [Slate](public/licenses/slate.txt), [jotai-x](public/licenses/jotai-x.txt), [zustand-x](public/licenses/zustand-x.txt)의 전문은 각각 업스트림 [Slate](https://github.com/ianstormtaylor/slate/blob/main/License.md), [jotai-x](https://github.com/udecode/jotai-x/blob/main/LICENSE), [zustand-x](https://github.com/udecode/zustand-x/blob/main/LICENSE)에서 가져왔다.

## 20개 예시 기관과 한 권씩 넘기기

- 최종 휠 연결은 플러그인의 자유 이동 대신 기존 전이 의존성 `wheel-gestures` 2.3.0(MIT)을 직접 선언해 사용한다. 라이브러리가 제스처 시작·종료·관성을 판별하고 앱은 한 제스처당 Embla 이동을 한 번 호출한다. 기존 플러그인은 최종 의존성에서 제거했다. 라이선스 전문은 dependency-notices에 포함돼 있다.
- 표지·책 상단의 20개 기관 마크는 built-in image_gen으로 생성한 단일 투명 스프라이트다. [생성 프롬프트](docs/organization-logo-prompts.md), [원본·해시](docs/organization-assets.json). 실제 병원·기업의 로고를 복제한 것이 아니며 모든 공고는 예시다. 임달이와 메디수달 브랜드는 기존 디자인 시스템 자산을 계속 사용한다.

## 임달이 종이새 엔딩

사용자가 보유한 임달이 원본과 확장 컨셉 시트를 참고하여 built-in `image_gen`으로 새 엔딩 장면을 생성했다. 기존 이미지·디자인 시스템 원본은 수정하지 않았다. [PNG·WebP·생성 프롬프트·해시](docs/imdali-ending-prompt.md)를 보존한다. 생성물이라는 사실이 원본 브랜드의 재사용 권한이나 별도 오픈소스 라이선스를 부여하지 않는다.
