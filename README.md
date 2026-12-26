# Personal Portfolio

My portfolio as a software engineer: projects, experience, certifications and a contact form.

A redesign is in progress on the `redesign` branch. The code still shows the old design until the new sections land.

## Tech Stack

- Next.js 16 (App Router) and React 19
- TypeScript
- Tailwind CSS 4
- lucide-react
- Web3Forms for the contact form
- pnpm
- Vercel

The old components also use `motion`, which will be removed with them.

## Getting Started

Requires Node.js 20.9 or later and pnpm.

```bash
pnpm install
pnpm dev       # development server
pnpm build     # production build
pnpm start     # serve the production build
pnpm lint      # ESLint
```

The contact form needs a Web3Forms access key in `.env.local`:

```bash
NEXT_PUBLIC_WEB3FORM_KEY=your-access-key
```

## Project Structure

```text
src/
├── app/            # Layout, page and global styles
├── components/
│   ├── layout/     # Navigation
│   ├── sections/   # Page sections
│   └── ui/         # Shared UI
├── config/         # Site content (moves to src/content in the redesign)
├── lib/            # Utilities
└── types/          # TypeScript types
```

The page is statically rendered at build time.

## More

- `SPEC.md`: design, page structure and quality bar
- `AGENTS.md`: development standards and current state
- `REDESIGN_PROMPT.md`: the redesign brief and its phases
