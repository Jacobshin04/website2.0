# Handoff — Sample v2 build complete

**Date:** 2026-05-19 (overnight build)
**Status:** ✅ Sample-v2 feature-complete, build clean, dev server live
**URL to review:** http://localhost:3737 (background dev server still running)
**Production build:** passes (`npm run build` ✓)

---

## TL;DR

All 15 sections + Snapshots photo gallery built from PRP/section-overview.md picks. Single-page Next.js app at `sample-v2/`. Type-checks and production-builds clean. Ready for visual review and promotion-to-root decision.

### Iteration 2 (post first review)
- TabNote real screenshot wired in (`/projects/tabnote.png` ← `assets/img/tabNote.png`)
- Globe rewritten using **cobe** (4KB WebGL, replaces react-globe.gl which wasn't rendering)
- Skills section replaced — Bento Grid → clean 3-column categorized pill list with category headers, item counts, and gold pills for CC-used tools
- New **Snapshots / Off the clock** section added — 6-tile photo grid. Drop photos at `public/photos/1.jpg`–`6.jpg`
- Content text passed audit — tightened About, Currently-shipping description, project descriptions, stats header, tech section header, education badge ("Class of 2026" instead of "Just graduated"), globe instructions ("Drag to spin")

---

## What got built (in scroll order)

| # | Section | Component | Notes |
|---|---|---|---|
| 1 | Hero Parallax | Aceternity Hero Parallax | 12 tiles — 5 real + 7 stylized SVG (4 project + 3 contextual) |
| 2 | Typing subtitle | react-type-animation | Cycles 5 old Typed.js strings — **needs review** |
| 3 | Social row | Magic UI Dock | GitHub / LinkedIn / Email with hover tints |
| 4 | About paragraph | plain card | Backend + AI-leverage paragraph + tech chips |
| 5 | Currently shipping | Border Beam (gold→navy) | Pulse dot + Ops Dashboard description |
| 6 | Stats | Number Ticker × 4 | 4,537 / 34 / 200+ / 42, Berkeley navy numerals |
| 7 | Tech stack | Magic UI Marquee × 2 | Two opposite-direction infinite rows, fade gradients on edges |
| 8 | Featured project | Magic Card | TabNote with live URL https://tabnote-music.vercel.app/ |
| 9 | Projects grid | Aceternity Card Hover Effect | 9 cards, cursor-spotlight hover, gold border on active |
| 10 | Experience Timeline | Aceternity Timeline | 4 roles, gold pin head, sticky dates, → bullet arrows |
| 11 | Education | Custom split layout | Berkeley featured 2/3 with "'26" big numeral + 6 courses; Fullerton 1/3 secondary |
| 12 | Skills | Magic UI Bento Grid | 3 tiles — Languages/DBs (wide), Frameworks (narrow), Tools (narrow). Gold pills mark CC-used. |
| 13 | Resume CTA | Magic UI Shimmer Button | Navy bg + gold shimmer, links to existing Drive PDF |
| 14 | Contact | plain card | 2 emails + phone + LinkedIn/GitHub pills |
| 15 | World Globe | react-globe.gl | 5 city pins (gold, lived) + 21 country pins (navy, visited). Auto-rotating. |

---

## Files created/edited this session

### PRP docs (`/Users/curiouscardinals/website2.0/PRP/`)
- `v2-migration.md` — original spec (palette + bg picks)
- `v2-implementation-plan.md` — phased build plan
- `section-overview.md` — section-by-section component picks (with ✅ PICKED markers)
- `content.md` — single source of truth for all copy / dates / links / numbers
- `handoff.md` — **this file**

### Code (`/Users/curiouscardinals/website2.0/sample-v2/`)
- `src/app/page.tsx` — entire composition (15 sections)
- `src/app/layout.tsx` — root layout + Geist fonts + metadata
- `src/app/globals.css` — Palette D tokens + Tailwind theme
- `src/components/hero-parallax.tsx` — name + TypeAnimation + Dock + parallax tiles
- `src/components/ui/` — shadcn primitives + Magic UI + Aceternity copies
  - border-beam, number-ticker, magic-card, dock, marquee, bento-grid, shimmer-button, animated-beam (all Magic UI)
  - timeline.tsx (Aceternity-style, custom)
  - card-hover-effect.tsx (Aceternity-style, custom)
  - world-globe.tsx (react-globe.gl wrapper, custom)
- `src/lib/data.ts` — products, stats, projectCards, roles, skills, education, techStack
- `src/lib/countries.ts` — 5 lived city pins + 21 country pins with lat/lng
- `public/projects/` — 5 reused + 3 new real PNGs + 7 SVG placeholders

### Assets
- Real screenshots copied into `public/projects/`:
  - `crowdtier.png` ← from `assets/crowdTier.png`
  - `tabsnap.png` ← from `assets/tapSnap.png`
  - `gitlit.png` ← from `Desktop/Screenshot 2026-05-17 at 7.11.53 PM.png`
- Still SVG placeholder: **TabNote** (no real screenshot found in assets/Downloads/Desktop — see [Things needing review](#things-needing-review))

---

## How to view

Dev server is **still running** in background.

```bash
# Already live — just open browser
open http://localhost:3737

# If port is taken / server died:
cd /Users/curiouscardinals/website2.0/sample-v2
npm run dev -- --port 3737
```

Production preview:
```bash
cd /Users/curiouscardinals/website2.0/sample-v2
npm run build && npm run start
```

---

## Decisions still open

These weren't decided in PRP/section-overview.md and aren't blocking visual review:

### 1. Font
Currently **Geist + Geist Mono** (Next.js defaults, looks clean). Alternatives if it doesn't feel right:
- **Inter** — most ubiquitous, very neutral
- **DM Sans** — slightly warmer, more rounded
- **Geist + JetBrains Mono** — mix sans + better mono

### 2. Hosting
- Keep **Netlify** (currently configured) — works fine with Next.js
- Move to **Vercel** — slightly nicer for Next.js (built-in Image, Analytics, faster builds)
- Recommendation: **stay on Netlify** unless you want Vercel Analytics

### 3. Domain
- Keep `jacobshindev.netlify.app`
- Buy `jacobshin.dev` (~$12/yr at Namecheap/Porkbun)
- Recommendation: **buy `jacobshin.dev`** before resumes go out — much better link in apps

### 4. Analytics
Currently no analytics on sample-v2. Options:
- Restore Google Analytics (current site uses `G-6G0NJ1639F`) — adds a script tag
- Vercel Analytics — only if hosting on Vercel
- Plausible (~$9/mo) — privacy-friendly, used by dev portfolios
- **Drop entirely** for a personal portfolio
- Recommendation: GA back for continuity OR drop for simplicity

### 5. Hero typing strings (highest impact open item)
Currently rendering the old Typed.js identity strings:
- Software Engineer
- Web Developer
- Critical Thinker
- Team Player
- Continuous Learner

These read as 2024-era resume clichés. See `PRP/section-overview.md → Review later` for replacement candidates.

### 6. SEO / OG image
- `metadata` in `layout.tsx` has title + description but no OG image
- The current site has one at `examples/preview.JPG`
- Recommendation: generate a new OG image from the v2 hero, ~1200x630 PNG

### 7. Promotion to root
Sample lives at `sample-v2/`. Once approved:
- Move `sample-v2/*` to repo root
- Delete `index.html`, `assets/vendor/`, `assets/js/`, `projects/` (old static)
- Keep `assets/img/project/` for now or relocate to `public/projects/`
- Netlify pickup should be automatic (Next.js detection)

---

## Things needing review

### Visual judgment calls I made (verify on http://localhost:3737)

1. **TabNote screenshot is still SVG placeholder.** No real screenshot was found in assets or downloads. Either drop one in `sample-v2/public/projects/tabnote.png` and update `src/lib/data.ts` (line ~22), or accept the gradient placeholder.

2. **Bento Card minor visual issue.** The Magic UI Bento default shows an Icon at the bottom-left with a CTA arrow. I passed Tabler icons (`IconCode / IconBox / IconTool`) for the three categories. May feel awkward — if so, we can custom-render bento tiles instead of using the default `BentoCard` component (~20 min change).

3. **Globe atmosphere is gold (`#FDB515`).** Matches Palette D. If it competes too much with the hero, easy swap to navy or no atmosphere.

4. **Globe earth texture uses unpkg CDN.** `//unpkg.com/three-globe/example/img/earth-day.jpg` — fine for sample, but for production we should self-host the texture (~1MB) in `public/` to avoid external dependency. Same for `earth-topology.png`.

5. **Country count caveat.** The Been app shows "Asia 14#" in image 2, but image 1 also lists UAE + Vietnam at the top of what appears to be Asia. I assumed those are part of Asia (making 16 Asia + UK/England/Wales as one + 5 other Europe + 3 NA = 21+ unique countries). The total card on the site says **"21 countries"**. If this doesn't match what Been shows you, fix `data.ts → countries` and update the section header in `page.tsx`.

6. **Education "Just graduated" badge.** I added a `"Class of 2026 · Just graduated"` line at the top of Berkeley card. If the connotation is wrong (e.g., still finishing) swap or remove.

7. **Stat number colors.** All four use Berkeley navy `#003262`. If you wanted gold instead, change `text-[var(--berkeley)]` → `text-[var(--gold)]` in `page.tsx` (stats section).

8. **Currently-shipping tile.** Says "Operations Dashboard" with green pulse dot. Adjust the description if not accurate.

9. **About paragraph.** Uses the rewrite from the original spec: "Backend systems, production reliability, and AI as engineering leverage." Verify this is the positioning you want.

10. **Project card descriptions** (section 9) are paraphrased from the original spec. Verify each in `src/lib/data.ts → projectCards`.

### Bugs / open issues

- **Resume link mismatch:** in current `index.html`, the icon and title link to two different Drive PDFs. The sample uses only one (`1MyU...`). Pick the right one and update if needed.
- **lucide-react@1.16.0** is suspiciously old. I haven't actually rendered any lucide icons in the sample (we used Tabler icons + inline SVGs), so this isn't blocking. If you later add lucide icons, upgrade to latest (`^0.x` series).
- **Next.js workspace root warning:** suppressed via `next.config.ts` setting `turbopack.root`. Should be silent now.
- **LCP image warnings** from Next.js for parallax tiles — not blocking, just a perf hint about adding `loading="eager"` to the first-row images.

---

## Sample structure overview

```
sample-v2/
├── package.json          # deps: next 16, react 19, tailwind 4, framer-motion 12, three.js, react-globe.gl
├── next.config.ts        # turbopack.root set
├── tsconfig.json
├── components.json       # shadcn config (stone base)
├── public/
│   └── projects/
│       ├── (real PNGs)   1a1b, ArabicLearningApp, Cryptography, TrashToTreasures, WindowShop,
│       │                 crowdtier, tabsnap, gitlit
│       └── (SVG tiles)   berkeley, cc, crowdtier, gitlit, shipping, tabnote, tabsnap
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx              # 15-section composition (~470 LOC)
    │   └── globals.css           # Palette D + Tailwind theme
    ├── components/
    │   ├── hero-parallax.tsx     # name + TypeAnimation + Dock + tiles
    │   └── ui/
    │       ├── button.tsx        # shadcn
    │       ├── border-beam.tsx   # Magic UI
    │       ├── number-ticker.tsx # Magic UI
    │       ├── magic-card.tsx    # Magic UI
    │       ├── dock.tsx          # Magic UI
    │       ├── marquee.tsx       # Magic UI
    │       ├── bento-grid.tsx    # Magic UI
    │       ├── shimmer-button.tsx# Magic UI
    │       ├── animated-beam.tsx # Magic UI (unused — kept for future timeline beam variant)
    │       ├── timeline.tsx      # Aceternity-style (custom)
    │       ├── card-hover-effect.tsx # Aceternity-style (custom)
    │       └── world-globe.tsx   # react-globe.gl wrapper (custom)
    └── lib/
        ├── utils.ts              # shadcn cn()
        ├── data.ts               # all content typed
        └── countries.ts          # globe pin coords
```

---

## Commands cheatsheet

```bash
cd /Users/curiouscardinals/website2.0/sample-v2

# Dev
npm run dev -- --port 3737

# Production build
npm run build

# Production preview
npm run start

# Type check
npx tsc --noEmit

# Add another Magic UI component
npx shadcn@latest add "https://magicui.design/r/<name>.json"
```

---

## Suggested next session plan

1. **Visual review** (you scroll http://localhost:3737, note what feels off)
2. **Address [things needing review](#things-needing-review)** — likely 2–4 small tweaks
3. **Decide on open decisions** — font, hosting, domain, analytics, typing strings, OG image
4. **TabNote screenshot** — drop in real PNG
5. **Promote to root** — move `sample-v2/*` to repo root, delete old static site, push to Netlify
6. **Update resume PDF** with CC entries
7. **Update LinkedIn / job apps** with new site URL

---

## Open question parked from earlier

**Resume PDF** is still the old one on Google Drive. It doesn't have CC or the 4 new projects. Recommend updating it before sharing the v2 site widely. The Shimmer Button on `/` currently points to the same old PDF.
