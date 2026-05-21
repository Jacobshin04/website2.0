# PRP — jacobshindev.netlify.app v2

**Goal:** Migrate from static Bootstrap/jQuery site → Next.js 16 + Tailwind 4 + shadcn/ui + Aceternity + Magic UI. **Notion / Brilliant.org aesthetic** — bright, premium, modern, friendly-but-technical.

**Owner:** Jacob Shin
**Status:** spec — palette + background not yet locked
**Last updated:** 2026-05-18

---

## Locked decisions

| # | Decision | Choice |
|---|---|---|
| 1 | Stack | Next.js 16 + TS + Tailwind 4 + shadcn/ui + Aceternity UI + Magic UI + Framer Motion |
| 2 | Repo strategy | Wipe `index.html` + vendor folder, init Next.js in same repo, preserve git history |
| 3 | Hosting | Netlify (supports Next.js — no migration needed) |
| 4 | **Mode** | **Light only** (warm off-white / cream base, vibrant accents) |
| 5 | Aesthetic anchor | Notion + Brilliant.org — premium, generous whitespace, soft borders, vibrant-but-restrained accents |

---

## Aesthetic reference

| Reference | What we're borrowing |
|---|---|
| [notion.so](https://notion.so) | Generous whitespace, subtle dividers, geometric sans, emoji/icon accents, soft drop shadows |
| [brilliant.org](https://brilliant.org) | Cream-warm base, vibrant accent colors, animated illustrations, glassy cards |
| [linear.app](https://linear.app) (light pages) | Sharp typography, precision layout |
| [vercel.com/templates](https://vercel.com/templates) | Modern Next.js component composition |

---

## Tradeoffs of going light mode

**Gained**
- Distinctive: ~90% of SWE portfolios are dark → light stands out
- Stronger edtech-mission match (Notion-for-students, Brilliant feel)
- Reads better in screenshots / link previews / mobile share cards

**Lost (components that won't work on light)**
- Spotlight (needs dark)
- Particles (needs dark)
- Meteors (needs dark)
- Background Beams + Beams w/ Collision (need dark)
- Lamp Effect (needs dark)
- Vortex (needs dark)

**Still works (we use these)**
- Aurora (soft pastel mode), Background Gradient Animation, Dot Pattern, Grid Pattern, Wavy Background, Ripple, Hero Highlight, Border Beam, Magic Card, Bento Grid, Number Ticker, Marquee, Animated Tooltip, 3D Card, Animated Beam, Globe, Retro Grid, Shimmer Button, Rainbow Button, Typing Animation, Dock, Timeline

---

## Palette options — pick one (all light-mode)

> Color pills render inline.

### Palette A — Cream Premium (Notion-ish)
<img height="16" src="https://placehold.co/16x16/FAFAF7/FAFAF7.png" alt="base" /> `#FAFAF7` Base — warm off-white
<img height="16" src="https://placehold.co/16x16/FFFFFF/FFFFFF.png" alt="surface" /> `#FFFFFF` Surface — white cards
<img height="16" src="https://placehold.co/16x16/E8E5E0/E8E5E0.png" alt="border" /> `#E8E5E0` Border — warm gray
<img height="16" src="https://placehold.co/16x16/1A1A1A/1A1A1A.png" alt="text" /> `#1A1A1A` Text primary
<img height="16" src="https://placehold.co/16x16/6B7280/6B7280.png" alt="muted" /> `#6B7280` Text muted
<img height="16" src="https://placehold.co/16x16/F59E0B/F59E0B.png" alt="amber" /> `#F59E0B` Accent — amber (primary CTA)
<img height="16" src="https://placehold.co/16x16/FB7185/FB7185.png" alt="coral" /> `#FB7185` Accent — coral (highlights)
<img height="16" src="https://placehold.co/16x16/5B5BD6/5B5BD6.png" alt="indigo" /> `#5B5BD6` Accent — indigo (links)

**Feel:** Notion-warm base, friendly-modern. Best edtech narrative fit.

---

### Palette B — Brilliant Bright
<img height="16" src="https://placehold.co/16x16/FBF9F4/FBF9F4.png" alt="base" /> `#FBF9F4` Base — cream
<img height="16" src="https://placehold.co/16x16/FFFFFF/FFFFFF.png" alt="surface" /> `#FFFFFF` Surface
<img height="16" src="https://placehold.co/16x16/E5E0D5/E5E0D5.png" alt="border" /> `#E5E0D5` Border
<img height="16" src="https://placehold.co/16x16/0F172A/0F172A.png" alt="text" /> `#0F172A` Text primary — near-black
<img height="16" src="https://placehold.co/16x16/64748B/64748B.png" alt="muted" /> `#64748B` Text muted
<img height="16" src="https://placehold.co/16x16/2563EB/2563EB.png" alt="blue" /> `#2563EB` Accent — electric blue (primary)
<img height="16" src="https://placehold.co/16x16/16A34A/16A34A.png" alt="green" /> `#16A34A` Accent — green (success / live)
<img height="16" src="https://placehold.co/16x16/DC2626/DC2626.png" alt="red" /> `#DC2626` Accent — red (highlights, sparingly)
<img height="16" src="https://placehold.co/16x16/9333EA/9333EA.png" alt="purple" /> `#9333EA` Accent — purple (tertiary)

**Feel:** Brilliant.org-style multi-accent. Most playful + vibrant of the four. Risk: too many accents if not disciplined.

---

### Palette C — Curious Cardinals Soft
<img height="16" src="https://placehold.co/16x16/FEF7F0/FEF7F0.png" alt="base" /> `#FEF7F0` Base — warm cream
<img height="16" src="https://placehold.co/16x16/FFFFFF/FFFFFF.png" alt="surface" /> `#FFFFFF` Surface
<img height="16" src="https://placehold.co/16x16/F3E8DD/F3E8DD.png" alt="border" /> `#F3E8DD` Border
<img height="16" src="https://placehold.co/16x16/1F2937/1F2937.png" alt="text" /> `#1F2937` Text primary
<img height="16" src="https://placehold.co/16x16/6B7280/6B7280.png" alt="muted" /> `#6B7280` Text muted
<img height="16" src="https://placehold.co/16x16/E5484D/E5484D.png" alt="cardinal" /> `#E5484D` Accent — cardinal red (CC brand)
<img height="16" src="https://placehold.co/16x16/F59E0B/F59E0B.png" alt="amber" /> `#F59E0B` Accent — amber
<img height="16" src="https://placehold.co/16x16/0EA5E9/0EA5E9.png" alt="sky" /> `#0EA5E9` Accent — sky blue

**Feel:** Mission-aligned with CC. Signals "I belong here." Slightly riskier if you change jobs.

---

### Palette D — Berkeley Daylight
<img height="16" src="https://placehold.co/16x16/FFFCF5/FFFCF5.png" alt="base" /> `#FFFCF5` Base — warm off-white
<img height="16" src="https://placehold.co/16x16/FFFFFF/FFFFFF.png" alt="surface" /> `#FFFFFF` Surface
<img height="16" src="https://placehold.co/16x16/E8E0CD/E8E0CD.png" alt="border" /> `#E8E0CD` Border
<img height="16" src="https://placehold.co/16x16/0F172A/0F172A.png" alt="text" /> `#0F172A` Text primary
<img height="16" src="https://placehold.co/16x16/475569/475569.png" alt="muted" /> `#475569` Text muted
<img height="16" src="https://placehold.co/16x16/FDB515/FDB515.png" alt="gold" /> `#FDB515` Accent — California Gold (current site uses this)
<img height="16" src="https://placehold.co/16x16/003262/003262.png" alt="berkeley" /> `#003262` Accent — Berkeley Blue
<img height="16" src="https://placehold.co/16x16/16A34A/16A34A.png" alt="green" /> `#16A34A` Accent — green (highlight)

**Feel:** Alma mater nod, continuity with current site's gold. Most classic of the four.

---

## Background options — pick one (light-mode compatible)

| # | Component | Library | Preview | Vibe | Best palette |
|---|---|---|---|---|---|
| 1 | **Background Gradient Animation** (pastel) | Aceternity | https://ui.aceternity.com/components/background-gradient-animation | Soft drifting pastel blobs | A, C |
| 2 | **Aurora Background** (soft) | Aceternity | https://ui.aceternity.com/components/aurora-background | Pastel aurora sweep, very soft | A, B |
| 3 | **Wavy Background** (pastel) | Aceternity | https://ui.aceternity.com/components/wavy-background | Organic pastel waves | A, C |
| 4 | **Hero Highlight** | Aceternity | https://ui.aceternity.com/components/hero-highlight | Subtle highlight on key text, otherwise clean | B, D |
| 5 | **Hero Parallax** | Aceternity | https://ui.aceternity.com/components/hero-parallax | Scroll-driven image grid (use your project screenshots) | A, D |
| 6 | **Dot Pattern** | Magic UI | https://magicui.design/docs/components/dot-pattern | Very subtle dot grid (Notion-style background) | A, B, D |
| 7 | **Grid Pattern** | Magic UI | https://magicui.design/docs/components/grid-pattern | Subtle line grid (sharper than Dot) | B, D |
| 8 | **Animated Grid Pattern** | Magic UI | https://magicui.design/docs/components/animated-grid-pattern | Grid with moving cells | B, D |
| 9 | **Ripple** | Magic UI | https://magicui.design/docs/components/ripple | Concentric circles pulse from center | C, D |
| 10 | **Andy Bell noise gradient** | Custom CSS | n/a (~30 LOC) | Notion's actual technique — soft noise + radial gradient | A |
| 11 | **Soft mesh gradient blob** | Custom CSS | n/a (~50 LOC) | Brilliant.org-style amorphous color blob in corner | B, C |
| 12 | **Pure clean — no hero bg** | n/a | n/a | Notion-purest. Let typography + a single accent shape carry. | A, D |

### My picks per palette
- **Palette A (Cream Premium)** → #10 Andy Bell noise gradient (most Notion-faithful), or #1 Background Gradient Animation
- **Palette B (Brilliant Bright)** → #11 Soft mesh gradient blob (Brilliant.org-style), or #4 Hero Highlight
- **Palette C (CC Soft)** → #1 Background Gradient Animation (cardinal-red + amber blobs)
- **Palette D (Berkeley Daylight)** → #6 Dot Pattern + #4 Hero Highlight combo (clean + scholarly)

---

## What I need from you

1. **Palette:** A / B / C / D
2. **Background:** 1–12 (or "go with your pick for this palette")

Once locked → Vercel preview sample (hero + bento tile + number ticker + one project card) in ~50 min.

---

## Open decisions (resolve later, not blocking sample)

- Font (Geist / Inter / DM Sans / mix)
- Project card style (3D tilt / hover spotlight / Magic Card glow)
- Experience layout (Timeline / Animated Beam / stacked blocks)
- Numbers row (which 4 stats to feature)
- Project detail pages (port old / link to GitHub / drop / new MDX for top 2)
- Footer flourish (Retro Grid / Globe / both / neither)
- Domain (keep `jacobshindev.netlify.app` / buy `jacobshin.dev`)
