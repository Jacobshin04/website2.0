# Website Content — v2 Source of Truth

**Owner:** Jacob Shin
**Last updated:** 2026-05-19
**Status:** content spec — drives v2 rebuild section composition
**Companion to:** [v2-migration.md](./v2-migration.md), [v2-implementation-plan.md](./v2-implementation-plan.md)

This file is the single source for every word, image, and link that should appear on the v2 site. Pulls in everything currently wired on `jacobshindev.netlify.app` (i.e. visible from `index.html`) and merges in the new content additions (CC, Berkeley research, CSM, new projects, publication).

**Excluded** (not currently wired — old `projects/*.html` pages that have no card in `index.html`): `gan`, `iras`, `ml`, `musicplayer`, `recommender`, `todo`, `twitteranalysis`, `vdg`, `blog`. Drop unless we decide to revive.

---

## Section order (v2)

1. Home / Hero
2. About
3. Education
4. **Publications** *(new)*
5. Projects (9 cards)
6. Experience (7 entries)
7. Skills
8. Resume
9. Contact

---

## 1. Home / Hero

**Name:** Jacob Shin

**Current tagline (to replace):**
> Computer Science @ UC Berkeley | Creating meaningful impact through technology

**New tagline (graduated):**
> SWE @ Curious Cardinals · UC Berkeley CS '26

**Subhead (typed/animated, keep behavior from current site):**
> I'm a **[rotating role]** — e.g. "Software Engineer", "Backend Engineer", "Builder"

**Social links:**
- LinkedIn — https://www.linkedin.com/in/jacob-shin-cs
- GitHub — https://github.com/Jacobshin04
- Email — k.jacobshin@gmail.com

---

## 2. About

**Replacement paragraph (replaces current "passionate software developer ... backend, cryptography, optimization"):**

> I'm a software engineer interested in backend systems, production reliability, and using AI agents as real engineering leverage. Most recently I've been working at Curious Cardinals, an ed-tech mentorship marketplace in San Francisco, where I owned end-to-end shipping of the Summer Seasonality launch and am now building operational tooling for the marketplace. I also spent a year on the Berkeley School of Education's NSF-funded *Show Your Work* project on computational notebooks for K–12 education (co-authored in *ZDM Mathematics Education*, 2026), and have mentored CS70 students through Computer Science Mentors at Berkeley. My goal is to keep working at the seam between rigorous engineering and real human impact.

**Profile photo:** `assets/img/profile.jpg` (existing)

**Quick facts (carry over from current site):**
- Birthday: 4 February 2004
- Phone: +1 562-966-1916
- City: Berkeley, CA
- Email: jacob_shin@berkeley.edu

**Interests grid — merged list (drop the most theoretical, keep the rest, add new):**

Keep:
- Backend Development
- Algorithms
- Databases
- Software Engineering
- Cybersecurity

Drop (too theoretical / not reflected in current work):
- ~~Optimization~~
- ~~Software Development~~ (redundant with Software Engineering)
- ~~Visualization~~

Add:
- **Production Systems** — idempotency, retry safety, schema migrations at scale
- **AI-Leveraged Engineering** — plan-driven development, AI agents as collaborators
- **Ed-Tech / Education Research** — publication + RA stint

---

## 3. Education

### UC Berkeley (update grad date)

> ![UC Berkeley logo](assets/img/education/UCB.jpg)
>
> **BA in Computer Science** — Berkeley, CA
> August 2024 – May 2026 *(Graduated May 2026)*
>
> **Relevant Coursework**
> - Efficient Algorithms
> - Computer Architecture
> - Discrete Math and Probability
> - Operating Systems
> - Internet Architecture and Protocols
> - Artificial Intelligence

### Fullerton College (unchanged)

> ![Fullerton College Campus](assets/img/education/FC.jpg)
>
> **AS in Computer Science** — Fullerton, CA
> August 2022 – August 2024
>
> **Relevant Coursework**
> - Data Structures & Algorithms
> - C Language for Math and Science
> - Intro to Programming in C++

