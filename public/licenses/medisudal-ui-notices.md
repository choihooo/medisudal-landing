# Third-party notices

## Pretendard Variable

The unmodified font and supplied SIL Open Font License 1.1 notice are included at `dist/assets/fonts/PretendardVariable.woff2` and `dist/assets/fonts/OFL.txt`. Source: https://github.com/orioncactus/pretendard .

## SEED Design

The prior Medisudal repository's typography, dimension and radius definitions derive from SEED Rootage. This package now carries those existing local files unchanged, along with Medisudal's palette, semantic mappings and text styles. Local CSS names/format and Medisudal extensions differ from upstream; this is not an official or complete SEED distribution. Original local comments are retained. Generated plain typography utilities change only the Tailwind @utility wrapper into a CSS class.

Upstream: https://github.com/daangn/seed-design/tree/dev/packages/rootage . Apache License 2.0 and upstream attribution notices are distributed at `dist/licenses/SEED-LICENSE.txt` and `dist/licenses/SEED-NOTICE.txt`. Font licensing remains separate. No SEED logos or mascot assets are included.

Select and MultiSelect behavior uses `@seed-design/react-select` 1.0.3 as a runtime dependency. Its Apache License 2.0 and notice are provided with that dependency. The controls use Medisudal's local CSS rather than SEED's styled React and CSS packages.

The chat tab, text area, action button and quick action chip use `@seed-design/react` 3.5.0 as a runtime dependency. The chat layout and visual styles are Medisudal's own; the dependency retains its Apache License 2.0 and upstream notice.

## Plate

`DocumentEditor` uses `platejs`, `@platejs/basic-nodes`, and `@platejs/floating` 53.0.0 for rich text editing, selection transforms, and the selection toolbar. These runtime dependencies are MIT licensed and include their upstream license notices. Source: https://github.com/udecode/plate .


The package author's independent code has no open-source license grant at this stage (`UNLICENSED`); this does not replace the licenses of included third-party material.

## Lucide React

The named UI icons re-exported from `src/icons/index.ts` come from `lucide-react` 1.75.0. Its ISC License is included at `dist/licenses/LUCIDE-LICENSE.txt`. Source: https://github.com/lucide-icons/lucide .

## Vercel Labs UI SDK

Tabs and Dialog behavior uses `@ui-sdk/react` and `@ui-sdk/core` 0.1.0-beta.17 as runtime dependencies. Copyright and Apache License 2.0 terms are included at `dist/licenses/UI-SDK-Apache-2.0.txt`. Source: https://github.com/vercel-labs/ui-sdk .

## Sonner

`SnackbarToaster` uses `sonner` 2.0.8 for toast behavior. The dependency is MIT licensed and carries its own `LICENSE.md`. Source: https://github.com/emilkowalski/sonner .
