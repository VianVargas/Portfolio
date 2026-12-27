# Redesign my portfolio

Rebuild the look of this portfolio to match `docs/design-reference.html`. Keep my content, git history, contact form and résumé. Replace the old visual design completely.

Work through the phases in order. Before each one, tell me the plan in a few bullets. After each one, tell me what works and what's left, then wait for my go-ahead.

## Sources of truth

If anything conflicts, follow this order:

1. This file
2. `docs/design-reference.html`: open it in a browser at 1440px wide and scroll slowly to see each animation. Then read its source. The project drawings are inline SVG and the animations are plain CSS, so port them instead of redrawing them.
3. The existing code

`AGENTS.md`, `SPEC.md` and `README.md` still describe the old design (Liquid Glass, static export, Inter and JetBrains Mono). Ignore those parts. Phase 1 updates them.

## Ground rules

- Work on a new branch called `redesign`. Never commit to `master`. Don't push or merge unless I ask.
- Run `git status` first. If there are uncommitted changes, stop and ask me.
- Use pnpm only.
- TypeScript strict. No `any`, no `@ts-ignore`.
- Never print or commit `.env.local`.
- Ask before adding a dependency.
- **This repo is public and four projects are client work.** Never put client names, logos, real screenshots or real data in code, comments, commits, alt text or file names. Use only the generic names below.
- Don't invent facts, numbers, testimonials or links about me.

## Tech stack

- Next.js 16 (latest patched release) with the App Router, and React 19
- TypeScript and Tailwind CSS 4
- Plain CSS keyframes for animation. Remove `motion` once nothing uses it.
- `lucide-react` for general icons. Reuse the GitHub, LinkedIn and logo SVGs from the reference.
- Web3Forms for the contact form, with the existing `NEXT_PUBLIC_WEB3FORM_KEY`
- Vercel for hosting

Remove `output: 'export'` from the Next config. A CMS (Payload with Postgres) may be added later, and it needs a server. Pages should still be statically rendered at build time. Don't install a CMS or database now.

`next lint` no longer exists in Next.js 16, so change the `lint` script to run ESLint directly.

## Design

Bold, flat and blue. Big wide type, full-width colour blocks, and my folded-arrow logo enlarged behind the hero as four planes in different blues.

### Colours

Define these as Tailwind theme tokens and use the names in components, not raw hex.

| Token | Hex | Main use |
|---|---|---|
| `royal` | `#1f5596` | Hero, Experience, buttons inside the drawings |
| `ink` | `#0e1b33` | Dark blocks, footer, text on light |
| `sky` | `#a6dcfb` | Photo panel, Inventory, Contact, main button |
| `mist` | `#c9dcf0` | Lifestream block |
| `paper` | `#f4f8fc` | Light sections, text on dark |
| `navy` | `#173f73` | Architectural and Splittr text blocks |
| `azure` | `#3d8fdd` | Drawing backgrounds |
| `sun` | `#ffd166` | Small accent, focus ring, text selection |

Logo planes in the hero: `#3f82cc`, `#163f73`, `#3f82cc`, `#184680`. The drawings use a few extra colours (green, coral, red). Keep those inside the drawings.

### Type

- **Display:** Anybody, weight 800, width 125%, letter-spacing -0.035em, line-height 0.92. Used for my name, section headings and project titles.
- **Everything else:** Albert Sans.
- Load both with `next/font/google`. Include Anybody's `wdth` axis.
- Desktop sizes: name 138px, section headings 84px (56px for Certifications and Tech stack), project titles 54 to 72px, body 18 to 22px. Scale down smoothly with `clamp()`.

### Don't use

- Glass, blur, glows or gradients on the page
- Rounded cards or rows of identical cards
- Small labels above headings, `-dash` prefixes or numbered sections
- Monospace fonts
- Emoji

## Page structure

One page, in this order:

1. **Hero** (`royal`): logo and nav (Projects, Experience, Certifications, Contact, GitHub, LinkedIn). My name on three lines. "Software Engineer" and "Philippines". Buttons: "Get in touch" and "Download résumé". My photo sits on a `sky` panel with my head breaking out of the top edge.
2. **Intro** (`paper`): one large paragraph.
3. **Projects**: eight colour blocks, listed below.
4. **Experience** (`royal`): two internships, then my degree.
5. **Certifications and Tech stack** (`paper`): two columns.
6. **Contact** (`sky`): form on the left, email, GitHub and LinkedIn on the right.
7. **Footer** (`ink`): logo and copyright.

