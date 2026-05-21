# Section Overview — Component Picks

**Companion to:** [v2-migration.md](./v2-migration.md), [v2-implementation-plan.md](./v2-implementation-plan.md)
**Last updated:** 2026-05-19
**Status:** awaiting picks where multiple options exist

---

## Locked (no decision needed)

| Theme item | Choice |
|---|---|
| Mode | Light, single (no toggle) |
| Palette | D — Berkeley Daylight, neutralized base (`#FAFAFA`), navy + gold accents |
| Hero | Aceternity Hero Parallax — 3 rows × 4 tiles |
| Currently-shipping emphasis | Magic UI Border Beam on the Ops Dashboard tile |
| Stats row | Magic UI Number Ticker × 4 |

---

## Sections in scroll order

Each section: **purpose** + either a **locked** component or **PICK ONE** between candidates.

---

### 1. Hero — Parallax tiles
**Purpose:** Establish identity. Project + role tiles scroll horizontally at different parallax speeds.

**Locked:** Aceternity **Hero Parallax** — https://ui.aceternity.com/components/hero-parallax
*Already built into the sample.*

---

### 2. Hero subtitle — Typing Animation
**Purpose:** Animate the "I'm a …" line. Carries personality, matches your current site's pattern (which uses `Typed.js`).

**Locked location:** inside the Hero Parallax header, replacing the current static subtitle.

**PICK ONE — which library:**
- **[A] Magic UI Typing Animation** — https://magicui.design/docs/components/typing-animation
  *Pros:* one-shot type-on, clean cursor, simple API
  *Cons:* doesn't cycle through multiple strings out of the box
- **[B] Aceternity Typewriter Effect** — https://ui.aceternity.com/components/typewriter-effect
  *Pros:* word-by-word reveal with color highlighting, supports multi-word phrases
  *Cons:* doesn't cycle either
- **[C] react-type-animation (npm)** — https://www.npmjs.com/package/react-type-animation
  *Pros:* cycles through multiple strings ("SWE @ CC" → "Berkeley CS '26" → "Backend engineer"), pause/delete/retype
  *Cons:* extra dep, not from Aceternity/Magic UI ecosystem

**My recommendation:** **C** — only one that cycles multiple roles, matches current site's behavior.

**✅ PICKED: C** (`react-type-animation`)

