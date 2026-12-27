# Portfolio Specification

A single-page portfolio for a software engineer: projects, experience, certifications and a way to get in touch.

The original redesign brief is `REDESIGN_PROMPT.md`. `AGENTS.md` has the development standards.

## Tech Stack

- Next.js 16 (App Router) and React 19
- TypeScript, strict mode
- Tailwind CSS 4
- Plain CSS keyframes for animation
- `lucide-react` for general icons
- Web3Forms for the contact form
- Vercel for hosting

Pages are statically rendered at build time. The site doesn't use static export, so a CMS can be added later.

## Design

Bold, flat and blue. Big wide type, full-width colour blocks, and the folded-arrow logo enlarged behind the hero as four planes in different blues. There is one theme.

### Colours

| Token | Hex | Main use |
|---|---|---|
| `royal` | `#1f5596` | Hero, Experience, buttons inside the drawings |
| `ink` | `#0e1b33` | Dark blocks, footer, text on light |
| `sky` | `#a6dcfb` | Photo panel, Inventory, Contact, main button |
| `mist` | `#c9dcf0` | Lifestream block |
| `paper` | `#f4f8fc` | Light sections, text on dark |
| `navy` | `#173f73` | Architectural and Splittr text blocks |
| `dusk` | `#224e81` | UnderwaterXplorers text block on small screens, matching the ocean at night |
| `azure` | `#3d8fdd` | Drawing backgrounds |
| `sun` | `#ffd166` | Small accent, focus ring, text selection |

Hero logo planes: `#3f82cc`, `#163f73`, `#3f82cc`, `#184680`. Extra colours used in the drawings stay inside the drawings.

### Type

- **Display:** Anybody, weight 800, width 125%, letter-spacing -0.035em, line-height 0.92. Used for the name, section headings and project titles.
- **Everything else:** Albert Sans.
- Both load through `next/font/google`, with Anybody's `wdth` axis.
- Desktop sizes: name 138px, section headings 84px (56px for Certifications and Tech stack), project titles 54 to 72px, body 18 to 22px. Sizes scale with `clamp()`.

### Don't Use

- Glass, blur, glows or gradients on the page
- Rounded cards or rows of identical cards
- Small labels above headings, `-dash` prefixes or numbered sections
- Monospace fonts
- Emoji

## Page Structure

1. **Hero** (`royal`): logo, nav, name, role, location, two buttons and the photo on a `sky` panel
2. **Intro** (`paper`): one large paragraph
3. **Projects**: eight colour blocks
4. **Experience** (`royal`): two internships, then the degree
5. **Certifications and Tech stack** (`paper`): two columns
6. **Contact** (`sky`): form, email, GitHub and LinkedIn
7. **Footer** (`ink`): logo and copyright

### Projects

| # | Title | Layout |
|---|---|---|
| 1 | EcoGrade | Full width, `ink` |
| 2 | Splittr | Left half, `navy` |
| 3 | Lifestream | Right half, `mist` |
| 4 | Inventory System | Full width, `sky` |
| 5 | Leave Management System | Left half, `ink` |
| 6 | Architectural Website | Right half, `navy` |
| 7 | Event Booking | Full width, `paper` |
| 8 | UnderwaterXplorers | Full-width scene, text on top |

Inventory System, Leave Management System, Architectural Website and Event Booking are client work. Use only these generic names. All names, prices and numbers in the drawings are made up.

### Project Animations

- Play once when about 45% of the drawing is visible, and hold on the first frame until then.
- Replay on click, and from a keyboard-focusable "Play again" button.
- Show the finished frame without JavaScript or with `prefers-reduced-motion`.
- Animate only `transform`, `opacity` and SVG `stroke-dashoffset`.
- Hide the drawings from screen readers. The title and text explain the project without them.
- A project with no animation must still look finished.

### Contact

- Name, email and message, all required, with real labels and a hidden honeypot field
- Sending, sent and failed states. If sending fails, keep what was typed and show the email address.
- No phone number anywhere on the page

## Content

- Content is plain data in `src/content`, with types in `src/types`.
- `src/lib/content.ts` has the async functions `getSite()`, `getProjects()`, `getExperience()`, `getCertifications()` and `getTechStack()`. Only this file changes if a CMS is added.
- Each project has a stable `id`. A separate map matches it to its animation.

## Responsive Layout

- Below about 900px everything is one column, and each project shows its text before its drawing.
- On phones the name nearly fills the row, and it fits at 360px without breaking inside a word.
- The hero's two buttons share a row on phones. Below 900px the second reads "Résumé".
- Text inside the drawings is at least 14px as displayed at 360px (12px for EcoGrade's detection labels) and 13px at 768px.
- The nav becomes a full-screen menu. It keeps focus inside, stops the page scrolling, and closes with Escape, on choosing a link, or at 900px and wider.
- No sideways scrolling at 360, 390, 768, 1024, 1440 or 1920px.

## Quality Bar

- Text contrast of at least 4.5:1, or 3:1 for large text
- Visible focus on every control, a skip link, and one `h1` with headings in order
- Touch targets of at least 44px
- Photo served through `next/image` with `preload` and real dimensions
- Page title, description, Open Graph image and favicon set
- Lighthouse on mobile: 95 or higher for Accessibility, Best Practices and SEO, and 90 or higher for Performance
- No console errors or hydration warnings