### Intro text

> An aspiring Software Engineer and a Computer Science graduate. I combine technical problem-solving with a strong focus on teamwork, clear communication, and adaptability. Always learning, always building, and ready for the next big challenge.

### Projects

| # | Title | Line | Small text | Layout |
|---|---|---|---|---|
| 1 | EcoGrade | Analyzes waste one item at a time, checks how contaminated it is, and sorts it for recycling. | Undergraduate thesis. YOLOv11, Python, OpenCV and Raspberry Pi 5 | Full width, `ink` |
| 2 | Splittr | Upload a receipt, split the cost and settle in XLM on the Stellar Testnet. | Stellar and Soroban | Left half, `navy` |
| 3 | Lifestream | Connects blood donors and recipients, with priority-based matching. | PHP and MySQL | Right half, `mist` |
| 4 | Inventory System | Each receipt entered updates stock, sales and profit. Works offline. | Client project. React and TypeScript | Full width, `sky` |
| 5 | Leave Management System | Works out monthly leave credits and keeps every employee's leave card. | Client project. Laravel and Livewire | Left half, `ink` |
| 6 | Architectural Website | A portfolio site for an architecture and construction studio. | Client project. React and Tailwind CSS | Right half, `navy` |
| 7 | Event Booking | One shared schedule for an events team, with totals and balances worked out for them. | Client project. React, TypeScript and Supabase | Full width, `paper` |
| 8 | UnderwaterXplorers | Steer a submarine through an animated ocean that changes from day to night. | OpenGL and C++ | Full-width scene, text on top |

### Project animations

Port each one from the reference. All names, prices and numbers in them are made up and must stay that way.

| Project | What plays |
|---|---|
| EcoGrade | Items arrive on a belt. Each gets a detection box, a contamination level and a grade: High Value, Low Value or Rejected. |
| Splittr | A receipt adds up to 60 XLM, splits three ways, and each person is marked Paid. |
| Lifestream | A blood drop fills, type O− is selected, donors appear and one is matched. |
| Inventory System | A receipt is saved, stock drops, "Time to reorder" appears and sales go up. |
| Leave Management System | A month's credit is added, a leave is recorded and the balance changes from 12.500 to 10.500. There is no approval step. |
| Architectural Website | The house builds up in layers and its lights come on. |
| Event Booking | A booking fills in, the total and balance appear, and it lands on the calendar. |
| UnderwaterXplorers | The submarine moves in, fish swim, coral grows and night falls. |

Rules for all of them:

- Play once when about 45% of the drawing is visible. Hold on the first frame until then.
- Replay on click, and from a small keyboard-focusable "Play again" button that shows on hover or focus.
- Without JavaScript, or with `prefers-reduced-motion`, show the finished frame.
- Animate only `transform`, `opacity` and SVG `stroke-dashoffset`.
- The drawings are decorative, so hide them from screen readers. The title and text must explain the project without them.

### Experience

- **Data Quality Check Specialist Intern**, RELX Reed Elsevier, Apr 2026 to Jul 2026
  - Earned the Quality Excellence Award for the highest quality output score among all interns in the cohort.
  - Analyzed and scored AI responses in Microsoft Excel to keep accuracy and consistency high.
  - Excel, data analysis, quality assurance and Python
- **Software Developer Intern**, Fireclay Corporation, Dec 2025 to Apr 2026
  - Handled bug fixes and small-scale feature updates across two projects over four months.
  - Java, Vaadin, Spring Boot, MongoDB, Git and Linux
- **BS in Computer Science**, Far Eastern University Institute of Technology, 2022 to 2026
  - Specialized in Software Engineering.

### Certifications

Use the four in `src/config/certifications.ts`, newest first. Each links to its existing credential URL in a new tab.

### Tech stack

Use the groups in `src/config/tech-stack.ts`. Show them as plain text rows, not badges or progress bars.

### Contact

