# Personal Portfolio

My portfolio as a software engineer: projects, experience, certifications and a contact form.

A redesign is in progress on the `redesign` branch. The new page is built; removing the old code and final checks are next.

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

Set the same variable in Vercel. It is read at build time, so redeploy after changing it.

## Project Structure

```text
src/
├── app/            # Layout, page and global styles
├── components/
│   ├── layout/     # Nav, mobile menu and footer
│   ├── scenes/     # Project drawings
│   ├── sections/   # Page sections
│   └── ui/         # Shared UI
├── content/        # Site content as plain data
├── lib/            # Content functions and utilities
└── types/          # TypeScript types
```

To change text on the site, edit the files in `src/content/`. The page reads them through `src/lib/content.ts`.

The old design's components and `src/config/` are still in the repo and will be removed at the end of the redesign.

The page is statically rendered at build time.

## More

- `SPEC.md`: design, page structure and quality bar
- `AGENTS.md`: development standards and current state
- `REDESIGN_PROMPT.md`: the redesign brief and its phases
