# Content — Source of truth for v2 site

All copy, dates, numbers, and links go here. The page composition in `sample-v2/src/lib/data.ts` is built from this file.

---

## Identity

- **Name:** Jacob Shin
- **Role (current):** Software Engineer · Curious Cardinals
- **School:** UC Berkeley · BA Computer Science · Class of 2026
- **Location:** San Francisco / Berkeley, CA (remote / hybrid)
- **Birthday:** February 4, 2004
- **Phone:** +1 562-966-1916
- **Email (school):** jacob_shin@berkeley.edu
- **Email (personal):** k.jacobshin@gmail.com
- **LinkedIn:** https://www.linkedin.com/in/jacob-shin-cs
- **GitHub:** https://github.com/Jacobshin04

---

## Hero tagline (typing animation)

Currently using old Typed.js strings — see PRP/section-overview.md → Review later.

1. Software Engineer
2. Web Developer
3. Critical Thinker
4. Team Player
5. Continuous Learner

---

## About

> I'm a software engineer interested in backend systems, production reliability, and using AI agents as real engineering leverage. Most recently I've been working at **Curious Cardinals**, an ed-tech mentorship marketplace in SF, where I owned end-to-end shipping of the Summer Seasonality launch and am now building operational tooling for the marketplace. My goal is to keep working at small, fast startups where engineers own consequential systems end-to-end.

### Interests
- Backend Development
- Production Systems (idempotency, retry safety, schema migrations at scale)
- AI-Leveraged Engineering (plan-driven development, AI agents as collaborators)
- Optimization
- Algorithms
- Databases
- Software Engineering
- Cybersecurity
- Visualization
- Ed-Tech / Marketplace Products

---

## Experience

### Curious Cardinals — Software Engineer
- **Dates:** May 2026 – Present
- **Location:** San Francisco, CA (Remote / Hybrid)
- **Bullets:**
  - Returning full-time after internship to continue building marketplace + Flight Plan product engineering.
  - Owning end-to-end engineering on operational tooling, marketplace experience, and new product surfaces.
  - Working across Next.js + TypeScript frontend and Node + Prisma + PostgreSQL backend with BullMQ workers, Stripe, Twilio, and SendGrid integrations.

### Curious Cardinals — Software Engineering Intern
- **Dates:** January 2026 – May 2026
- **Location:** San Francisco, CA (Remote)
- **Bullets:**
  - Named Technical Owner of the Summer Seasonality + Engagement Stories launch in week one; shipped on schedule across **34 PRs and 42 Linear tickets in four weeks**.
  - Deployed a single production backfill of **4,537 rows** (intake task groups, capacity forms, per-engagement tasks); **200+ mentor forms** submitted in the first 48 hours.
  - Built foundational schema migrations, idempotent BullMQ workers, and Twilio + SendGrid nurture pipelines deep-linked to per-mentor URLs.
  - Currently building an Operations Dashboard to replace hours of weekly manual spreadsheet work — 4 new tables in one migration, batched lifecycle resolver, hybrid Prisma + raw SQL.
  - Architected the decoupling of the seasonal-form pipeline from the existing Engagement Status Change Request system after a four-day cross-functional design debate.

### Le Zohar — E-commerce Intern
- **Dates:** June 2024 – August 2024
- **Location:** Gwangju, South Korea
- **Bullets:**
  - Built and launched Le Zohar's first Shopify website, uploading 90+ products.
  - Customized Shopify templates using JavaScript and CSS to enhance UI and product display.
  - Enabled the company's participation in Magic New York 2024 by establishing an online presence.
  - Created a B2B program and streamlined product uploads for 100+ products.

### PYE Education — STEM Curriculum Intern
- **Dates:** September 2023 – July 2024
- **Location:** Remote, NY
- **Bullets:**
  - Created 9 online STEM projects for young students, including videos, quizzes, and experiment procedures using VEED.IO.
  - Developed interactive activities, like a Macy's Parade-themed project, to teach concepts such as Charles's Law and magnetism.
  - Collaborated with the curriculum team to ensure projects met educational standards and engaged students.

---

## Projects

### TabNote
> Dark-themed guitar sheet music practice app with PDF auto-scroll, built-in metronome, practice sets, and keyboard-driven hands-free control. Each song remembers its own scroll position, zoom, and key/capo tags. PDFs stored locally in IndexedDB; optional Supabase cloud backup.
- **Live:** https://tabnote-music.vercel.app/
- **GitHub:** https://github.com/Jacobshin04/TabNote
- **Stack:** Next.js 16, TypeScript, Tailwind CSS 4, react-pdf, Zustand, Supabase, IndexedDB
- **Screenshot:** **MISSING — currently using SVG placeholder**

### TabSnap
> Lightweight PDF utility for guitar tablature — snip, crop, and rearrange pages from sheet music PDFs into custom practice sets. Companion tool to TabNote for prepping clean per-song PDFs.
- **GitHub:** https://github.com/Jacobshin04/TabSnap
- **Stack:** Next.js 16, React 19, pdf-lib, pdfjs-dist, Tailwind CSS 4
- **Screenshot:** `tabsnap.png` (real)

