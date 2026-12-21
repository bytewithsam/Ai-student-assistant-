# Design System — AI Student Companion

## Visual Direction

Inspired by modern architectural and educational websites: calm authority, dark photographic hero imagery, high-contrast typography, generous spacing, and zero visual clutter.

### Core Principles

- No emojis anywhere in the UI.
- No excessive multi-color gradients or generic purple AI aesthetics.
- Authentic campus/student editorial photography stored locally in `frontend/public/images/`.
- Cohesive dark navy, slate charcoal, crisp white, and restrained royal blue palette across landing, auth, and dashboard views.

## Color Palette

| Token | Hex | Usage |
| --- | --- | --- |
| Navy 950 | `#070c14` | Hero background base, footer |
| Navy 900 | `#0b1320` | Dashboard sidebar, dark sections, headings |
| Navy 800 | `#111c2e` | Elevated dark containers |
| Slate Accent 300 | `#9bb3ce` | Subtle secondary hero accents |
| Primary Blue | `#2f6fed` | Primary CTAs, active nav, progress bars, chart bars |
| Primary Blue Hover | `#2258c7` | Button hover states |
| Workspace Surface | `#f6f8fb` | Dashboard and light section canvas |
| Card Surface | `#ffffff` | Cards, inputs, top header |
| Border Slate | `#dbe3ee` | Hairline card and section dividers |

## Typography

- **Primary Font:** `Inter` loaded via `next/font/google`
- **Hero Display:** `LEARN. CREATE. GROW.` — bold, tight tracking (`-0.025em`), balanced white with muted slate-blue middle accent
- **Section Headings:** Semi-bold (`600`), tight tracking (`-0.02em`)
- **Body Copy:** Regular (`400`), relaxed line height (`1.625`)

## Layout & Breakpoints

- Desktop-first clarity scaling smoothly to tablet (`md`) and mobile (`sm`).
- Landing page navigation collapses cleanly into a mobile drawer below `lg`.
- Dashboard sidebar collapses into a slide-over drawer below `lg`.