---

## 4. Publications *(new section)*

> #### Open science meets orange skies: K-12 educators' engagement with computational notebooks to explore scientific events with human impacts
> *Authors: Michelle H. Wilkerson, **Jung Min Shin (Jacob Shin)**, Sun Young Ban*
> **ZDM – Mathematics Education**, 18 May 2026
> DOI: [10.1007/s11858-026-01798-0](https://doi.org/10.1007/s11858-026-01798-0)
>
> Co-authored research from the NSF-funded *Show Your Work* project. The study examines how eight K-12 teachers engaged with computational notebooks featuring air quality data from "Orange Skies Day" (September 9, 2020) in the San Francisco Bay Area. We identified three modes of interaction — interpreting the scientific phenomenon, understanding available datasets, and integrating both — and discuss implications for teacher education and computational literacy.

**Notes for site rendering:**
- Byline lists Jacob's full legal name "Jung Min Shin"; display as "**Jung Min Shin (Jacob Shin)**" so visitors can tie the publication to him.
- Author position: 2nd of 3 (middle author).

---

## 5. Projects

Nine cards total — five carryovers + four new. Filter chips: All / Web-App / Project.

### Existing 5 (carry over from current site)

| # | Title | Image | Detail page | Filter |
|---|---|---|---|---|
| 1 | Trash To Treasures (CalHacks) | `assets/img/project/TrashToTreasures.jpg` | `projects/TrashToTreasures.html` | Web-App |
| 2 | Window Shop (CubStart) | `assets/img/project/WindowShop.png` | `projects/WindowShop.html` | Web-App |
| 3 | Arabic Verb Pattern Learner | `assets/img/project/ArabicLearningApp.jpg` | `projects/ArabicLearningApp.html` | Web-App |
| 4 | Multi-Cipher Encryption Tool | `assets/img/project/Cryptography.jpg` | `projects/Cryptography.html` | Project |
| 5 | 1a1b Number Guessing Game | `assets/img/project/1a1b.jpg` | `projects/1a1b.html` | Project |

### New 4 (add)

#### Card 6 — TabNote
> Dark-themed guitar sheet music practice app with PDF auto-scroll, built-in metronome, practice sets, and keyboard-driven hands-free control. Each song remembers its own scroll position, zoom, and key/capo tags. PDFs stored locally in IndexedDB; optional Supabase cloud backup.
>
> **Stack:** Next.js 16, TypeScript, Tailwind CSS 4, react-pdf, Zustand, Supabase, IndexedDB
> **GitHub:** https://github.com/Jacobshin04/TabNote
> **Image:** `assets/img/project/TabNote.jpg` *(TODO: add screenshot)*

#### Card 7 — TabSnap
> Lightweight PDF utility for guitar tablature — snip, crop, and rearrange pages from sheet music PDFs into custom practice sets. Companion tool to TabNote for prepping clean per-song PDFs.
>
> **Stack:** Next.js 16, React 19, pdf-lib, pdfjs-dist, Tailwind CSS 4
> **GitHub:** https://github.com/Jacobshin04/TabSnap
> **Image:** `assets/img/project/TabSnap.jpg` *(TODO: add screenshot)*

#### Card 8 — CrowdTier
> Collaborative tier-list builder. Drag-and-drop items between tiers in real-time with friends, animated transitions, export results as shareable images. Built on Supabase for live collaboration and auth.
>
> **Stack:** Next.js 16, React 19, TypeScript, Supabase, @dnd-kit, Zustand, Framer Motion, Tailwind CSS 4
> **GitHub:** https://github.com/Jacobshin04/crowdtier
> **Image:** `assets/img/project/CrowdTier.jpg` *(TODO: add screenshot)*

#### Card 9 — GitLit (CalHacks 12.0)
> Hackathon project that pairs CodeRabbit-style AI code review with Postman-style API testing in a single workflow. When a pull request is opened, GitLit runs automated PR analysis and live API test suites in parallel, then surfaces the combined results — review notes, failing endpoints, and code-quality flags — in one interactive 3D dashboard. Goal: compress the "is this PR safe to merge?" question from minutes of context-switching to a single glance.
>
> **Stack:** Next.js 15, React 18, TypeScript, Three.js, NextAuth, Framer Motion, Tailwind CSS 4
> **GitHub:** https://github.com/Jacobshin04/CalHacks12.0
> **Image:** `assets/img/project/GitLit.jpg` *(TODO: add screenshot)*

### Optional follow-up: detail pages

Existing detail pages live at `projects/<slug>.html`. Optional new detail pages for TabNote + GitLit (the two biggest). TabSnap + CrowdTier can stay GitHub-only.

---

## 6. Experience

Ten entries, reverse-chronological. If the template supports nested/grouped roles, group the two CSM roles together and the two Cinesis roles together under shared company headers.

### A. Curious Cardinals — Full-Time *(new — planned)*

> #### [Curious Cardinals](https://www.curiouscardinals.com/)
> **Software Engineer** — San Francisco, CA (Remote / Hybrid)
> *Planned — starting June 2026*
>
> - Returning full-time after internship to continue building marketplace + Flight Plan product engineering.
> - Owning end-to-end engineering on operational tooling, marketplace experience, and new product surfaces.
> - Working across Next.js + TypeScript frontend and Node + Prisma + PostgreSQL backend with BullMQ workers, Stripe, Twilio, and SendGrid integrations.

### B. Curious Cardinals — Internship *(new)*

> #### [Curious Cardinals](https://www.curiouscardinals.com/)
> **Software Engineering Intern** — San Francisco, CA (Remote)
> January 2026 – May 2026
>
> - Named Technical Owner of the Summer Seasonality + Engagement Stories launch in week one; shipped on schedule across 34 PRs and 42 Linear tickets in four weeks.
> - Deployed a single production backfill of 4,537 rows (intake task groups, capacity forms, per-engagement tasks); 200+ mentor forms submitted in the first 48 hours.
> - Built foundational schema migrations, idempotent BullMQ workers, and Twilio + SendGrid nurture pipelines deep-linked to per-mentor URLs.
> - Currently building an Operations Dashboard to replace hours of weekly manual spreadsheet work — 4 new tables in one migration, batched lifecycle resolver, hybrid Prisma + raw SQL.
> - Architected the decoupling of the seasonal-form pipeline from the existing Engagement Status Change Request system after a four-day cross-functional design debate.

### C. UC Berkeley School of Education — Research Assistant *(new)*

> #### [UC Berkeley School of Education](https://bse.berkeley.edu/)
> **Research Assistant — Show Your Work (NSF-funded)** — Berkeley, CA · Hybrid
> June 2025 – January 2026
>
> - Contributed to *Show Your Work*, an NSF-funded research project exploring how K-12 teachers engage with computational notebooks for data-rich science investigations.
> - Studied how eight K-12 educators interacted with Jupyter notebooks built around air-quality data from the September 2020 "Orange Skies Day" in the SF Bay Area; helped classify three modes of interaction (phenomenon interpretation, dataset understanding, and integrated reasoning).
> - Designed scaffolding and instructional materials to help preservice and in-service teachers integrate computational notebooks into their classrooms.
> - Co-authored a peer-reviewed publication in *ZDM – Mathematics Education* (May 2026) — see Publications.

### D. Computer Science Mentors — Senior Mentor *(new)*

> #### [Computer Science Mentors (CSM)](https://csmentors.berkeley.edu/)
> **Senior Mentor — CS70 (Discrete Math & Probability Theory)** — Berkeley, CA · On-site
> August 2025 – January 2026
>
> - Led weekly group tutoring sessions for CS70 students in Discrete Math and Probability Theory.
> - Mentored junior mentors and helped coordinate course content quality across the CSM CS70 program.

### E. Cinesis — Contract Engineering Lead *(new — NDA-sanitized)*

> #### Cinesis
> **Software Engineer (Contract — Engineering Lead)** · Part-time — Remote
> August 2025 – October 2025
>
> - Mentored a team of interns through the hiring loop, onboarding, and technical guidance.
> - Architected backend workflows in FastAPI + MongoDB integrating internal business systems; contributed to engineering planning.

### F. Cinesis — Software Engineering Intern *(new — NDA-sanitized)*

> #### Cinesis
> **Software Engineering Intern — Full Stack & Mobile Dev** · Internship — Berkeley, CA · On-site
> May 2025 – August 2025
>
> - Led major feature refactors across a full-stack platform, meaningfully reducing backend data redundancy.
> - Built and launched the company's first Progressive Web App (PWA), covering all core pages with mobile responsiveness and accessibility improvements.
> - Designed automated communication workflows that boosted user engagement within the first week of release.
> - Collaborated with cross-functional teams to streamline onboarding and data management processes, accelerating testing and deployment cycles.
>
> **Stack:** React.js, React Native, +11 more

### G. Computer Science Mentors — Junior Mentor *(new)*

> #### [Computer Science Mentors (CSM)](https://csmentors.berkeley.edu/)
> **Junior Mentor — CS70 (Discrete Math & Probability Theory)** — Berkeley, CA · On-site
> February 2025 – August 2025
>
> - Led weekly group tutoring sessions in Discrete Math and Probability Theory.
> - Developed weekly worksheets and problem sets used across CSM mentor sessions.

### H. Open Project — Software Development Co-Lead *(new)*

> #### Open Project
> **Software Development Co-Lead (Vertical Team)** — Berkeley, CA
> February 2025 – May 2025
>
> *Project with SuperHuman.*
>
> - Co-led a vertical team of 10+, overseeing task distribution, communication, and overall project strategy.
> - Conducted user research with teachers and professors to uncover key needs in an email platform.
> - Transformed business goals into intuitive, scalable product features tailored specifically for educators.
>
> **Stack:** React.js, HTML, +2 more

### I. Le Zohar *(carry over)*

> #### [Le Zohar](https://lezohar.shop/)
> **E-commerce Intern** — Gwangju, South Korea
> June 2024 – August 2024
>
> - Built and launched Le Zohar's first Shopify website, uploading 90+ products.
> - Customized Shopify templates using JavaScript and CSS to enhance UI and product display.
> - Enabled the company's participation in Magic New York 2024 by establishing an online presence.
> - Created a B2B program and streamlined product uploads for 100+ products.

### J. PYE Education *(carry over)*

> #### [PYE Education](https://www.pyeprep.com/)
> **STEM Curriculum Intern** — Remote, NY
> September 2023 – July 2024
>
> - Created 9 online STEM projects for young students, including videos, quizzes, and experiment procedures using VEED.IO.
> - Developed interactive activities, like a Macy's Parade-themed project, to teach concepts such as Charles's Law and magnetism.
> - Collaborated with the curriculum team to ensure projects met educational standards and engaged students.

---

## 7. Skills

### Languages & Databases

Keep (from current site):
- C
- C++
- Python
- JavaScript
- HTML
- CSS
- MySQL
- MongoDB
- Firebase
- Firestore

Add:
- **TypeScript** (most CC + personal work is TS)
- **PostgreSQL** (CC primary DB)
- **Supabase** (TabNote, CrowdTier — auth + Postgres + storage)

### Frameworks & Libraries

Keep:
- React
- Next.js
- Node.js
- Express.js
- FastAPI
- RESTful API
- Tailwind CSS
- NumPy

Add:
- **Prisma** (ORM at CC)
- **BullMQ** (background jobs at CC)
- **Zustand** (state — TabNote, CrowdTier)
- **Framer Motion** (animation — CrowdTier, CalHacks)
- **react-pdf / pdf-lib / pdfjs-dist** (TabNote, TabSnap)
- **@dnd-kit** (CrowdTier)
- **Three.js** (CalHacks)
- **NextAuth** (CalHacks)

### Tools

Keep:
- Git
- GitHub
- VS Code
- GNU
- Jupyter
- Netlify
- Fly.io
- Figma
- LaTeX

Add:
- **Stripe** (billing webhooks + subscription state at CC)
- **Twilio** (SMS pipeline at CC)
- **SendGrid** (transactional email at CC)
- **Linear** (project tracking)
- **Notion** (engineering docs, decision logs, retros)
- **Claude Code / AI agents** (plan-driven development workflow)

---

## 8. Resume

**Link (current):** https://drive.google.com/file/d/1MyUdnatyiOYBTTFDm7W_xeC9W8K1q2qk/view?usp=sharing
*(secondary link present in current HTML: https://drive.google.com/file/d/1E1xF7_2RYtgibqkBlhhfB5M-GbXl_XIH/view?usp=sharing)*

**TODO:** Update the linked PDF with CC entries + new projects before relaunch. The current PDF is stale.

---

## 9. Contact / Say Hi

### Say Hi block — layout

**Decision: Option A — photo left, form right, equal height (locked).**

```
┌─────────────────────┬─────────────────────┐
│                     │   Say Hi            │
│   [CalHacks photo]  │                     │
│                     │   [name field]      │
│                     │   [email field]     │
│                     │   [message field]   │
│                     │   [send button]     │
└─────────────────────┴─────────────────────┘
```

**Implementation notes:**
- Two-column grid, ~1:1 ratio on desktop. Stack vertically on mobile (photo on top, form below).
- Photo and form column heights match (CSS `align-items: stretch` / equal-height grid rows).
- Photo: full-bleed inside its column, `object-fit: cover`, rounded corners matching the form card.

**Photo asset:** `assets/img/sayhi/calhacks.jpg` — **TODO: file not yet in repo.** Source: CalHacks 12.0 group/team shot. Aspect ratio target ≈ 4:5 portrait (matches a 5-field form column).

**Form fields** (left-to-right tab order):
1. Name *(required, text)*
2. Email *(required, email)*
3. Message *(required, multi-line textarea)*
4. **Send** button — primary CTA, full-width inside the form column

**Form backend:** TBD — pick one of:
- Netlify Forms (zero-config, current host) — recommended
- Formspree
- Custom Next.js API route → SendGrid (overkill for one form)

### Contact details (rendered below the Say Hi block)

**Social profiles**
- LinkedIn — https://www.linkedin.com/in/jacob-shin-cs
- GitHub — https://github.com/Jacobshin04
- Email (Google) — mailto:k.jacobshin@gmail.com

**Email**
- jacob_shin@berkeley.edu
- k.jacobshin@gmail.com

**Phone**
- +1 562-966-1916

---

## Outstanding TODOs before v2 ships

1. **Publication metadata** — exact paper title, author byline order, journal name confirmation.
2. **Project screenshots** — `TabNote.jpg`, `TabSnap.jpg`, `CrowdTier.jpg`, `GitLit.jpg` in `assets/img/project/`.
3. **Resume PDF** — update Google Drive PDF with CC + new projects, then re-link.
4. **Optional project detail pages** — `/projects/tabnote`, `/projects/gitlit` (skip TabSnap + CrowdTier).
5. **Tagline copy decision** — "Software Engineer · UC Berkeley CS '26" vs "Computer Science · UC Berkeley '26".
6. **Say Hi photo** — add `assets/img/sayhi/calhacks.jpg` (4:5 portrait crop from CalHacks 12.0).
7. **Say Hi form backend** — pick Netlify Forms (recommended) vs Formspree vs custom API route.
