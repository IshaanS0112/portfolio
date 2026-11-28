# Ishaan Singh: portfolio

![Portfolio hero](docs/screenshots/01-hero.png)

Personal site, Apple-style: black and light-grey bands, one blue accent, and scroll-driven storytelling.

- **Hero:** a pinned scroll. The name fades, an illustrated me (headphones on, music notes, head nodding) slides aside, and the intro lights up word by word. The "Now playing" pill pauses the animation.
- **Work:** a role switcher (Backend, AI, ML, Product, Cloud & DevOps) reframes every project for that role. Vertical scroll drives a horizontal project rail, and clicking a card expands it into a detail sheet. `/?role=ml#work` and similar links open straight into a role view.
- **Case studies:** `/work/<slug>` for each of the 11 projects, with measured numbers, what's inside, and what was real versus simulated.
- **Also:** ⌘K command palette, live "recently shipped" repos from the GitHub API (cached hourly), and `prefers-reduced-motion` support throughout.

Every number on the site comes from the projects' own measured results.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind CSS v4 · Motion · cmdk · simple-icons

## Run it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build
```

## Where things live

| Path | What |
|---|---|
| `src/content/projects.ts` | Projects, claims, metrics, and the per-role framing |
| `src/content/roles.ts` | The five role lenses and their project order |
| `src/content/site.ts` | Profile, experience, open source, leadership |
| `src/content/avatar.ts` | The illustrated avatar, generated from [IshaanS0112/IshaanS0112](https://github.com/IshaanS0112/IshaanS0112) `scripts/avatar.mjs` |
| `src/components/hero-scroll.tsx` | Pinned scroll hero |
| `src/components/explorer.tsx` | Role switcher, horizontal rail, click-to-expand detail |
| `DESIGN.md` | Design decisions and their history |

## Deploy

Import the repo at [vercel.com/new](https://vercel.com/new). The framework is detected automatically. Optionally set `GITHUB_TOKEN` to raise the GitHub API rate limit for the activity section.
