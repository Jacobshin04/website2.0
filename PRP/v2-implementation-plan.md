# Implementation Plan — website2.0 v2 Sample Build

**Companion to:** [v2-migration.md](./v2-migration.md) (PRP/spec)
**Owner:** Jacob Shin
**Last updated:** 2026-05-19
**Status:** plan — awaiting go to execute

---

## Goal

Ship a working **single-page Vercel/Netlify preview** of the redesigned portfolio so Jacob can scroll/feel it before committing to the full migration. Scope is intentionally small: hero + about + numbers row + one project card. No production routing, no project detail pages, no resume/contact section in the sample.

If the sample is approved → promote to root in a follow-up plan.
If the sample feels wrong → fall back to "simple hero + Typing Animation" without Hero Parallax.

---

## Locked spec (from PRP/v2-migration.md)

| Item | Choice |
|---|---|
| Stack | Next.js 16 + TS + Tailwind 4 + shadcn/ui + Aceternity UI + Magic UI + Framer Motion |
| Mode | Light only |
| Palette | D — Berkeley Daylight (`#FFFCF5` base, `#FDB515` gold, `#003262` Berkeley blue, `#16A34A` highlight) |
| Hero | Aceternity Hero Parallax with **12** images (Path B — 5 reused + 4 new-project placeholders + 3 contextual tiles) |
| Fallback | If Parallax with 9 looks sparse → swap to simple hero + Typing Animation |
| Sample location | `sample-v2/` subdirectory inside this repo (does not affect live Netlify site) |
| Package manager | npm (pnpm/corepack broken on this machine) |

---

## File structure (target)

```
website2.0/
├── PRP/
│   ├── v2-migration.md            (existing spec)
│   └── v2-implementation-plan.md  (this file)
├── sample-v2/                     (new — sample app)
│   ├── package.json
│   ├── next.config.ts
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── components.json            (shadcn config)
│   ├── public/
│   │   └── projects/              (9 project screenshots, copied from ../assets/img/project + placeholders)
│   └── src/
│       ├── app/
│       │   ├── layout.tsx
│       │   ├── page.tsx           (single page composing all sections)
│       │   └── globals.css
│       ├── components/
│       │   ├── ui/                (shadcn primitives — button, etc.)
│       │   ├── hero-parallax.tsx  (Aceternity, copy-pasted source)
│       │   ├── bento-grid.tsx     (Magic UI)
│       │   ├── number-ticker.tsx  (Magic UI)
│       │   ├── border-beam.tsx    (Magic UI)
│       │   └── magic-card.tsx     (Magic UI)
│       └── lib/
│           ├── utils.ts           (shadcn cn helper)
│           └── data.ts            (project list, stats, copy)
├── index.html                     (existing, untouched)
├── assets/                        (existing, untouched)
└── projects/                      (existing, untouched)
```

Current Netlify deploy serves from repo root → `index.html`. `sample-v2/` is invisible to that deploy.

---

## Phases & eng cost

### Phase 1 — Scaffold & deps (~15 min)
- `npx create-next-app@latest sample-v2 --typescript --tailwind --app --src-dir --import-alias "@/*" --turbopack --no-eslint --use-npm`
- `cd sample-v2`
- Init shadcn: `npx shadcn@latest init` (choose default style, base color = stone, CSS variables)
- Install deps: `npm i framer-motion lucide-react clsx tailwind-merge`
- Verify dev server runs: `npm run dev` → http://localhost:3000

### Phase 2 — Theme (Palette D) (~10 min)
- Edit `src/app/globals.css` — set CSS vars:
  - `--background: 36 100% 98%` (`#FFFCF5`)
  - `--foreground: 222 47% 11%` (`#0F172A`)
  - `--primary: 43 98% 53%` (`#FDB515`)
  - `--secondary: 213 100% 19%` (`#003262`)
  - `--accent: 142 71% 45%` (`#16A34A`)
  - `--border: 41 47% 86%` (`#E8E0CD`)
- Update `tailwind.config.ts` to expose these as theme tokens
- Set font: Geist (Next.js default) + Geist Mono for stats/code

### Phase 3 — Copy Aceternity Hero Parallax (~15 min)
- Aceternity components are MIT-licensed copy-paste. No package install.
- Copy `hero-parallax.tsx` source from https://ui.aceternity.com/components/hero-parallax into `src/components/`
- Verify `useScroll`, `useTransform`, `useSpring` imports from `framer-motion`

### Phase 4 — Image assets (~15 min)
- Copy 5 existing screenshots from `../assets/img/project/` into `sample-v2/public/projects/`:
  - TrashToTreasures.jpg, WindowShop.png, ArabicLearningApp.jpg, Cryptography.jpg, 1a1b.jpg