- Line: "I'm always open to new opportunities and collaborations."
- Email, GitHub and LinkedIn come from `src/config/site.ts`. Show the full email address as text.
- Don't show my phone number anywhere on the page.
- The form has name, email and message. All are required, with real labels.
- Handle every state: sending, sent, and failed. The current form hides errors. If sending fails, keep what was typed and show my email address as the fallback.
- Add a hidden honeypot field for spam.

## Content, ready for a CMS

- Move content from `src/config` to `src/content`, with types in `src/types`.
- Add `src/lib/content.ts` with async functions: `getSite()`, `getProjects()`, `getExperience()`, `getCertifications()` and `getTechStack()`.
- Components never import content files directly. The page calls these functions and passes the data down as props. Later, only this file changes to read from a CMS.
- Give each project a stable `id`. Match its animation by `id` in a separate map, so content stays plain data with no components in it.
- A project with no animation must still look finished, using an optional image or a plain colour block.

## Components

Use React Server Components by default. Only the animation player, contact form and mobile menu need `'use client'`.

```
src/
  app/            layout, page, globals.css
  components/
    layout/       Nav, MobileMenu, Footer
    sections/     Hero, Intro, Projects, Experience, Credentials, Contact
    scenes/       one file per project drawing, plus ScenePlayer
    ui/           Button, Logo
  content/        plain data
  lib/            content.ts, utils.ts
  types/
```

## Remove from the old design

- `LiquidBackground`, `LinuxTopBar`, `DesktopWindowMode`, `CommandPalette`
- `ProjectModal`, `CertificationModal`, `ResumeModal`
- The light and dark theme switch. The new design has one theme.
- The fake ping terminal and the "mobile WIP" notice
- Old glass utilities in `globals.css`, plus unused images and dependencies

Search for leftover imports before deleting anything.

## Phone and tablet

The reference is desktop only and shrinks the page to fit. **Don't copy that.** Remove its `zoom` script and build a proper responsive layout:

- Below about 900px, everything becomes one column. Each project shows its text first, then its drawing.
- My name must fit at 360px wide without breaking inside a word.
- The photo goes below the intro buttons and keeps its panel.
- Text inside the drawings must stay readable on a phone. For detailed ones (Inventory, Leave, Event Booking), crop to the most important part or make a simpler phone version instead of shrinking everything.
- The nav becomes a menu button that works with a keyboard and closes with Escape.
- No sideways scrolling at 360, 390, 768, 1024, 1440 or 1920px.

## Quality bar

- Text contrast of at least 4.5:1, or 3:1 for large text
- Visible focus on every control, a skip link, and one `h1` with headings in order
- Touch targets of at least 44px
- Photo served through `next/image` with `priority` and real dimensions
- Page title, description, Open Graph image and favicon set
- Lighthouse on mobile: 95 or higher for Accessibility, Best Practices and SEO, and 90 or higher for Performance
- No console errors or hydration warnings

## Phases

1. **Setup:** create the branch, upgrade to Next.js 16, remove static export, fix the lint script, and update `AGENTS.md`, `SPEC.md` and `README.md` to match this file. The old site should still build.
2. **Foundation:** colour and font tokens, content functions, Logo, Button, Nav and Footer.
3. **Static page:** every section on desktop and phone, with each drawing on its finished frame.
4. **Animations:** `ScenePlayer`, then the eight scenes. Do EcoGrade first and show me before the rest.
5. **Contact form and résumé:** all form states, and the download link. The résumé is `public/docs/Vargas_Resume.pdf`.
6. **Clean-up:** remove old code and dependencies, then check every item in the quality bar.

After each phase, run `pnpm lint` and `pnpm build`, look at the page in a browser at 390px and 1440px, and make small commits with clear messages.

## Done when

- The page matches the reference at 1440px and looks deliberate on a phone.
- All eight animations play, replay and respect reduced motion.
- A real test message reaches my inbox. Ask me before sending it.
- Lint and build pass, and `docs/design-reference.html` is deleted.
- Nothing in the repo names a client.

## Things for me to do

- [ ] Update the résumé PDF. It still says "Computer Science student" and shows my phone number.
- [ ] Decide whether to add the Hotel Management System from my résumé. Leave it out until I say so.
