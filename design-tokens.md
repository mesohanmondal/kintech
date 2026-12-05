# KinTech Design Tokens

Source: Figma file `gB6b5QJUZakJgJQSyT3rIy`, production instances on the nine 1440px frames under the `Digital Agency` page. The production green theme overrides the stale grayscale component masters on the `Design System` page.

## Colors

| Token | Value | Figma use |
| --- | --- | --- |
| `background` | `#0A1F1C` | Page background and dark controls |
| `surface` | `#10302B` | Cards and form surfaces |
| `border` | `#1C4A42` | Borders, inputs and dividers |
| `foreground` | `#F2F6F4` | Primary text and light sections |
| `muted` | `#9DB5AF` | Paragraphs, labels and icons |
| `accent` | `#C6FF3D` | CTAs, markers, stars and highlights |
| `accent-hover` | `#B2EB2A` | Interaction state where Figma has no explicit hover color |

## Typography

| Token | Font | Weight | Size / line-height | Tracking |
| --- | --- | --- | --- | --- |
| `display` | Comfortaa | 700 | `64px / 76px` | `-0.8px` |
| `h2` | Comfortaa | 700 | `48px / 58px` | `-0.4px` |
| `h4` | Comfortaa | 600 | `32px / 38px` | `-0.2px` |
| `h5` | Comfortaa | 600 | `24px / 30px` | `-0.15px` |
| `h6` | Comfortaa | 600 | `20px / 24px` | `0` |
| `body-lg` | Poppins | 400 | `18px / 28px` | `0` |
| `body` | Poppins | 400/500 | `16px / 24px` | `0` |
| `body-sm` | Poppins | 400/500 | `14px / 20px` | `0` |
| `caption` | Poppins | 500 | `12px / 16px` | `0` |
| `process` | Plus Jakarta Sans | 600/700 | Section-specific | `0` |
| `testimonial` | Nunito Sans | 400/500 | Section-specific | `0` |

## Layout

- Desktop canvas: `1440px`.
- Primary content rail: `1280px`, centered with `80px` margins.
- Inner hero rail: `1070px`.
- Primary project grid: two `620px` cards with a `40px` gap.
- Major section gap: `60px`.
- Common internal gaps: `6, 8, 10, 12, 16, 24, 28, 30, 32, 40, 48, 60, 80px`.
- Button padding: `16px 32px`; default height `56px`.
- Card/input padding: `24px`; form panel padding: `30px`.

## Shape And Effects

- Primary radius: `24px`.
- Pill radius: `9999px`.
- Structural borders: `1px`, `1.5px`, and `2px`, using `#1C4A42`.
- Separators: `1.5px`, dash `12 12`, using `#1C4A42`.
- Card background blur: `24px`; project overlay blur: `12px`.
- Card hover duration in the Figma masters: `1.022s`.
- Project-card hover duration: `300ms`.

The exact multi-layer card shadows are stored in `tailwind.config.ts` as `card-hover` and `card-feature-hover`.