- Generate 7 placeholder tiles (SVG, rendered inline as React components — no PNG step):
  - 4 project tiles: TabNote, TabSnap, CrowdTier, GitLit (gradient + project name)
  - 3 contextual tiles:
    - "Curious Cardinals · Software Engineer" (CC red gradient)
    - "UC Berkeley CS · '26" (Berkeley gold/blue gradient)
    - "Currently shipping: Ops Dashboard" (amber gradient + pulse dot)
- Hero Parallax receives 12 entries (3 rows × 4) for full parallax effect with no sparse rows

### Phase 5 — Build page composition (~30 min)
- `src/lib/data.ts`: export `projects` array (9 entries: title, thumbnail, link) + `stats` array (4 entries: label, value, suffix)
- `src/app/page.tsx`:
  1. `<HeroParallax products={projects} />` — name + tagline rendered inside Hero Parallax's header slot
  2. `<section>` — About bento (1 tile: "Currently building Ops Dashboard at CC" with Border Beam)
  3. `<section>` — Number Ticker row (4 stats)
  4. `<section>` — One project card (TabNote) using Magic Card with mouse-follow glow
  5. Minimal footer with name + year

### Phase 6 — Install Magic UI components (~10 min)
- Magic UI uses shadcn-style copy: `npx shadcn@latest add "https://magicui.design/r/border-beam.json"`
- Repeat for: `number-ticker`, `magic-card`, `bento-grid`
- Verify each renders

### Phase 7 — Polish & sanity check (~10 min)
- Mobile responsive check (Hero Parallax collapses on small screens — verify)
- Lighthouse quick run
- Fix any TypeScript errors

### Phase 8 — Deploy preview (~10 min)
- Option A: Deploy `sample-v2/` to Vercel (`npx vercel`) → get preview URL
- Option B: Run locally and screenshot for Jacob
- Jacob reviews → approves/rejects → next plan

**Total estimated time: ~1.5–2 hours**

---

## Risks & mitigations

| Risk | Likelihood | Mitigation |
|---|---|---|
| `create-next-app` fails non-interactively with Next 16 flags | Medium | Fall back to interactive mode and accept prompts |
| Hero Parallax with 9 images looks sparse | Medium-high | Fallback already specified — swap to simple hero + Typing Animation |
| Aceternity component imports fail (Next 16 + React 19 compat) | Low | Aceternity updated for React 19; Magic UI confirmed compat |
| Tailwind 4 syntax differs from v3 examples in Aceternity/Magic UI docs | Medium | Most components use utility classes that work in both; arbitrary values need slight syntax adjustment |
| Placeholder gradient tiles look amateurish | Medium | Use clean SVG with subtle gradient + project name in Geist. Better to ship sample with placeholders than block on screenshots. |
| Old project screenshots (1a1b, Cryptography) look dated next to placeholder modern tiles | Low | Acceptable for sample. Real screenshots needed for promotion. |

---

## Out of scope for this sample

- Experience timeline section
- Education section
- Skills/marquee section
- Resume CTA
- Contact section
- Project detail pages (`/projects/[slug]`)
- Real screenshots for TabNote/TabSnap/CrowdTier/GitLit (placeholder OK)
- Domain / DNS migration
- Analytics
- Sitemap / robots / OG image
- Dark/light toggle (light-only locked)

All of the above happens in a follow-up plan **after sample approval**.

---

## Acceptance criteria

Sample is "good" if:

1. ✅ Hero Parallax renders smoothly on desktop (60fps scroll)
2. ✅ Palette D feels right — warm cream base reads as premium, gold/navy accents pop
3. ✅ "Currently building" tile + Border Beam is eye-catching but not distracting
4. ✅ Number Ticker animates on scroll-into-view
5. ✅ One project card hover effect works (Magic Card glow follows cursor)
6. ✅ Mobile layout doesn't break (parallax collapses gracefully)
7. ✅ Page loads in <2s on local dev

Sample is "wrong, fall back" if:
- ❌ Hero Parallax with 9 looks sparse / end-of-row visible too early → swap to simple hero + Typing Animation
- ❌ Palette D feels too pale/washed out → consider darkening base to `#F5F1E8`
- ❌ Berkeley gold feels too "school spirit" not "professional" → swap to amber `#F59E0B`

---

## Decisions still open (not blocking sample)

These get resolved during the sample build based on what feels right; lock in follow-up plan:

- Font final pick (Geist vs Inter vs DM Sans)
- Project card hover style (Magic Card / 3D tilt / Border Beam only)
- Numbers row content (which 4 stats — `4,537 rows backfilled` is the leading candidate)
- Whether to add Typing Animation to hero subtitle regardless of fallback

---

## Approval needed before execute

Reply with:
- **"go plan"** → execute phases 1–8 as written
- **"go but X"** → execute with adjustment X
- **"replan Y"** → revise the plan first

I will not start `create-next-app` until I get the go.
