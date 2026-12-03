---
version: alpha
name: "Portfolyo"
description: "Bütün ana sayfa tek ve büyük bir teknik çizim paftası."
colors:
  primary: "#f5c26b"
  on-primary: "#222428"
  surface: "#fbfdff"
  on-surface: "#222428"
  error: "#bf544b"
typography:
  body-md: { fontFamily: "Barlow", fontSize: 15px, lineHeight: 24px }
rounded:
  control: 6px
  container: 8px
spacing:
  unit: 4px
---

# Portfolyo

**Portfolyo**: Bütün ana sayfa tek ve büyük bir teknik çizim paftası.

- **For:** not asked yet
- **Screens:** not asked yet
- **Runs on:** web
- **Feel:** not asked yet
- **Brand color:** Your brand color (#F5C26B) is on the buttons exactly, with dark text on it, because white text would be too faint.
- **Decided:** 1 answer you gave, 3 picked for you; everything else uses sourced defaults
- **Next:** zoom into Colors, Typography, Layout, or stop here: each level works
- **Licence risks:** none found

> Generated from `opendesigner/state.json` and `opendesigner/decisions.md`. Made with OpenDesigner 0.3.1. `opendesigner/tokens/` is the source of truth. Change the system with `engine.py set ...` and `engine.py build`, not by editing this file (notes inside `<!-- od:keep -->` blocks survive). Each section opens with one plain sentence; open **More** for the designer and engineer detail.

## Overview

> Zoom: sketch (0 of 3), 3 decisions in this area. To zoom in, answer Q-dir-01, Q-dir-02.
<!-- od:zoom area=overview level=0 -->

**Portfolyo feels balanced. Screens are comfortable, in a flat style.**
Designers: visual style: flat, tonal, glass · Code: `preset in state.json`

<details><summary>More</summary>

**Your answers here** (each one either sets tokens or is a rule for this section):
- Where is the project now: an idea, being built, close to launch, or live with real users? **Being built** (assumed; owner input; Q-scope-07)

**Intent.** Bütün ana sayfa tek ve büyük bir teknik çizim paftası.

- Audience: not recorded yet (Q-aud-01)
- The memorable thing: not recorded yet (Q-brand-02)
- Surfaces: not recorded yet (Q-scope-06)
- Platforms: web; inputs: pointer, touch
- Direction: preset flat2 (the default until Q-dir-01 is answered)

**Principles (ranked).**
1. The site is a drawing sheet: thin lines, ruled tables, title block; nothing a drafter would not draw.
2. Emphasis comes from size and rules, never ornament: no pills, gradients, glow cards or decorative icons.
3. Two typefaces only: Barlow Condensed for technical lettering, Barlow for reading text.
4. Amber marks what is interactive, highlighted or still TODO; everything else is line-white or soft blue on navy.
5. An admissions reader gets the point in 30 seconds: a no-animation quick view always exists.

**Dial positions.** Three posture dials set the overall stance. Five character dials fine-tune it.

- **Expression 40/100** (productive to expressive: leaning productive): type ratio 1.25, hero moments: significant-moments, expressive motion: significant-moments, brand color role: accent+signature-surface, containment: mixed.
- **Brand presence 20/100** (native to brand-led: native): typeface suggestion: system-font-per-platform, brand color placement: accent-only+content-layer, native component share about 92%, voice guidance: none.
- **Density 60/100** (spacious to compact: leaning compact): body 15px on the web, default control 40px, density mode comfortable, icons 20px; hit areas never shrink.
- **Energy 40/100** (calm to energetic: leaning calm): standard easing [0.2, 0, 0, 1], duration multiplier 0.96, spring damping 0.96, heading weight 650, navigation: neutral.
- **Roundness 42/100** (sharp to soft: leaning sharp): control radius 6px, icon corners default, caps round.
- **Depth 10/100** (flat to deep: flat): depth model: borders.
- **Colorfulness 57/100** (monochrome to vivid: leaning vivid): scheme tonalSpot, accent chroma 37.9 (HCT), 1 accent(s), surfaces: tinted-containers.
- **Warmth 13/100** (cool/formal to warm/friendly: cool/formal): neutral tint chroma 0.036 at hue 264, borders: strong-rules, title-case, contractions none.

**Zoom by area** (sketch, broad, defined, detailed). You can stop at any level; each one works.

| Area | Zoom | Next questions |
|---|---|---|
| Colors | sketch | Q-color-02 |
| Typography | sketch | Q-type-01 |
| Layout | sketch | Q-space-01, Q-space-02, Q-space-03 |
| Elevation & Depth | sketch | Q-depth-01 |
| Shapes | sketch | Q-shape-01 |
| Components | sketch | Q-comp-01, Q-comp-02, Q-state-01 |
| Motion | sketch | Q-motion-01 |
| Modes and Themes | sketch | Q-theme-01, Q-theme-03 |
| Iconography and Imagery | sketch | Q-icon-01, Q-icon-02, Q-icon-06 |
| Content and Voice | sketch | Q-voice-01, Q-voice-02, Q-voice-03 |
| Accessibility | sketch | Q-aud-02, Q-aud-03, Q-aud-04 |
| Platforms and Devices | sketch | Q-plat-05, Q-plat-10, Q-plat-08 |

The tokens in `opendesigner/tokens/` (DTCG 2025.10 with `opendesigner.resolver.json`) are the source of truth. This file is a generated view.

Decisions: D-0006 (answers.Q-scope-07), D-0009 (dials.density), D-0038 (dials.brandPresence).

</details>

**Taste card.** How it looks and feels, in five lines for you, your team and any AI that builds with it. Nothing on it is invented: each line says where it comes from.
Designers: style brief, mood in words · Code: `taste.brief, taste.never`

| Line | What it says | From |
|---|---|---|
| In your words | Not given yet. Describe the look as a picture, not adjectives (for example, "a quiet library at night"). | not asked yet |
| Color | One accent color: your brand color `#f5c26b` (exactly) marks buttons, links and focus. Everything else stays neutral. Keep the accent to small areas, about 15% of a screen at most (a rule of thumb, DC-L15-03). | brand color; colorfulness 57/100 |
| Shape | Buttons and fields have 6px corners; cards have 8px corners. Surfaces are separated by thin borders, with no shadows. | roundness 42/100, depth 10/100 |
| Motion | Leaning calm. Most movements take 240ms. They turn into fades when a person asks for less motion. | energy 40/100 |
| Never | Nothing yet. Say what it should never look like, or rate real screens in the taste poll. | not asked yet |

## Colors

> Zoom: sketch (0 of 3), 4 decisions in this area. To zoom in, answer Q-color-02.
<!-- od:zoom area=color level=0 -->

**One accent color: your brand color `#f5c26b` (exactly) marks buttons, links and focus.** Everything else stays neutral.
Designers: primary or brand accent · Code: `color.bg.accent`

<details><summary>More</summary>

**Intent.** Brand color `#f5c26b` drives the accent ramp's hue; the Colorfulness dial (57) sets its chroma (scheme tonalSpot, peak HCT chroma 37.92). The brand's role is **accent+signature-surface** and it sits closest to accent step 9. Your brand color #F5C26B is on the buttons exactly (dark text on it, because white text would be too faint).

**How ramps are built.** Each hue gets twelve steps in OKLCH, placed by contrast. Step 8 reaches at least 3:1 (edges and focus). Steps 10 and 11 reach the text minimum on backgrounds 1-4. Step 12 reaches at least 7:1. Steps 2-6 are spaced evenly in lightness between step 1 and step 7. Light and dark ramps are solved separately. Dark solids are lighter and carry dark text (dark mode is a separate mapping, never an inversion). Text minimum: 4.5:1 (WCAG 2.2 AA).

| Ramp | Light steps 1-12 | Solid carries |
|---|---|---|
| `accent` | `#fefcfa` `#f7f4ee` `#f2ebdf` `#ede1cf` `#e9d8bf` `#e4cfaf` `#dfc69f` `#a0814e` `#f5c26b` `#ddb46f` `#805e20` `#413116` | dark |
| `danger` | `#fffcfc` `#fcf2f1` `#fce7e4` `#fddcd7` `#fdd0ca` `#fdc5bd` `#fcb9b1` `#c17067` `#bf544b` `#ae4a42` `#923c35` `#512824` | light |
| `info` | `#fbfdff` `#edf5fb` `#ddeefb` `#cbe7fb` `#b9dffb` `#a7d8fb` `#95d0fb` `#3a8dc1` `#007cb7` `#0070a6` `#005c8a` `#083752` | light |
| `neutral` | `#fbfdff` `#edf5fe` `#e3ecf9` `#d8e4f4` `#cddcee` `#c3d3e9` `#b8cbe4` `#7488a1` `#617793` `#516681` `#465970` `#222428` | light |
| `success` | `#fafefb` `#eef6f0` `#e0efe2` `#d1e9d5` `#c1e3c7` `#b2dcb9` `#a2d6ac` `#519461` `#1d8742` `#157a3a` `#0a652e` `#173b20` | light |
| `warning` | `#fffcf9` `#f8f4ed` `#f4eadc` `#f0e1ca` `#ecd8b8` `#e8cfa5` `#e4c593` `#a6803c` `#e9b451` `#d7a549` `#845d00` `#44300b` | dark |

**Step-distance guarantee** (neutral, light; WCAG contrast of a foreground step on background steps 1-5):

| Foreground | on 1 | on 2 | on 3 | on 4 | on 5 |
|---|---|---|---|---|---|
| neutral 8 | 3.56 | 3.30 | 3.05 | 2.82 | 2.61 |
| neutral 9 | 4.51 | 4.18 | 3.86 | 3.57 | 3.30 |
| neutral 10 | 5.77 | 5.35 | 4.94 | 4.58 | 4.22 |
| neutral 11 | 7.05 | 6.53 | 6.03 | 5.58 | 5.15 |
| neutral 12 | 15.24 | 14.13 | 13.05 | 12.08 | 11.15 |

**States.** Hover is at least 1.15:1 from its fill and pressed at least 1.3:1, as shade steps (DC-L01-17). Where a color is unknown at design time, use the state opacities in `opacity.state.*`.

| Fill | Base | Hover | Pressed |
|---|---|---|---|
| `color.bg.action.primary` | `#f5c26b` | `#ddb46f` (1.18:1) | `#d2a964` (1.33:1) |
| `color.bg.accent.bold` | `#f5c26b` | `#ddb46f` (1.18:1) | `#d2a964` (1.33:1) |

**Semantic roles** (use these, never the ramps):

| Token | Light | Dark | Use |
|---|---|---|---|
| `color.bg.accent.bold` | `#f5c26b` | `#f5c26b` | Solid accent fill. |
| `color.bg.accent.bold-hover` | `#ddb46f` | `#ffd590` | Hover: one step, at least 1.15:1 from the solid (DC-L01-17). |
| `color.bg.accent.bold-pressed` | `#d2a964` | `#ffe5bb` | Pressed: at least 1.3:1 from the solid. |
| `color.bg.accent.subtle` | `#f2ebdf` | `#2e261a` | Selected rows, accent badges. |
| `color.bg.accent.subtle-hover` | `#ede1cf` | `#392e1b` | Hover on accent subtle fills. |
| `color.bg.accent.subtle-pressed` | `#e9d8bf` | `#44351c` | Pressed accent subtle fills. |
| `color.bg.action.primary` | `#f5c26b` | `#f5c26b` | Primary action. One per view (DC-L15-03, L15 P08). |
| `color.bg.action.primary-hover` | `#ddb46f` | `#ffd590` | Hover: one step, at least 1.15:1 from the solid (DC-L01-17). |
| `color.bg.action.primary-pressed` | `#d2a964` | `#ffe5bb` | Pressed: at least 1.3:1 from the solid. |
| `color.bg.brand` | `#f5c26b` | `#f5c26b` | Brand fill for signature surfaces; carries text.on-brand (brandAnchor rule, DC-L01-09). |
| `color.bg.danger.bold` | `#bf544b` | `#c36b62` | Danger solid fill. |
| `color.bg.danger.bold-hover` | `#ae4a42` | `#d1786e` | Hover: one step, at least 1.15:1 from the solid (DC-L01-17). |
| `color.bg.danger.bold-pressed` | `#a5423a` | `#dc8278` | Pressed: at least 1.3:1 from the solid. |
| `color.bg.danger.subtle` | `#fce7e4` | `#342321` | Danger banner and badge background. |
| `color.bg.disabled` | `#e3ecf9` | `#252e3a` | Disabled control fill. |
| `color.bg.field` | `#ffffff` | `#1e262f` | Text field fill: outlined fields sit on the raised surface (Q-form-01). |
| `color.bg.info.bold` | `#007cb7` | `#2c8bc4` | Info solid fill. |
| `color.bg.info.bold-hover` | `#0070a6` | `#3c98d2` | Hover: one step, at least 1.15:1 from the solid (DC-L01-17). |
| `color.bg.info.bold-pressed` | `#006799` | `#47a2dc` | Pressed: at least 1.3:1 from the solid. |
| `color.bg.info.subtle` | `#ddeefb` | `#1a2933` | Info banner and badge background. |
| `color.bg.inverse` | `#222428` | `#e5e9ee` | Tooltips and toasts: the inverted surface. |
| `color.bg.neutral.subtle` | `#e3ecf9` | `#2c3746` | Secondary buttons, chips, hovered rows. |
| `color.bg.neutral.subtle-hover` | `#d8e4f4` | `#324051` | Hover: +1 step (DC-L01-17). |
| `color.bg.neutral.subtle-pressed` | `#cddcee` | `#39495e` | Pressed or selected: +2 steps (DC-L01-17). |
| `color.bg.success.bold` | `#1d8742` | `#49935b` | Success solid fill. |
| `color.bg.success.bold-hover` | `#157a3a` | `#56a068` | Hover: one step, at least 1.15:1 from the solid (DC-L01-17). |
| `color.bg.success.bold-pressed` | `#027132` | `#60aa71` | Pressed: at least 1.3:1 from the solid. |
| `color.bg.success.subtle` | `#e0efe2` | `#1d2a20` | Success banner and badge background. |
| `color.bg.warning.bold` | `#e9b451` | `#e2b66b` | Warning solid fill. |
| `color.bg.warning.bold-hover` | `#d7a549` | `#f2c67b` | Hover: one step, at least 1.15:1 from the solid (DC-L01-17). |
| `color.bg.warning.bold-pressed` | `#cc9a3d` | `#ffd388` | Pressed: at least 1.3:1 from the solid. |
| `color.bg.warning.subtle` | `#f4eadc` | `#2e261a` | Warning banner and badge background. |
| `color.border.accent` | `#a0814e` | `#9f7c3e` | Selected card or accent outline. |
| `color.border.danger` | `#c17067` | `#b96d64` | Danger boundary, for example an invalid field (3:1). |
| `color.border.default` | `#7488a1` | `#6e829b` | Outlines (strong rules). |
| `color.border.focus` | `#805e20` | `#ffe1b2` | Focus ring (3:1 against every surface, DC-L04-09). |
| `color.border.info` | `#3a8dc1` | `#3b88b9` | Info boundary, for example an invalid field (3:1). |
| `color.border.input` | `#7488a1` | `#6e829b` | Text field and select borders (3:1, DC-L01-16). |
| `color.border.separator` | `#cddcee` | `#324051` | Hairlines between table rows and list items, lighter than border.subtle; decorative, so never the only cue (DC-L23-05). |
| `color.border.strong` | `#7488a1` | `#6e829b` | Boundaries that are the only cue: inputs, checkboxes, switches (3:1, WCAG 1.4.11). |
| `color.border.subtle` | `#b8cbe4` | `#39495e` | Dividers (strong rules: Warmth 0-33, S-L06-067 inverse). |
| `color.border.success` | `#519461` | `#508f5f` | Success boundary, for example an invalid field (3:1). |
| `color.border.warning` | `#a6803c` | `#9f7c3d` | Warning boundary, for example an invalid field (3:1). |
| `color.icon.accent` | `#805e20` | `#ffe1b2` | Selected and interactive icons. |
| `color.icon.default` | `#465970` | `#98adc7` | Icons beside text; same color as secondary text (DC-L05-08). |
| `color.icon.on-accent` | `#222428` | `#131519` | Icons on solid accent fills. |
| `color.icon.subtle` | `#516681` | `#8197b4` | Decorative icons. |
| `color.overlay.scrim` | `#222428 @0.45` | `#000000` | Modal backdrop (DC-L04-18; Q-depth-06). |
| `color.surface.base` | `#fbfdff` | `#181d24` | The page background. |
| `color.surface.nav` | `#fbfdff` | `#181d24` | Navigation on the page background. |
| `color.surface.overlay` | `#ffffff` | `#252e3a` | Menus, popovers, dialogs; always with elevation.floating or elevation.overlay. |
| `color.surface.raised` | `#ffffff` | `#1e262f` | Cards and panels on the page. |
| `color.surface.sunken` | `#edf5fe` | `#131519` | Wells, code blocks, page gutters. |
| `color.surface.tinted` | `#f7f4ee` | `#231f19` | Tinted container (Colorfulness 50+, L09 X rubric; Q-color-05). |
| `color.text.accent` | `#805e20` | `#ffe1b2` | Accent text and selected labels. |
| `color.text.danger` | `#923c35` | `#ec968c` | Danger text and icons; pair with an icon or label (DC-L01-15). |
| `color.text.disabled` | `#7488a1` | `#6e829b` | Disabled labels; exempt from contrast minimums (WCAG 1.4.3 exception). |
| `color.text.info` | `#005c8a` | `#62b4eb` | Info text and icons; pair with an icon or label (DC-L01-15). |
| `color.text.inverse` | `#ffffff` | `#131519` | Text on color.bg.inverse (tooltips, toasts). |
| `color.text.link` | `#805e20` | `#ffe1b2` | Links. Underline them in running text so color is not the only cue. |
| `color.text.on-accent` | `#222428` | `#131519` | Text and icons on color.bg.accent.bold* (auto-picked light or dark, S-L06-094). |
| `color.text.on-action` | `#222428` | `#131519` | Text on the primary action fill. |
| `color.text.on-brand` | `#222428` | `#131519` | Text on color.bg.brand. |
| `color.text.on-danger` | `#ffffff` | `#131519` | Text on bg.danger.bold. |
| `color.text.on-info` | `#ffffff` | `#131519` | Text on bg.info.bold. |
| `color.text.on-success` | `#ffffff` | `#131519` | Text on bg.success.bold. |
| `color.text.on-warning` | `#222428` | `#131519` | Text on bg.warning.bold. |
| `color.text.primary` | `#222428` | `#e5e9ee` | Body copy, headings, labels (guaranteed >= 7:1 on steps 1-5). |
| `color.text.secondary` | `#465970` | `#98adc7` | Supporting text (guaranteed >= the text minimum on surfaces and neutral fills 1-4). |
| `color.text.success` | `#0a652e` | `#77bb85` | Success text and icons; pair with an icon or label (DC-L01-15). |
| `color.text.tertiary` | `#465970` | `#98adc7` | Captions and placeholders: the same grey as secondary, so text keeps three greys (primary, secondary, disabled; owner, 2026-11-05). |
| `color.text.warning` | `#845d00` | `#f9d08b` | Warning text and icons; pair with an icon or label (DC-L01-15). |

**Use / avoid.**
- Use one solid accent fill per view for the primary action; spend chroma on small, meaningful elements.
- Avoid gray text on colored fills; use the matching `text.on-*` role.
- Avoid color as the only signal: pair status colors with an icon or label.
- Charts: no chart palette yet (Q-color-19). Take chart colors from the status and accent hues, and check them separately.

**Tailwind classes:** `bg-action-primary`, `hover:bg-action-primary-hover`, `active:bg-action-primary-pressed`, `text-on-action`, `bg-surface-base`, `bg-surface-raised`, `text-fg-primary`, `text-fg-secondary`, `text-fg-link`, `border-line-subtle`, `border-line-input`, `outline-line-focus`, `bg-danger-bold`.

Decisions: D-0010 (dials.colorfulness), D-0011 (dials.warmth), D-0016 (raw.brandColor), D-0037 (raw.neutralBase).

</details>

## Typography

> Zoom: sketch (0 of 3), 3 decisions in this area. To zoom in, answer Q-type-01.
<!-- od:zoom area=typography level=0 -->

**Body text is 15px, and each larger size is about 1.25 times the one below.**
Designers: type scale: base size and ratio · Code: `font.size.14`

<details><summary>More</summary>

**Intent.** Body text is 15px; sizes follow `round(15 x 1.25^n)` for n from -2 to 4, reaching about 2.5x body (product surfaces only). Sizes: 12, 15, 19, 23, 29, 37px.

- Text face: Barlow, system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif. Licence status (hook H-type): **pending**.
- Licence by platform: text: Barlow: licensed for nothing recorded; not recorded for apps, self-hosting; display: Barlow Condensed: licensed for nothing recorded; not recorded for apps, self-hosting.
- Weights: body 400, label 500, heading 650 (two or three distinct weights per view).
- Emphasized variants: off (they turn on at Expression 67 and up, DC-L02-11).
- Line heights snap to a 4px grid: 1.5 up to 17px, 1.4 to 26px, 1.25 to 44px, 1.12 above.
- Letter spacing, one value per job (`font.tracking.*`): +0.02em at 11-12px, 0 for body, -0.01em from 32px, -0.02em from 48px.
- Capitals never get negative tracking: small capital labels +0.06em, capital headings 0 to +0.02em. Set `font` and `letter-spacing` together, or use the `.ds-text-*` classes: the `font` shorthand alone drops tracking.
- Text scaling: CSS sizes are rem, line heights unitless, so text scales to 200% (WCAG 1.4.4); containers must grow with it.
- Scripts: Latin only; add scripts in raw.scripts to get per-script line heights (DC-L02-25).
- Per page: at most 8 sizes, 3 weights (400, 500, 650) and 2 families, whole px only (`limits` in `tokens/opendesigner.meta.json`).

| Style | Size/line (px) | Weight | Tracking | Use |
|---|---|---|---|---|
| `text.body.lg` | 19/28 | 400 | 0em | Long-form reading, onboarding copy. |
| `text.body.md` | 15/24 | 400 | 0em | Default UI text: forms, tables, descriptions. |
| `text.body.sm` | 12/16 | 400 | 0.02em | Helper text, timestamps, captions. |
| `text.code.md` | 15/24 | 400 | 0em | Code blocks, token names. |
| `text.code.sm` | 12/16 | 400 | 0.02em | Inline values, dense code rows. |
| `text.headline.md` | 37/48 | 650 | -0.01em | Page and section titles. |
| `text.headline.sm` | 29/36 | 650 | 0em | Page and section titles. |
| `text.label.lg` | 15/24 | 500 | 0em | Button and control labels. |
| `text.label.md` | 12/16 | 500 | 0.02em | Small control labels, badges, dense tabs. |
| `text.label.sm` | 12/16 | 500 | 0.06em caps | Overlines in capitals with wide tracking (DC-L02-18). |
| `text.numeric.lg` | 23/32 | 650 | 0em | Key numbers: balances, KPIs. |
| `text.numeric.md` | 15/24 | 400 | 0em | Amounts and table figures: tabular digits line up in columns; right-align numeric columns. |
| `text.title.lg` | 23/32 | 650 | 0em | Card, panel and group titles. |
| `text.title.md` | 19/28 | 650 | 0em | Card, panel and group titles. |
| `text.title.sm` | 15/24 | 650 | 0em | Table headers, field-group titles. |

**Use / avoid.**
- Use at most three sizes and two weights in one view; let color and weight carry hierarchy before size.
- Avoid all caps for sentences and in scripts without case; use weight for emphasis there.

**Tailwind classes:** `text-body-md`, `text-label-lg`, `text-title-md`, `text-headline-md`.

Decisions: D-0012 (raw.baseSize), D-0017 (raw.textFace), D-0018 (raw.displayFace).

</details>

## Layout

> Zoom: sketch (0 of 3), 2 decisions in this area. To zoom in, answer Q-space-01, Q-space-02, Q-space-03.
<!-- od:zoom area=layout level=0 -->

**Spacing comes in steps of 4px, and screens use comfortable spacing by default.**
Designers: spacing scale, 0 to 96 · Code: `space.0 to space.96`

<details><summary>More</summary>

**Intent.** Everything sits on a 4px unit: ladder 0, 2, 4, 6, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96. Density is a mode on the semantic layer (default **comfortable**). Primitives and minimum tap areas never change.

| Density | inset xs/sm/md/lg/xl | section sm/md/lg | control sm/md/lg | row sm/md/lg/two-line | outer:inner |
|---|---|---|---|---|---|
| spacious | 6 / 12 / 16 / 20 / 32 | 64 / 80 / 96 | 40 / 48 / 56 | 52 / 56 / 64 / 80 | 3.5 |
| comfortable (default) | 4 / 8 / 12 / 16 / 24 | 32 / 40 / 64 | 32 / 40 / 48 | 44 / 48 / 56 / 72 | 2.5 |
| compact | 2 / 6 / 8 / 12 / 20 | 16 / 24 / 40 | 24 / 32 / 40 | 36 / 40 / 48 / 64 | 2.0 |

- Target sizes: pointer 24px, touch 44px; `size.target.min` is the floor for the primary input, and `space.target.gap` separates adjacent targets.
- Inner gaps stay below outer gaps (at least half), so grouping reads without borders (L15 P16).
- One container for the whole site: `layout.container.max` (1280px). Columns 4 / 8 / 12 (`layout.columns.*`), gutters 16 / 24px, margins 16 / 24px; paragraphs at most 65ch (`layout.measure.prose`), leads 52ch (DC-L03-15, DC-L03-16, DC-L02-17).
- Alignment: A centred hero is fine; within a section the heading and its content share one alignment.

**Use / avoid.**
- Parents own spacing (padding and gap); children never set outer margins.
- Avoid values off the ladder; if one is needed, add it as a decision.

Decisions: D-0009 (dials.density), D-0013 (raw.spaceUnit).

</details>

## Elevation & Depth

> Zoom: sketch (0 of 3), 1 decision in this area. To zoom in, answer Q-depth-01.
<!-- od:zoom area=elevation level=0 -->

**Surfaces are separated by thin borders, with no shadows.**
Designers: flat, shadowed, tonal or glass · Code: `$extensions.opendesigner.model`

<details><summary>More</summary>

**Intent.** Depth 10/100 selects the **borders** model. Shadow alpha in light mode is 0.0; dark mode doubles it and lifts surfaces by lightness instead (sunken, base, raised, overlay).

| Token | Layers (x y blur spread) | Use |
|---|---|---|
| `elevation.raised` | none | Cards that lift on hover, sticky headers, dragged rows. |
| `elevation.floating` | none | Menus, popovers, dropdowns. |
| `elevation.overlay` | none | Dialogs and sheets (with color.overlay.scrim). |

- Borders: 1px default, 2px selected and focus, 4px emphasis; width changes use an inset shadow so layout does not jump.
- Stacking: page < raised < floating (menus) < overlay (dialogs with `color.overlay.scrim`).
- No materials or glass in this system.

Decisions: D-0014 (dials.depth).

</details>

## Shapes

> Zoom: sketch (0 of 3), 1 decision in this area. To zoom in, answer Q-shape-01.
<!-- od:zoom area=shape level=0 -->

**Buttons and fields have 6px corners; cards have 8px corners.**
Designers: corner radius, sharp to pill · Code: `radius.control, CSS border-radius`

<details><summary>More</summary>

**Intent.** Roundness 42/100 gives controls a **6** radius; details 2px, containers 8px, overlays 12px, people full. Controls under 32px tall use `radius.control-sm` (4).
Buttons are **subtle**; square and pill corners are a choice (Q-shape-01), never a default.

- One corner per kind of thing: `radius.control` for buttons and CTAs, inputs, selects, chips, toggles, tabs, carousel arrows; `radius.container` for cards, panels, photos and media; `radius.overlay` for dialogs, sheets, popovers; `radius.detail` for checkboxes, tags, small badges; `radius.person` for avatars, dots and status pips only.
- Nested radius: inner = max(outer - padding, smallest step). Here it is 2px inside a container with `space.inset.lg` padding. Equal radii on nested shapes look uneven (DC-L04-05).
- Focus ring: 2px, 2px offset, radius = control radius + offset (8).
- Icons: default corners, round caps.
- Corners (Q-shape-04, DC-L04-04): the radii are the same everywhere; iOS draws them continuous (`DS.Radius.shape(...)`, `.continuous`), Android circular (`RoundedCornerShape`), the web and Figma circular.
- Signature shapes: none generated; a brand shape library is a designer asset (hook H-motif).

Decisions: D-0008 (dials.roundness).

</details>

## Components

> Zoom: sketch (0 of 3), 0 decisions in this area. To zoom in, answer Q-comp-01, Q-comp-02, Q-state-01.
<!-- od:zoom area=components level=0 -->

**Version 1 plans 25 components, all built from these tokens.**
Designers: core set of about 25 components · Code: `button.* (proposed), APG pattern`

<details><summary>More</summary>

**Intent.** v1 components use the semantic tokens only. Base: not chosen yet (Q-comp-01). Buttons are 40px tall (comfortable), 6 radius, `text.label.lg`; one primary action per view.

| Component | Status |
|---|---|
| button | planned (tokens ready) |
| text-field | planned (tokens ready) |
| textarea | planned (tokens ready) |
| select | planned (tokens ready) |
| checkbox | planned (tokens ready) |
| radio | planned (tokens ready) |
| switch | planned (tokens ready) |
| slider | planned (tokens ready) |
| tabs | planned (tokens ready) |
| tooltip | planned (tokens ready) |
| popover | planned (tokens ready) |
| dialog | planned (tokens ready) |
| menu | planned (tokens ready) |
| progress-bar | planned (tokens ready) |
| spinner | planned (tokens ready) |
| banner | planned (tokens ready) |
| badge | planned (tokens ready) |
| avatar | planned (tokens ready) |
| card | planned (tokens ready) |
| list | planned (tokens ready) |
| table | planned (tokens ready) |
| link | planned (tokens ready) |
| breadcrumbs | planned (tokens ready) |
| side-navigation | planned (tokens ready) |
| accordion | planned (tokens ready) |

**Contested policies:** Validation timing and disabled submit: pending; Field style: pending; Toasts: pending; Undo versus confirm: pending; Danger actions: pending; Button emphasis levels: pending.

**Tables** (defaults; Q-pattern-07 changes them):
- Rows: a 1px `color.border.subtle` line between rows, none around the table (Carbon's default).
- Row heights: `size.row.sm` (dense), `size.row.md` (default), `size.row.lg` (roomy) and `size.row.two-line`; the header row matches the body rows (Carbon, S-L08-092).
- Header: stays in view while the rows scroll (`position: sticky`), with a scroll-edge fade where rows pass under it, never a 1px line (STD-visual-details-15).
- Numbers: right-aligned in `text.numeric.*` (tabular digits), and their column headers right-aligned too, so digits line up and compare at a glance (DC-L19-121, DC-L02-26).
- Text, status chips, row checkboxes and targets follow the same tokens as the rest of the system; a chip carries a word, never color alone (WCAG 1.4.1).

**Use / avoid.**
- Every interactive component shows hover, pressed, focus-visible and disabled states from the tokens.
- Inputs keep a 3:1 boundary (`color.border.input`); signifier strength: balanced.
- Component docs belong in `opendesigner/components/<name>.md` (spec 7.8).

Decisions: none recorded yet; values are defaults from references/levers.json.

</details>

## Do's and Don'ts

**These rules keep screens clear and easy to read.** The engine checks the ones it can.
Designers: guardrails and design linting · Code: `engine.py validate, engine.py review`

<details><summary>More</summary>

**Enforced by construction.** The generator cannot break these:
- text contrast 4.5:1, and 3:1 for edges, in every mode
- text on colored fills picked automatically
- tap areas pointer 24px, touch 44px
- a 2px focus ring with a 2px offset
- a reduced-motion mode
- inner spacing smaller than outer spacing, three text colors, and nested radii

**Do**
- Use semantic tokens; never raw hex, px or ms values in components.
- Keep one primary action per view and at most three type sizes per view.
- Pair every status color with an icon or label; underline links in running text.

**Don't**
- Don't shrink hit areas in dense layouts; shrink visuals and extend the hit area.
- Don't use motion as the only signal, or flash more than three times a second.
- Don't copy another brand's identity from a reference (colors, typeface, logo, imagery, copy).

**Current validation findings:** warn: light: color.bg.action.primary (#f5c26b) on color.surface.base (#fbfdff) is 1.61:1, needs 3.0:1, warn: light: color.bg.action.primary (#f5c26b) on color.surface.raised (#ffffff) is 1.64:1, needs 3.0:1

**Waivers:** none.

</details>

## Removed on Purpose

**7 things were removed on purpose. Don't bring them back.**

| Id | Removed | Instead | Why | Since | Checked by |
|---|---|---|---|---|---|
| R-01 | IBM Plex Mono typeface | Barlow Condensed | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet | 2026-12-01 | `engine.py review` |
| R-02 | Caveat handwriting typeface | Barlow Condensed italic | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet | 2026-12-01 | `engine.py review` |
| R-03 | pill-shaped badges (e.g. Qualification tags) | plain text in ruled table cells | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet | 2026-12-01 | `engine.py review` |
| R-04 | gradient-filled cards in the awards section | flat ruled record with amber title rules | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet | 2026-12-01 | by hand, on each screen |
| R-05 | trophy and other decorative icons | emphasis by size and rules | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet | 2026-12-01 | `engine.py review` |
| R-06 | corner-bracket ornaments on boxes | plain 1 px frames | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet | 2026-12-01 | by hand, on each screen |
| R-07 | skills / software section | projects speak for themselves | owner does not want one | 2026-12-01 | by hand, on each screen |

- Before you add a control, label, line, color treatment, flow or component, compare it with this table. A match means stop and ask the owner.
- An audit, research note or reference product that shows a removed thing is out of date on that point: keep what replaced it.
- No row takes away an accessibility floor, whatever it is called: focus rings, labels, alt text, reduced motion, contrast and target sizes stay.
- Record a new removal the day it happens: `engine.py removed add "<what>" --why "<their words>" --instead "..." --pattern "<regex>"`.

## Motion

> Zoom: sketch (0 of 3), 1 decision in this area. To zoom in, answer Q-motion-01.
<!-- od:zoom area=motion level=0 -->

**Most movements take 240ms.** They turn into fades when a person asks for less motion.
Designers: motion system: duration, easing, springs · Code: `motion.duration.*, motion.easing.*`

<details><summary>More</summary>

**Intent.** Energy 40/100: the duration multiplier x0.96 scales the medium, long, extra steps. Standard easing `cubic-bezier(0.2, 0, 0, 1)`, enter `cubic-bezier(0, 0, 0, 1)`, exit `cubic-bezier(0, 0, 0, 1)`. Spatial spring: damping 0.959, stiffness 700.0 (Apple duration 0.237s, bounce 0.041; web `linear()` sample over 270ms).

| Token | Value | Note |
|---|---|---|
| `motion.duration.instant` | 0ms |  |
| `motion.duration.micro` | 100ms |  |
| `motion.duration.short` | 150ms |  |
| `motion.duration.medium` | 240ms |  |
| `motion.duration.long` | 380ms |  |
| `motion.duration.extra` | 670ms | illustrative and marketing motion only, never UI (STD-easing-duration-06) |
| `motion.duration.medium-exit` | 190ms | derived: about 0.8 x medium |
| `motion.duration.long-exit` | 300ms | derived: about 0.8 x long |

- Exits are derived, not set on their own: each is about 20% shorter than the entrance in force (medium-exit 190ms from medium 240ms, long-exit 300ms from long 380ms; STD-easing-duration-11). Change an entrance and its exit follows. Linear easing only for spinners and progress.
- Reduced motion (`prefers-reduced-motion` or `data-motion="reduced"`): travel becomes opacity, feedback stays, `motion.transition.move` is 0ms.
- Springs are stored as damping and stiffness in `$extensions.opendesigner.spring` because DTCG 2025.10 has no spring type.
- Haptics: medium intensity where the platform has them; sound: hook H-sound is pending.

Decisions: D-0015 (dials.energy).

</details>

## Modes and Themes

> Zoom: sketch (0 of 3), 1 decision in this area. To zoom in, answer Q-theme-01, Q-theme-03.
<!-- od:zoom area=modes level=0 -->

**The system has light and dark color modes, three spacing densities and a reduced-motion mode.**
Designers: modes: light, dark, density, motion · Code: `resolver modifiers, Figma collection modes`

<details><summary>More</summary>

**Intent.** Modes live in the DTCG resolver (`opendesigner/tokens/opendesigner.resolver.json`); modifiers are orthogonal, so no two set the same token.

| Modifier | Contexts | Default |
|---|---|---|
| theme | light, dark | dark |
| density | spacious, comfortable, compact | comfortable |
| motion | standard, reduced | standard |

- Web: `prefers-color-scheme` with a `[data-theme]` override; `[data-density]`; `prefers-reduced-motion` with `[data-motion]` (see `opendesigner/build/css/tokens.css`).
- High-contrast themes are not generated; set `raw.contrastTarget` to AAA for 7:1 text everywhere.
- A second brand or a client re-skin may override the color primitives and `color.bg.brand`; semantic names never change.

Decisions: D-0020 (raw.defaultTheme).

</details>

## Iconography and Imagery

> Zoom: sketch (0 of 3), 0 decisions in this area. To zoom in, answer Q-icon-01, Q-icon-02, Q-icon-06.
<!-- od:zoom area=iconography level=0 -->

**Icons are 20px by default.** The logo, photos and custom icons come from a person, not from the engine.
Designers: icon system: style, sizes, color · Code: `size.icon.*, icon.stroke.*, color.icon.*`

<details><summary>More</summary>

**Intent.** Default icon size 20px; sizes 16/20/24 pair with 14/16/20px text. Stroke follows the label weight: 1.5px at 16, 2.0px at 20, 2.5px at 24. Rest style: outline.

| Asset | Hook | Status |
|---|---|---|
| Logo and marks | H-logo | pending |
| Favicon set | H-favicon | pending |
| App icon | H-appicon | pending |
| Custom icons | H-icons | pending |
| Illustration | H-illus | pending |
| Photography | H-photo | pending |
| Motifs and brand shapes | H-motif | pending |

- Placeholders are labelled as placeholders. A generated stand-in is never shown as a finished brand asset.
- Icon-only buttons need an accessible name and a hit area of `size.target.min`.

Decisions: none recorded yet; values are defaults from references/levers.json.

</details>

## Content and Voice

> Zoom: sketch (0 of 3), 0 decisions in this area. To zoom in, answer Q-voice-01, Q-voice-02, Q-voice-03.
<!-- od:zoom area=content level=0 -->

**Words stay plain and short, and every button says what it does.**
Designers: content: voice, tone, microcopy · Code: `DESIGN.md Content and Voice section`

<details><summary>More</summary>

**Intent.** Draft: voice guidance level **none** (Brand presence 20); **title-case**; contractions **none** (Warmth 13). Voice guide hook H-voice: pending.

- Buttons say what they do in two to four words; errors say what happened and how to fix it.
- Reading level: plain language; avoid jargon in UI copy.
- Word list: not recorded yet (Q-voice-03).

Decisions: none recorded yet; values are defaults from references/levers.json.

</details>

## Accessibility

> Zoom: sketch (0 of 3), 0 decisions in this area. To zoom in, answer Q-aud-02, Q-aud-03, Q-aud-04.
<!-- od:zoom area=accessibility level=0 -->

**Text passes WCAG 2.2 AA contrast in every mode, and focus is always visible.**
Designers: WCAG 2.2 AA target · Code: `raw.contrastTarget`

<details><summary>More</summary>

**Intent.** Standard: WCAG 2.2 AA. APCA is reported as advice only.

**The system guarantees:**
- text and edge contrast in every mode
- visible focus (2px ring, 2px offset, 3:1)
- minimum target sizes for each kind of input
- a reduced-motion mode
- rem-based type, so text scales to 200%
- text on colored fills chosen automatically

**Product teams own:** accessible names and labels, alt text, reading and focus order, and never using color alone. Also: clear error messages, dialogs that can be closed, no pre-checked consent boxes, and captions for media.

**Test on each platform:**
- keyboard only
- a screen reader (VoiceOver, NVDA or TalkBack)
- 200% zoom
- forced colors (Windows High Contrast)
- reduced motion
- touch on a phone, for every surface that allows touch

Decisions: none recorded yet; values are defaults from references/levers.json.

</details>

## Platforms and Devices

> Zoom: sketch (0 of 3), 1 decision in this area. To zoom in, answer Q-plat-05, Q-plat-10, Q-plat-08.
<!-- od:zoom area=platforms level=0 -->

**It runs on web, and each platform keeps its own navigation.**
Designers: target platforms · Code: `raw.platforms; size.target.min`

<details><summary>More</summary>

**Your answers here** (each one either sets tokens or is a rule for this section):
- Where will it run first: web, iOS, Android or desktop? **Web** (assumed; tokens; Q-plat-01)

**Intent.** Platforms: web. Inputs: pointer, touch. Brand presence 20: each platform keeps its own shapes and materials: yes; each platform keeps its own body text size: yes.

- Navigation, back, sheets and pickers stay native on every platform (DC-L10-02).
- Code files in `opendesigner/build/`: css, tailwind (each uses the same token names, and Figma code syntax matches them). Not written for these platforms: swift, compose (`engine.py export --format <name>` writes one).
- Fonts by platform: text: Barlow: licensed for nothing recorded; not recorded for apps, self-hosting; display: Barlow Condensed: licensed for nothing recorded; not recorded for apps, self-hosting.

Decisions: D-0003 (answers.Q-plat-01).

</details>

## Decisions

**38 decisions so far.** Each one says who set it and why.
Designers: decision history with reasons · Code: `opendesigner/decisions.md`

<details><summary>More</summary>

Your own decisions first (the newest value per path), then your changes to standards, then one row per standards batch. Full log: [opendesigner/decisions.md](opendesigner/decisions.md).

| Id | Path | Value | Set by | Reason |
|---|---|---|---|---|
| D-0002 | `context.product` | "Bütün ana sayfa tek ve büyük bir teknik çizim paftası." | assumed | read from the first paragraph of README.md; say if that's wrong |
| D-0003 | `answers.Q-plat-01` | ["web"] | assumed | read from the files (HTML pages); say if that's wrong |
| D-0006 | `answers.Q-scope-07` | "building" | assumed | read from the repo: code, but no deploy settings yet; say if that's wrong |
| D-0007 | `references.site.tag` | "our-product" | chosen | the site is the owner's own product |
| D-0008 | `dials.roundness` | 42 | reference | measured: 6 px on HUD buttons and tooltips |
| D-0009 | `dials.density` | 60 | reference | measured: 15 px body text on project pages |
| D-0010 | `dials.colorfulness` | 57 | reference | measured: whole page is blueprint navy, amber accent |
| D-0011 | `dials.warmth` | 13 | reference | measured: cool blue neutrals, hue 250 |
| D-0012 | `raw.baseSize` | 15 | reference | measured: body text 15 px |
| D-0013 | `raw.spaceUnit` | 4 | reference | measured: 4 divides most spacing values |
| D-0014 | `dials.depth` | 10 | reference | read from CSS: flat sheet, depth only from 1 px lines and borders; the scanner counted the glow on the transition scan beams as elevation shadows |
| D-0015 | `dials.energy` | 40 | reference | read from CSS: UI transitions are 200-250 ms colour fades; the 0.6-1.8 s values are one-shot draw-in entrances, not UI motion |
| D-0016 | `raw.brandColor` | "#f5c26b" | reference (locked) | the site's own amber (--amber): links, focus, highlights, TODO marks |
| D-0017 | `raw.textFace` | "Barlow" | reference (locked) | reading text on project pages (--text) |
| D-0018 | `raw.displayFace` | "Barlow Condensed" | reference (locked) | technical lettering on the sheet (--mono) |
| D-0019 | `raw.fontLicence.web` | "OFL" | reference | Barlow is SIL Open Font License via Google Fonts |
| D-0020 | `raw.defaultTheme` | "dark" | reference | the site is a single dark blueprint sheet |
| D-0022 | `raw.gradients` | "none" | reference | no gradient fills on cards or surfaces (owner feedback 2026-11-30) |
| D-0023 | `raw.borderWidths` | [1, 2] | reference | 1 px lines, 2 px for outlines and title rules |
| D-0024 | `raw.tableRows` | "lines" | reference | ruled tables like a parts list |
| D-0025 | `removed.R-01` | "IBM Plex Mono typeface" | chosen (locked) | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet |
| D-0026 | `removed.R-02` | "Caveat handwriting typeface" | chosen (locked) | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet |
| D-0027 | `removed.R-03` | "pill-shaped badges (e.g. Qualification tags)" | chosen (locked) | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet |
| D-0028 | `removed.R-04` | "gradient-filled cards in the awards section" | chosen (locked) | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet |
| D-0029 | `removed.R-05` | "trophy and other decorative icons" | chosen (locked) | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet |
| D-0030 | `removed.R-06` | "corner-bracket ornaments on boxes" | chosen (locked) | owner, 2026-11-30: looked like a generic AI template, not an engineer's drawing sheet |
| D-0031 | `removed.R-07` | "skills / software section" | chosen (locked) | owner does not want one |
| D-0034 | `summary` | "University-application portfolio: the whole homepage is one large engineering drawing sheet of the owner's builds (rocket, UAVs, VEX robot); clicking a drawing opens its project page." | reference | README.md and the built site |
| D-0035 | `principles` | ["The site is a drawing sheet: thin lines, ruled tables, title block; nothing a drafter would not draw.", "Emphasis comes from size and rules, never ornament: no pills, gradients, glow cards or decorative icons.", "Two typefaces only: Barlow Condensed for technical lettering, Barlow for reading text.", "Amber marks what is interactive, highlighted or still TODO; everything else is line-white or soft blue on navy.", "An admissions reader gets the point in 30 seconds: a no-animation quick view always exists."] | reference (locked) | owner feedback 2026-11-29/30 and the built site |
| D-0036 | `raw.darkBase` | null | reference | darkBase only takes black/near-black/charcoal/dimmed; the navy ground is carried by neutralBase instead |
| D-0037 | `raw.neutralBase` | "#0b3a6e" | reference | sheet paper navy (--paper); engine caps neutral chroma at 0.05, so tokens get the hue, not the full saturation |
| D-0038 | `dials.brandPresence` | 20 | chosen (locked) | owner: the name stays in the background, the builds speak for themselves |
| D-0032 | standards | lock dials.depth | chosen | locked: change only with the owner's consent |
| D-0033 | standards | lock raw.gradients | chosen | locked: change only with the owner's consent |

</details>

## Open Items

**These parts are still defaults, guesses, or waiting for a person.**

- Still defaults (zoom 0, sketch): Colors, Typography, Layout, Elevation & Depth, Shapes, Components, Motion, Modes and Themes, Iconography and Imagery, Content and Voice, Accessibility, Platforms and Devices
- Assets not final: Logo, wordmark, symbol, lockups (H-logo): pending; App icon (H-appicon): pending; Favicon set (H-favicon): pending; Custom icons, pictograms, spot icons (H-icons): pending; Illustration, characters, empty-state art (H-illus): pending; Photography and art direction (H-photo): pending; Brand typeface files (H-type): pending; Fixed brand colors (H-color): pending; Motion signature and rich media (H-motion): pending; Graphic devices, patterns, textures, brand gradients, signature shape (H-motif): pending; UI sounds and sonic logo (H-sound): pending; Custom haptic patterns (H-haptic): pending; Voice and tone guide (H-voice): pending; Brand guidelines PDF (H-brandbook): pending
- Answers taken on assumption or delegated: context.product (assumed), answers.Q-plat-01 (assumed), answers.Q-scope-07 (assumed)
- Waivers: none.
- Licence risks: none found.
- Validation: 0 errors, 2 warnings.

## For Agents

**AI agents: read this file and the tokens before you change any screen.**

1. Before any visual work, read this file, PRODUCT.md and `opendesigner/tokens/` (start at `opendesigner/tokens/opendesigner.resolver.json`).
2. Use tokens, never raw values: CSS `var(--ds-...)`, Tailwind classes from `opendesigner/build/tailwind/theme.css`.
3. Do not change a locked decision without asking the owner. Keep new screens inside the taste card at the top of the Overview, and never add anything on its Never list without asking.
4. To change the system: `engine.py set <path> <value> --why "..."`, then `engine.py generate`, `engine.py validate`, `engine.py design-md`.
5. To extend: add a decision (never hand-edit tokens or this file). Keep semantic names the same across modes. Deprecate instead of deleting.
6. After any implementation, run `engine.py review` and re-read this file.
7. Never bring back anything in Removed on Purpose. Only the owner can: `engine.py removed restore <id> --why "<their words>"`.

**Tailwind v4 classes** (one import: `@import "tailwindcss"; @import "<path>/opendesigner/build/tailwind/theme.css";`; Tailwind's default colors, text sizes, radii and shadows are switched off, so only these exist):

| Area | Classes |
|---|---|
| Color | `bg-action-primary`, `hover:bg-action-primary-hover`, `active:bg-action-primary-pressed`, `text-on-action`, `bg-surface-base`, `bg-surface-raised`, `text-fg-primary`, `text-fg-secondary`, `text-fg-link`, `border-line-subtle`, `border-line-input`, `outline-line-focus`, `bg-danger-bold` |
| Layout | `p-inset-md`, `gap-stack-md`, `gap-inline-sm`, `h-control-md`, `size-icon-md`, `min-h-target-min` |
| Shape | `rounded-control`, `rounded-container`, `rounded-overlay`, `rounded-full` |
| Elevation | `shadow-raised`, `shadow-floating`, `shadow-overlay` |
| Type | `text-body-md`, `text-label-lg`, `text-title-md`, `text-headline-md` |
| Motion | `transition-feedback`, `ease-enter`, `ease-exit` |
