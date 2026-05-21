# Todo — Medium-impact polish

**Status:** parked, not yet implemented
**Companion to:** [handoff.md](./handoff.md), [section-overview.md](./section-overview.md)
**Last updated:** 2026-05-20

Items below were called out in design feedback as medium-impact wins that would lift specific sections from "text-heavy" to "visually anchored." Each entry has a brief brief + open questions.

---

## 4. Experience timeline — company logos as left rail ✅ DONE (2026-05-21)

Logos wired:
- ✅ Curious Cardinals → `/logos/companies/cc.jpeg` (used for both CC FT + CC Intern)
- ✅ UC Berkeley School of Education → `/logos/companies/ucb-soe.jpeg`
- ✅ Cinesis → `/logos/companies/cinesis.png` (used for both Cinesis roles)
- ✅ Le Zohar → `/logos/companies/lezohar.png`
- ✅ PYE Education → `/logos/companies/pye.jpeg`

Implementation: `companyLogo?: string` on `Role` type in `data.ts`. Timeline renders 32px square logo with `border border-border rounded` to the left of the role title (`flex items-center gap-3`).

---

## 5. Publications — paper thumbnail

**The problem:** The Publications section is pure text in a card. Reader has no visual proof "this is a real paper."

**Proposed:**
Add a small thumbnail of the actual paper. Two options:
- (a) First page of the PDF rendered as an image (~150×210px book-cover style)
- (b) A chart or figure pulled from inside the paper (more interesting if visually striking)

**Source:**
- Paper DOI: https://doi.org/10.1007/s11858-026-01798-0
- Could screenshot the Springer preview page or pull a figure

**Implementation sketch:**
- Drop thumbnail into `public/publications/syw-thumb.png` or similar
- Wrap publication card in a `grid-cols-[auto,1fr]` so thumbnail sits left, text right
- Thumbnail with `aspect-[3/4]` (book proportions) or `aspect-[16/9]` (figure crop)

---

## 6. At Berkeley (CSM + Open Project) — context photos

**The problem:** The "At Berkeley" section currently reads as two more text cards (same as the Experience timeline). No visual differentiation despite being a more personal section.

**Proposed:**
Add a context photo per role card, OR one wide photo across the top of the section.

**Photos needed:**
- [ ] CSM mentor — Jacob teaching / leading a session / with mentee group
- [ ] Open Project — team meeting / whiteboarding / demo day

If only one photo is available, use it as a hero strip across the top of the whole "At Berkeley" section instead of per-card.

**Implementation sketch:**
- Drop into `public/photos/csm.jpg` and `public/photos/open-project.jpg`
- Add `image?: string` to the `Activity` type in `data.ts`
- Render image at top of each Activity card (similar to how Contact card has the photo hero strip)

---

## 8. Globe section — replace with photos OR pair with photos

**The problem:** The spinning-globe-with-dots can feel template-y. Four photos — one per place lived — would tell a story instead of a stat.

**Proposed (3 directions to evaluate):**

### 8a. Replace globe with a photo grid
- Four photos (Seoul, Yongin, Fullerton, Berkeley) in a 2×2 grid
- Each captioned with the city + dates
- Drops the WebGL entirely

### 8b. Photos *next to* the globe (recommended)
- Two-column layout: globe on one side, photo grid on the other
- Globe still shows the 21 countries; photos anchor the 4 lived places
- Keeps both visual systems but each has a clear role

### 8c. Photos behind the globe pins (hover-to-reveal)
- Globe stays
- When user **hovers a gold pin** (lived place), show a small photo thumbnail attached to the tooltip
- Country pins (navy) stay text-only
- Most technically interesting; biggest "wow" payoff

### Jacob's notes (brainstorm)
- "maybe next to globe?"
- "also pic spin?" → photos rotate/auto-cycle, OR coordinate with globe rotation
- "places gold when hover → show pics?" → 8c variant (hover-gold-pin-show-photo)

**Photos needed (one per lived place):**
- [ ] Seoul, South Korea
- [ ] Yongin, South Korea
- [ ] Fullerton, CA
- [ ] Berkeley, CA

**Decision required before implementing:**
- 8a vs 8b vs 8c — Jacob to pick
- Default recommendation if no decision: **8b** (next to globe, both worlds)

---

## Other parked items (from earlier handoff)

- Hero typing strings final pass — currently using legacy Typed.js identity-list ("Software Engineer / Web Developer / Critical Thinker / Team Player / Continuous Learner"). Cliché-ish for 2026 — see Review later in `section-overview.md`.
- Resume PDF update — current PDF on Google Drive predates CC and the 4 new personal projects.
- `casual.jpg` is 19MB — compress to ~800KB before launch.
- Globe earth texture (cobe) — currently embedded in the bundle; fine as-is.

---

## Sequencing if executed together

If Jacob wants the "less text-wall middle" feel landed in one pass, suggested order:

1. **#4 company logos** (highest impact, lowest effort once logos are sourced)
2. **#5 paper thumbnail** (single image, single section)
3. **#6 At Berkeley photos** (needs the photos to exist — biggest blocker)
4. **#8 globe-vs-photos** (depends on decision between 8a/8b/8c)

Estimated total eng time once assets exist: ~2–3 hours.

---

## Approval needed before execute

Reply with which items to implement (e.g., `do 4 + 5, hold 6 + 8` or `8b only`) and which assets you can provide vs. need help sourcing.