### CrowdTier
> Collaborative tier-list builder. Drag-and-drop items between tiers in real-time with friends, animated transitions, export results as shareable images. Built on Supabase for live collaboration and auth.
- **GitHub:** https://github.com/Jacobshin04/crowdtier
- **Stack:** Next.js 16, React 19, TypeScript, Supabase, @dnd-kit, Zustand, Framer Motion, Tailwind CSS 4
- **Screenshot:** `crowdtier.png` (real)

### GitLit — CalHacks 12.0
> Hackathon project that pairs CodeRabbit-style AI code review with Postman-style API testing in a single workflow. When a pull request is opened, GitLit runs automated PR analysis and live API test suites in parallel, then surfaces the combined results — review notes, failing endpoints, and code-quality flags — in one interactive 3D dashboard. Goal was to compress the "is this PR safe to merge?" question from minutes of context-switching to a single glance.
- **GitHub:** https://github.com/Jacobshin04/CalHacks12.0
- **Stack:** Next.js 15, React 18, TypeScript, Three.js (3D result visualization), NextAuth, Framer Motion, Tailwind CSS 4
- **Screenshot:** `gitlit.png` (recent screen capture)

### Older projects (existing on current site)
- Trash To Treasures (CalHacks) — `TrashToTreasures.jpg`
- Window Shop (CubStart) — `WindowShop.png`
- Arabic Verb Pattern Learner — `ArabicLearningApp.jpg`
- Multi-Cipher Encryption Tool — `Cryptography.jpg`
- 1a1b Number Guessing Game — `1a1b.jpg`

---

## Skills

### Languages & Databases
- C
- C++
- Python
- **TypeScript** (most CC + personal work)
- JavaScript
- HTML5
- CSS3
- MySQL
- **PostgreSQL** (CC primary DB)
- MongoDB
- Firebase
- Firestore
- **Supabase** (TabNote, CrowdTier — auth + Postgres + storage)

### Frameworks & Libraries
- React
- Next.js
- Node.js
- Express.js
- FastAPI
- RESTful API
- Tailwind CSS
- NumPy
- **Prisma** (ORM at CC — schema migrations, query layer)
- **BullMQ** (background job processing at CC)
- **Zustand** (TabNote, CrowdTier)
- **Framer Motion** (CrowdTier, CalHacks)
- **react-pdf / pdf-lib / pdfjs-dist** (TabNote, TabSnap)
- **@dnd-kit** (CrowdTier)
- **Three.js** (CalHacks)
- **NextAuth** (CalHacks)

### Tools
- Git
- GitHub
- VS Code
- GNU
- Jupyter Notebook
- Netlify
- Fly.io
- Figma
- LaTeX
- **Stripe** (billing webhooks + subscription state at CC)
- **Twilio** (SMS pipeline at CC)
- **SendGrid** (transactional email at CC)
- **Linear** (project tracking)
- **Notion** (engineering docs, decision logs, retros)
- **Claude Code / AI agents** (plan-driven development workflow)

---

## Education

### UC Berkeley (featured)
- **Degree:** BA Computer Science
- **Location:** Berkeley, CA
- **Dates:** August 2024 – May 2026
- **Status:** Graduated May 2026
- **Relevant Coursework:**
  - Efficient Algorithms
  - Computer Architecture
  - Discrete Math and Probability
  - Operating Systems
  - Internet Architecture and Protocols
  - Artificial Intelligence

### Fullerton College (secondary)
- **Degree:** AS Computer Science
- **Location:** Fullerton, CA
- **Dates:** August 2022 – August 2024
- **Relevant Coursework:**
  - Data Structures & Algorithms
  - C Language for Math and Science
  - Intro to Programming in C++

---

## Stats (Number Ticker tiles)

Featured Q1 2026 (Curious Cardinals internship):

- `4,537` — rows backfilled in one prod migration
- `34` — PRs shipped in 4 weeks
- `200+` — mentor forms submitted in first 48 hours
- `42` — Linear tickets closed

---

## Countries visited (from Been app)

Total: **21 countries · ~10% of world**

### Asia (14)
- China
- Hong Kong (SAR)
- Macao (SAR)
- Indonesia
- Israel
- Japan
- Malaysia
- Palestine
- Philippines
- Saudi Arabia
- Singapore
- South Korea
- Taiwan
- Thailand
- *(Note: Been counts Asia as 14; UAE + Vietnam may be additional — see review)*

### Asia/Transcontinental (additional)
- Turkey
- United Arab Emirates
- Vietnam

### Europe (5–6)
- Belgium
- France
- Germany
- United Kingdom (England + Wales sub-pins)

### North America (3)
- Canada
- Mexico
- United States of America

---

## Resume

- Current PDF: https://drive.google.com/file/d/1MyUdnatyiOYBTTFDm7W_xeC9W8K1q2qk/view?usp=sharing
- ⚠️ The link icon and link text on current site point to two different drive IDs (1MyU... vs 1E1xF...). Needs fixing.
- ⚠️ Resume PDF needs an update reflecting CC + new projects before promotion to root.
