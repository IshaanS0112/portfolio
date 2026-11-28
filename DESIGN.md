# Portfolio design spec

Theme: **Graphite** (house design system, dark only). One accent: lime `#C6F432`, kept to ~5% of the screen.

## What the research said

Pulled the DESIGN.md files for 84 company sites from VoltAgent/awesome-design-md and read the developer-tool ones closely (Linear, Vercel, Raycast, Resend, Warp, Cursor). They agree on:

1. One dark canvas, with depth from a 3–4 step surface ladder and 1px hairlines. No drop shadows.
2. One chromatic accent, used only on the brand mark, primary CTA, focus ring and the one highlighted thing.
3. Display type uses tight negative tracking. Mono for labels, numbers and metadata.
4. **The product is the hero.** Real UI screenshots do the selling; the chrome stays out of the way.
5. One signature motif per page, used once (Raycast's stripe band, Resend's serif headline).
6. Keyboard-first touches (keycaps, a command palette) mark a site as made by and for engineers.

Top dev portfolios (Brittany Chiang, Lee Robinson, Rauno, Emil Kowalski) add: a short claim as the first read, scannable work entries with real numbers, small interactions done well (cursor spotlight, hover states) rather than many effects.

## Applied here

- First read: the claim "I build systems where the numbers have to hold up."
- Signature motif (used once): the hero particle field. Dots sit on a grid and scatter away from the cursor, then settle back. It's a small nod to AquaSPH. Turned off under `prefers-reduced-motion`.
- ⌘K command palette: jump to any project, copy email, open GitHub/LinkedIn.
- Project cards: real screenshots in a 1px frame. A cursor spotlight follows the pointer on the card border.
- Every number on the site comes from the repos' own measured results (defence sheets, 7–11 Nov 2026). Nothing invented.
- Sections are numbered (`01 Work`, `02 Experience`…) with mono label ticks.
- Live GitHub activity is fetched at build time and revalidated hourly.

## Tokens

See `src/app/globals.css`. Spacing uses the 4px scale; radius is 6px for controls and 10px for cards.

## v2 (28 Nov 2026): more colour and motion, at Ishaan's request

The house rule of one accent is relaxed on purpose. Each role lens owns a colour, and choosing a lens swaps the site accent (`setAccent` in `motion-bits.tsx`):

| Role | Colour |
|---|---|
| Backend | `#C6F432` lime (default) |
| AI | `#B794F6` violet |
| ML | `#3CC8B4` teal |
| Product | `#FBBF24` amber |
| Cloud & DevOps | `#60A5FA` blue |

Additions: Unbounded display name with letter rise-in (hover paints a letter); a typed "I build …" line in role colours; a rotating dot globe banded in the five colours that tilts toward the cursor; a brand-coloured skills marquee; count-up numbers; scroll reveals; card tilt; a pulsing "open to work" pill. Every animation respects `prefers-reduced-motion`.

## v3 (28 Nov 2026): Apple-style, at Ishaan's request

Replaces v2's colour layer. The palette is now Apple-like: black with #F5F5F7 light bands, grey text, and one blue accent (#2997FF). Display type is Geist Bold with tight tracking.
- **Hero:** a 260vh pinned scroll. The name fades, the illustrated avatar (generated from the profile repo's `scripts/avatar.mjs`) slides aside, and the story lights up word by word.
- **Now playing pill:** pauses the avatar's head-bob and music notes. No audio plays.
- **Work:** an Apple-style segmented role switcher above a pinned horizontal rail driven by vertical scroll. Clicking a card expands it into a shared-layout detail sheet (Esc or the backdrop closes it).
- **VIGIL:** the screenshot opens from an inset clip-path as you scroll into it.
- **Toolbox:** icons stay grey until hovered, then take their brand colour.
