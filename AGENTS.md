# Agent Instructions

Read this file, `SPEC.md` and `README.md` before planning or coding.

The site is being redesigned on the `redesign` branch. While that is in progress, `REDESIGN_PROMPT.md` is the brief and `docs/design-reference.html` is the visual reference. If anything conflicts, follow this order:

1. `REDESIGN_PROMPT.md`
2. `docs/design-reference.html`
3. The existing code

Work through the phases in the brief in order, and wait for approval between them.

## Ground Rules

- Work on `redesign`. Never commit to `master`. Don't push or merge unless asked.
- Use `pnpm` only. Don't use `npm`, `yarn` or `bun`.
- Ask before adding a dependency.
- Never print or commit `.env.local`.
- **This repo is public and some projects are client work.** Never put client names, logos, real screenshots or real data in code, comments, commits, alt text or file names. Use the generic project names in `SPEC.md`.
- Don't invent facts, numbers, testimonials or links.

## Code Standards

- **TypeScript:** strict mode. No `any`, no `@ts-ignore`.
- **Next.js 16, App Router:** use Server Components by default. In the new design only the animation player, contact form and mobile menu need `'use client'`.
- **Rendering:** pages are statically rendered at build time. There is no static export (`output: 'export'`), because a CMS that needs a server may be added later. Don't install a CMS or database now.
- **Styling:** Tailwind CSS 4 utilities with the `cn` helper. Use theme tokens by name, not raw hex. Keep custom CSS in `globals.css`.
- **Animation:** plain CSS keyframes. Animate only `transform`, `opacity` and SVG `stroke-dashoffset`. Don't use `motion` in new code; it goes once the old components are gone.
- **Content:** kept as plain data, apart from components. Components never import content files; the page calls the functions in `src/lib/content.ts` and passes data down as props.

The colours, type, layout and "don't use" list are in `SPEC.md`.

## Current State

Phases 1 (setup), 2 (foundation) and 3 (static page) are done. Every section is built, and each drawing shows its finished frame. Still to come:

- The other seven animations (Phase 4). `ScenePlayer` works and EcoGrade is animated. Each remaining drawing needs its keyframes in `globals.css` and `isAnimated` in `src/components/scenes/index.ts`; remove that flag once all eight are done.
- Sending the contact form (Phase 5). Its button does nothing yet.

How the drawings work:

- Each file in `src/components/scenes/` has a full version and a compact one. `Scene` picks by the width of its container, not the screen.
- `Anim` marks a moving part. It sets a class such as `anim-rise` plus `--delay`, `--duration` and `--from`; the motion is in `globals.css`.
- `src/components/scenes/index.ts` matches drawings to projects by `id` and sets their placement.
- A project with no drawing shows its `image`, or just its text on the block colour.

The old design's components, `src/config/`, `src/types/index.ts` and the lower part of `globals.css` are unused by the page but stay until Phase 6. Don't import from them or extend them. `eslint.config.mjs` has temporary exceptions for two of the old files; remove those with the files.

When adding a `--text-*` size to `globals.css`, add its name to `src/lib/utils.ts` too, or `cn()` will treat it as a colour.

## Checks

After each phase:

1. Run `pnpm lint` and `pnpm build`. The build output should list `/` as static.
2. Look at the page in a browser at 390px and 1440px.
3. Make small commits with clear messages.

Don't submit the contact form to the live service without asking.

## Trust

If this file conflicts with the actual config, scripts or lockfile, trust those and update this file.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