**Strings to cycle:** using the old identity-based strings from the current site (Typed.js) — see [Review later](#review-later) section.

---

### 3. Hero social row
**Purpose:** GitHub / LinkedIn / Email quick links.

**PICK ONE:**
- **[A] Plain pill buttons** — current implementation in sample. Simple, scannable.
- **[B] Magic UI Dock** — https://magicui.design/docs/components/dock
  macOS-style hover-zoom dock. More personality, less common.

**My recommendation:** **A** for above-the-fold simplicity, **B** if you want personality.

**✅ PICKED: B** (Magic UI Dock — https://magicui.design/docs/components/dock)

---

### 4. About paragraph
**Purpose:** "Who is Jacob?" 2–3 sentence intro + tech-stack chips.

**Locked:** plain styled card with chips (already in sample). No special component needed.

---

### 5. Currently shipping tile
**Purpose:** Status signal — "I'm actively building, not just listing past work."

**Locked:** Magic UI **Border Beam** — https://magicui.design/docs/components/border-beam — + pulse dot + Ops Dashboard description. *Already in sample.*

---

### 6. Stats row
**Purpose:** Technical credibility numbers.

**Locked:** Magic UI **Number Ticker** × 4 — https://magicui.design/docs/components/number-ticker

**Numbers in current sample (confirm or change):**
- `4,537` rows backfilled in one prod migration
- `34` PRs shipped in 4 weeks
- `200+` mentor forms in first 48 hours
- `42` Linear tickets closed

---

### 7. Tech stack
**Purpose:** Show breadth of tools at a glance.

**PICK ONE:**
- **[A] Magic UI Marquee** — https://magicui.design/docs/components/marquee
  Two infinite-scroll rows of logos, opposite directions. Eye-catching.
- **[B] Aceternity Animated Tooltip on static grid** — https://ui.aceternity.com/components/animated-tooltip
  Static grid; hover a logo for tooltip with name + "used at CC."
- **[C] Both — Marquee for logos, Animated Tooltip on hover**
  Most polished, slight extra build cost.

**My recommendation:** **C** if you want premium feel, **A** if you want fast-to-build.

**✅ PICKED: A** (Magic UI Marquee — https://magicui.design/docs/components/marquee) — chosen for simplicity


---

### 8. Featured project spotlight
**Purpose:** One project gets a big detail card with screenshot, stack, description, link.

**Locked:** Magic UI **Magic Card** — https://magicui.design/docs/components/magic-card — with gold→coral mouse glow. *Already in sample (TabNote).*

**Which project gets the spotlight?** (Pick one — currently TabNote.)
- TabNote (current pick)
- GitLit (hackathon flex)
- CrowdTier (most polished personal project)

**✅ PICKED: TabNote**
**Live demo URL:** https://tabnote-music.vercel.app/ — wired into both the spotlight card CTA and the project tile in Hero Parallax.

---

### 9. All projects grid
**Purpose:** 8–9 project tiles in a clickable grid below the spotlight.

**PICK ONE:**
- **[A] Aceternity 3D Card Effect** — https://ui.aceternity.com/components/3d-card-effect
  Cards tilt on hover, parallax layers. Most "fancy."
- **[B] Aceternity Card Hover Effect** — https://ui.aceternity.com/components/card-hover-effect
  Spotlight follows cursor across whole grid. Subtler, more Linear-y.
- **[C] Plain grid with Border Beam on hover** — Border Beam from sample, applied per-card.
  Simplest, fastest.

**My recommendation:** **B** — most Notion-y while still feeling premium.

**✅ PICKED: B** (Aceternity Card Hover Effect — https://ui.aceternity.com/components/card-hover-effect). A is too much on top of the parallax hero.

---

### 10. Experience timeline
**Purpose:** Show CC full-time → CC intern → Le Zohar → PYE in chronological order.

**PICK ONE:**
- **[A] Aceternity Timeline** — https://ui.aceternity.com/components/timeline
  Scroll-pinned vertical timeline. Best for content-heavy bullet roles.
- **[B] Magic UI Animated Beam connectors** — https://magicui.design/docs/components/animated-beam
  Role icons in a row connected by animated beams. Visual narrative, less text density.
- **[C] Stacked blocks** — like current static site.
  Zero new component, fastest, least visual interest.

**My recommendation:** **A** — your role bullets are dense (especially CC), Timeline accommodates that without feeling crammed.

**✅ PICKED: A** (Aceternity Timeline — https://ui.aceternity.com/components/timeline)

---

### 11. Education
**Purpose:** UC Berkeley + Fullerton College.

**PICK ONE:**
- **[A] Side-by-side cards** — like current site. Two cards, simple.
- **[B] Single horizontal row with Berkeley featured, Fullerton smaller** — emphasizes the graduating signal.
- **[C] Drop Fullerton entirely** — Berkeley solo, biggest, with coursework + dates.

**My recommendation:** **B** — preserves both schools while signaling "I just graduated from Berkeley."

**✅ PICKED: B** — Berkeley featured large, Fullerton smaller secondary card

---

### 12. Skills
**Purpose:** Languages / Frameworks / Tools breakdown (your current site has this).

**PICK ONE:**
- **[A] Three Marquees** (one per category) — extends decision #7.
- **[B] Magic UI Bento Grid** — https://magicui.design/docs/components/bento-grid
  Each category is a bento tile with logos inside.
- **[C] Static grid like current site** — minimal, fastest.

**My recommendation:** **B** — bento aligns with the rest of the design language and feels distinct from #7's tech-stack strip.

**✅ PICKED: B** (Magic UI Bento Grid — https://magicui.design/docs/components/bento-grid)

---

### 13. Resume CTA
**Purpose:** Download resume button.

**PICK ONE:**
- **[A] Magic UI Shimmer Button** — https://magicui.design/docs/components/shimmer-button
  Warm shimmer sweep. Tasteful.
- **[B] Magic UI Rainbow Button** — https://magicui.design/docs/components/rainbow-button
  Multi-color glow. More attention.
- **[C] Plain button** — `bg-foreground text-background rounded-full`. Simplest.

**My recommendation:** **A** — premium but not loud.

**✅ PICKED: A** (Magic UI Shimmer Button — https://magicui.design/docs/components/shimmer-button)

---

### 14. Contact
**Purpose:** Email + social + maybe phone.

**Locked:** simple icon row + email pill, similar to current site. No component picks.

---

### 15. Footer flourish
**Purpose:** Closing visual signature. (User leaning toward globe/3D direction.)

**PICK ONE — globe / 3D-pin variants:**
- **[B1] Aceternity GitHub Globe** — https://ui.aceternity.com/components/github-globe
  Three.js based. Pins + connecting arcs animation between cities. The most cinematic option. **Bundle cost:** ~200KB (Three.js + drei + globe.gl-style code).
- **[B2] Magic UI Globe** — https://magicui.design/docs/components/globe ⭐ **Recommended replacement**
  Built on [cobe](https://cobe.vercel.app) (a 4KB WebGL globe library). Looks 90% as good as Three.js globe at 1/30th the bundle. Has pin/marker support. Same Magic UI ecosystem you're already using.
- **[B3] react-globe.gl** — https://github.com/vasturiano/react-globe.gl
  Most customizable. Supports arcs, rings, custom layers, hex bins, choropleth. Three.js-based, ~250KB. Overkill for footer flourish.
- **[B4] cobe direct** — https://cobe.vercel.app
  Same library Magic UI wraps. Use directly for max control if Magic UI's API is too limiting. ~4KB.
- **[B5] Aceternity Vortex** — https://ui.aceternity.com/components/vortex
  Not a globe but same "central focal point + motion" energy. Particle vortex swirl. Different vibe (abstract not geographic). ~40KB.

**Pin locations to wire** (regardless of which library):
- Berkeley, CA (UC Berkeley)
- San Francisco, CA (Curious Cardinals)
- Fullerton, CA (Fullerton College)
- Gwangju, South Korea (Le Zohar)
- New York, NY (PYE Education)

**My recommendation:** **B2 (Magic UI Globe)** — same visual at 1/30th the bundle cost, fits the design language, easier to maintain.

**✅ PICKED: B1** (Aceternity GitHub Globe — https://ui.aceternity.com/components/github-globe) — accepted the bundle cost for the more cinematic effect.

**Pin data — extended:**
- **Cities visited** (existing): Berkeley, San Francisco, Fullerton, Gwangju, New York
- **Countries visited** (Been app data) — ⏳ **blocked**: the `.been` backup file is AES-encrypted (`beentoo!` magic header). Need country list in a readable form.

**Action — pick one:**
- **Export from Been app** as CSV/text (Settings → Export → CSV/Email) and paste the list
- **Take a screenshot** of the Been "Countries" tab — I can OCR/transcribe
- **Paste the list manually** — just country names, one per line, e.g. `South Korea / USA / Japan / ...`

Until the country list lands, the Globe will render with only the 5 city pins above.
---

## Summary — picks needed

| # | Section | Status |
|---|---|---|
| 1 | Hero Parallax | locked |
| 2 | Typing Animation | ✅ **C** picked (`react-type-animation`) |
| 3 | Social row | ✅ **B** picked (Magic UI Dock) |
| 4 | About | locked |
| 5 | Currently shipping | locked |
| 6 | Stats row | locked — confirm numbers |
| 7 | Tech stack | ✅ **A** picked (Magic UI Marquee) |
| 8 | Featured project | ✅ **TabNote** picked — live URL: https://tabnote-music.vercel.app/ |
| 9 | Projects grid | ✅ **B** picked (Aceternity Card Hover Effect) |
| 10 | Experience timeline | ✅ **A** picked (Aceternity Timeline) |
| 11 | Education | ✅ **B** picked (Berkeley featured + Fullerton smaller) |
| 12 | Skills | ✅ **B** picked (Magic UI Bento Grid) |
| 13 | Resume CTA | ✅ **A** picked (Magic UI Shimmer Button) |
| 14 | Contact | locked |
| 15 | Footer flourish | ✅ **B1** picked (Aceternity GitHub Globe) — pin data partially blocked on Been export |

**Fastest reply:** type a row like `7C 8 TabNote 9B 10A 11B 12B 13A 15A` for the remaining picks.
Or reply with `defaults` to accept all remaining recommendations.

---

## Review later

Open items that aren't blocking sample iteration. Revisit before promoting to root.

### Typing Animation — final strings
Currently using the **old Typed.js strings** from the current site to preserve identity continuity:

1. `Software Engineer`
2. `Web Developer`
3. `Critical Thinker`
4. `Team Player`
5. `Continuous Learner`

**Why these are placeholders:** they read as a 2024-era resume cliché list ("Team Player", "Critical Thinker"). For graduating-SWE positioning, candidates to swap in:

| Tone | Replacement candidate |
|---|---|
| Role-anchored | `Software Engineer @ Curious Cardinals` / `UC Berkeley CS '26` / `Backend & marketplace engineer` |
| Stack-anchored | `Next.js + TypeScript` / `Postgres + Prisma` / `Backend reliability` |
| Identity-anchored (modern) | `Builder` / `Berkeley grad` / `Cardinal` / `Operator` |
| Mission-anchored | `Shipping ed-tech in SF` / `Eng leverage via AI` |

**Action:** revisit after the rest of the page is built — strings read very differently inside the final layout context.

### Other open items (from v2-implementation-plan.md)
- Real screenshots for TabNote / TabSnap / CrowdTier / GitLit
- Font final pick (Geist is current default)
- Domain (keep `jacobshindev.netlify.app` / buy `jacobshin.dev`)
- Analytics (keep GA / Vercel Analytics / Plausible / drop)
