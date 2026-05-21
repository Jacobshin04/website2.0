export type Product = {
  title: string;
  link: string;
  thumbnail: string;
};

export const products: Product[] = [
  // Row 1 (4 tiles)
  {
    title: "GitLit — CalHacks 12.0",
    link: "https://github.com/Jacobshin04/CalHacks12.0",
    thumbnail: "/projects/gitlit.jpg",
  },
  {
    title: "TabNote",
    link: "https://tabnote-music.vercel.app/",
    thumbnail: "/projects/tabnote.png",
  },
  {
    title: "Curious Cardinals — Software Engineer",
    link: "https://curiouscardinals.com",
    thumbnail: "/projects/cc.svg",
  },
  {
    title: "UC Berkeley CS '26",
    link: "#education",
    thumbnail: "/projects/berkeley.svg",
  },
  // Row 2 (4 tiles)
  {
    title: "Multi-Cipher Encryption Tool",
    link: "https://github.com/Jacobshin04/Crypto",
    thumbnail: "/projects/Cryptography.jpg",
  },
  {
    title: "Arabic Verb Pattern Learner",
    link: "https://github.com/Jacobshin04/arabicLearningWebsite",
    thumbnail: "/projects/ArabicLearningApp.jpg",
  },
  {
    title: "TabSnap",
    link: "https://github.com/Jacobshin04/TabSnap",
    thumbnail: "/projects/tabsnap.png",
  },
  {
    title: "Trash To Treasures — CalHacks 11.0",
    link: "https://github.com/garvcodes/sustainableshowcase",
    thumbnail: "/projects/TrashToTreasures.jpg",
  },
  // Row 3 (4 tiles)
  {
    title: "1a1b Number Guessing Game",
    link: "https://github.com/Jacobshin04/1a1b",
    thumbnail: "/projects/1a1b.jpg",
  },
  {
    title: "Currently shipping: Internal ops tooling",
    link: "#about",
    thumbnail: "/projects/shipping.svg",
  },
  {
    title: "CrowdTier",
    link: "https://crowdtier.vercel.app/b/a16b6974-e3e4-4033-93a8-e92287a71106",
    thumbnail: "/projects/crowdtier.png",
  },
  {
    title: "Window Shop — UCB CalHacks DeCal",
    link: "https://github.com/dpshah1/window-shopping",
    thumbnail: "/projects/WindowShop.png",
  },
];

export type Stat = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
};

export const stats: Stat[] = [
  { label: "rows backfilled in one prod migration", value: 4537 },
  { label: "PRs shipped in 4 weeks", value: 34 },
  { label: "months · intern\n→ full-time conversion", value: 5 },
  { label: "Linear tickets closed", value: 42 },
];

// Projects (used in section 9 grid)
export type ProjectCard = {
  title: string;
  description: string;
  link: string;
  external?: boolean;
  thumbnail?: string;
  stack: string[];
};

export const projectCards: ProjectCard[] = [
  {
    title: "TabSnap",
    description:
      "Snip, crop, and rearrange pages from guitar tab PDFs into custom practice sets.",
    link: "https://github.com/Jacobshin04/TabSnap",
    external: true,
    thumbnail: "/projects/tabsnap.png",
    stack: ["Next.js 16", "React 19", "pdf-lib", "pdfjs-dist", "Tailwind 4"],
  },
  {
    title: "CrowdTier",
    description:
      "Real-time tier-list builder. Drag, drop, share — friends edit the same board live.",
    link: "https://crowdtier.vercel.app/b/a16b6974-e3e4-4033-93a8-e92287a71106",
    external: true,
    thumbnail: "/projects/crowdtier.png",
    stack: ["Next.js 16", "Supabase", "@dnd-kit", "Zustand", "Framer Motion"],
  },
  {
    title: "GitLit — CalHacks 12.0",
    description:
      "AI code review and API testing on every PR, surfaced in a 3D dashboard. CalHacks 12.0.",
    link: "https://github.com/Jacobshin04/CalHacks12.0",
    external: true,
    thumbnail: "/projects/gitlit.jpg",
    stack: ["Next.js 15", "Three.js", "NextAuth", "Framer Motion", "Tailwind 4"],
  },
  {
    title: "Trash To Treasures — CalHacks 11.0",
    description:
      "Marketplace for upcycling waste into useful goods.\n\n**Won 1st place** in PepsiCo's sustainability category at Cal Hacks — 2400+ hackers.",
    link: "https://github.com/garvcodes/sustainableshowcase",
    external: true,
    thumbnail: "/projects/TrashToTreasures.jpg",
    stack: ["React", "Firebase", "Node.js"],
  },
  {
    title: "Window Shop",
    description:
      "UCB CalHacks DeCal (student-taught class) — e-commerce showcase app with rich visual layouts.",
    link: "https://github.com/dpshah1/window-shopping",
    external: true,
    thumbnail: "/projects/WindowShop.png",
    stack: ["React", "JavaScript", "CSS"],
  },
  {
    title: "Arabic Verb Pattern Learner",
    description:
      "Teaches Arabic verb conjugation patterns with audio playback and practice modes.",
    link: "https://github.com/Jacobshin04/arabicLearningWebsite",
    external: true,
    thumbnail: "/projects/ArabicLearningApp.jpg",
    stack: ["React", "TypeScript"],
  },
  {
    title: "Multi-Cipher Encryption Tool",
    description:
      "Classical ciphers (Caesar, Vigenère, etc.) — encode and decode through a CLI.\n\nEarned the **Stephen L. Plett Discrete Math Award** at Fullerton College, out of 900+ STEM students.",
    link: "https://github.com/Jacobshin04/Crypto",
    external: true,
    thumbnail: "/projects/Cryptography.jpg",
    stack: ["C++", "Cryptography"],
  },
  {
    title: "1a1b Number Guessing Game",
    description:
      "Bulls-and-cows number-guessing game with feedback-aware hint logic.",
    link: "https://github.com/Jacobshin04/1a1b",
    external: true,
    thumbnail: "/projects/1a1b.jpg",
    stack: ["C++", "Game Logic"],
  },
];

// Experience timeline
// Bullets use { verb, rest } so the verb can be highlighted in render.
export type Bullet = { verb: string; rest: string };
export type Role = {
  title: string;
  company: string;
  companyUrl?: string;
  companyLogo?: string;
  dates: string;
  location: string;
  bullets: Bullet[];
  tags?: string[];
};

export const roles: Role[] = [
  {
    title: "Software Engineer",
    company: "Curious Cardinals",
    companyUrl: "https://curiouscardinals.com",
    companyLogo: "/logos/companies/cc.jpeg",
    dates: "June 2026 – Present",
    location: "San Francisco, CA · Remote / Hybrid",
    bullets: [
      { verb: "Returning", rest: "full-time after the internship." },
      { verb: "Owning", rest: "operational tooling, marketplace UX, and new product surfaces end-to-end." },
    ],
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "BullMQ", "Stripe"],
  },
  {
    title: "Software Engineering Intern",
    company: "Curious Cardinals",
    companyUrl: "https://curiouscardinals.com",
    companyLogo: "/logos/companies/cc.jpeg",
    dates: "January 2026 – May 2026",
    location: "San Francisco, CA · Remote",
    bullets: [
      { verb: "Named", rest: "Technical Owner of a major Q1 feature launch in week one; shipped on schedule in four weeks." },
      { verb: "Designed", rest: "and shipped a multi-table production backfill across the marketplace schema." },
      { verb: "Built", rest: "schema migrations, idempotent background workers, and personalized SMS/email pipelines with deep-linked URLs." },
      { verb: "Building", rest: "internal ops tooling that replaces manual weekly workflows — lifecycle batching with hybrid ORM + raw SQL queries." },
      { verb: "Led", rest: "the technical design to decouple two coupled internal pipelines." },
    ],
    tags: ["Prisma", "BullMQ", "Twilio", "SendGrid", "Production migrations"],
  },
  {
    title: "Research Assistant — Show Your Work (NSF)",
    company: "UC Berkeley School of Education",
    companyUrl: "https://bse.berkeley.edu/",
    companyLogo: "/logos/companies/ucb-soe.jpeg",
    dates: "June 2025 – January 2026",
    location: "Berkeley, CA · Hybrid",
    bullets: [
      { verb: "Studied", rest: "how 8 K-12 teachers use computational notebooks with local data; designed scaffolding to help teachers integrate them into their classrooms." },
      { verb: "Co-authored", rest: "a peer-reviewed publication in ZDM – Mathematics Education (May 2026)." },
    ],
    tags: ["Jupyter", "Research", "Ed-tech", "Publication"],
  },
  {
    title: "Software Engineer (Contract — Engineering Lead)",
    company: "Cinesis",
    companyLogo: "/logos/companies/cinesis.png",
    dates: "August 2025 – October 2025",
    location: "Part-time · Remote",
    bullets: [
      { verb: "Mentored", rest: "a team of interns through the hiring loop, onboarding, and technical guidance." },
      { verb: "Designed", rest: "FastAPI + MongoDB workflows for automated load booking and subscription billing; helped set the engineering roadmap." },
    ],
    tags: ["FastAPI", "MongoDB", "Engineering lead"],
  },
  {
    title: "Software Engineering Intern — Full Stack & Mobile",
    company: "Cinesis",
    companyLogo: "/logos/companies/cinesis.png",
    dates: "May 2025 – August 2025",
    location: "Berkeley, CA · On-site",
    bullets: [
      { verb: "Led", rest: "full-stack feature refactors that cut backend data redundancy ~30%." },
      { verb: "Shipped", rest: "the company's first PWA, optimizing 10+ core pages for mobile and accessibility." },
      { verb: "Designed", rest: "automated communication workflows; engagement rose within the first week." },
    ],
    tags: ["React", "React Native", "PWA"],
  },
  {
    title: "E-commerce Intern",
    company: "Le Zohar",
    companyUrl: "https://lezohar.shop/",
    companyLogo: "/logos/companies/lezohar.png",
    dates: "June 2024 – August 2024",
    location: "Gwangju, South Korea",
    bullets: [
      { verb: "Built", rest: "and launched Le Zohar's first Shopify website, uploading 90+ products." },
      { verb: "Customized", rest: "Shopify templates in JS + CSS for the product display." },
      { verb: "Enabled", rest: "Le Zohar's Magic New York 2024 exhibition via their first online presence." },
    ],
    tags: ["Shopify", "JavaScript", "CSS"],
  },
  {
    title: "STEM Curriculum Intern",
    company: "PYE Education",
    companyUrl: "https://www.pyeprep.com/",
    companyLogo: "/logos/companies/pye.jpeg",
    dates: "September 2023 – July 2024",
    location: "Remote, NY",
    bullets: [
      { verb: "Created", rest: "9 online STEM projects for young students, including videos, quizzes, and experiment procedures using VEED.IO." },
      { verb: "Designed", rest: "activities — like a Macy's Parade unit — that taught Charles's Law and magnetism." },
    ],
    tags: ["Curriculum design", "VEED.IO"],
  },
];

// "At Berkeley" — compact card section for student leadership / community work.
export type Activity = {
  title: string;
  org: string;
  orgUrl?: string;
  dates: string;
  location: string;
  bullets: Bullet[];
  tags?: string[];
  image?: string;
};

export type Publication = {
  title: string;
  authors: string;
  journal: string;
  date: string;
  doi: string;
  doiUrl: string;
  abstract: string;
  tags?: string[];
};

export const publications: Publication[] = [
  {
    title:
      "Open science meets orange skies: K-12 educators' engagement with computational notebooks to explore scientific events with human impacts",
    authors:
      "Michelle H. Wilkerson, Jung Min Shin (Jacob Shin), Sun Young Ban",
    journal: "ZDM – Mathematics Education",
    date: "May 2026",
    doi: "10.1007/s11858-026-01798-0",
    doiUrl: "https://doi.org/10.1007/s11858-026-01798-0",
    abstract:
      "NSF-funded research with the ***Show Your Work*** project: how do K–12 teachers actually engage with computational notebooks when the data is local and personal?\n\nWe studied 8 teachers working with air quality data from **Orange Skies Day** — the September 2020 wildfire smoke event that turned the Bay Area sky red.\n\nFound three modes of interaction: interpreting the phenomenon, working with the dataset, or integrating both. Implications for teacher education and computational literacy.",
    tags: ["Peer-reviewed", "NSF-funded", "Ed-tech research"],
  },
];

export const activities: Activity[] = [
  {
    title: "CS70 Mentor — Senior + Junior",
    org: "Computer Science Mentors (CSM)",
    orgUrl: "https://csmentors.berkeley.edu/",
    dates: "February 2025 – January 2026",
    location: "UC Berkeley · On-site",
    image: "/photos/csm.jpeg",
    bullets: [
      { verb: "Led", rest: "weekly CS70 (Discrete Math + Probability) sessions across two semesters." },
      { verb: "Mentored", rest: "junior mentors and reviewed CS70 program materials." },
      { verb: "Developed", rest: "weekly worksheets and problem sets used across CSM mentor sessions." },
    ],
    tags: ["CS70", "Discrete Math", "Teaching"],
  },
  {
    title: "Software Development Co-Lead — Vertical Team",
    org: "Open Project (with SuperHuman)",
    dates: "February 2025 – May 2025",
    location: "UC Berkeley",
    image: "/photos/open-project.jpeg",
    bullets: [
      { verb: "Co-led", rest: "a 10-person vertical team — owned scoping, delegation, and project direction." },
      { verb: "Conducted", rest: "user research with teachers and professors to uncover key needs in an email platform." },
      { verb: "Translated", rest: "business goals into product features for the educator persona." },
    ],
    tags: ["React", "Product", "Leadership"],
  },
];

// Skills
export type SkillCategory = {
  title: string;
  description: string;
  items: string[];
  highlight: string[]; // items to badge as CC-used
};

export const skills: SkillCategory[] = [
  {
    title: "Languages & Databases",
    description: "Daily languages and the data layer.",
    items: [
      "TypeScript",
      "JavaScript",
      "Python",
      "C++",
      "C",
      "HTML5",
      "CSS3",
      "PostgreSQL",
      "Supabase",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Firestore",
    ],
    highlight: ["TypeScript", "PostgreSQL", "Supabase"],
  },
  {
    title: "Frameworks & Libraries",
    description: "The toolkit I reach for first.",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "Express.js",
      "FastAPI",
      "Tailwind CSS",
      "Prisma",
      "BullMQ",
      "Zustand",
      "Framer Motion",
      "react-pdf",
      "pdf-lib",
      "@dnd-kit",
      "Three.js",
      "NextAuth",
      "NumPy",
    ],
    highlight: ["Next.js", "Prisma", "BullMQ", "Tailwind CSS"],
  },
  {
    title: "Tools & Services",
    description: "How things ship and stay shipped.",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Netlify",
      "Fly.io",
      "Figma",
      "Linear",
      "Notion",
      "Claude Code",
      "Stripe",
      "Twilio",
      "SendGrid",
      "Jupyter",
      "LaTeX",
    ],
    highlight: ["Stripe", "Twilio", "SendGrid", "Linear", "Notion", "Claude Code"],
  },
];

// Tech stack — flat list for marquee, with optional logo paths.
export type TechItem = { name: string; logo?: string };
export const techStack: TechItem[] = [
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "Prisma", logo: "/logos/prisma.svg" },
  { name: "BullMQ" },
  { name: "Tailwind CSS", logo: "/logos/tailwindcss.svg" },
  { name: "Supabase", logo: "/logos/supabase.svg" },
  { name: "Stripe", logo: "/logos/stripe.svg" },
  { name: "Twilio", logo: "/logos/twilio.svg" },
  { name: "SendGrid", logo: "/logos/sendgrid.svg" },
  { name: "Node.js", logo: "/logos/nodejs.svg" },
  { name: "Three.js", logo: "/logos/threejs.svg" },
  { name: "Framer Motion", logo: "/logos/framer.svg" },
  { name: "Zustand" },
  { name: "Linear", logo: "/logos/linear.svg" },
  { name: "Notion", logo: "/logos/notion.svg" },
  { name: "Claude Code", logo: "/logos/anthropic.svg" },
  { name: "Vercel", logo: "/logos/vercel.svg" },
  { name: "Git", logo: "/logos/git.svg" },
];

// Education
export type Education = {
  school: string;
  degree: string;
  location: string;
  dates: string;
  status?: string;
  coursework: string[];
  logo: string;
};

export const education: Education[] = [
  {
    school: "UC Berkeley",
    degree: "BA Computer Science",
    location: "Berkeley, CA",
    dates: "August 2024 – May 2026",
    status: "Graduated May 2026",
    coursework: [
      "Efficient Algorithms",
      "Computer Architecture",
      "Discrete Math and Probability",
      "Operating Systems",
      "Internet Architecture and Protocols",
      "Artificial Intelligence",
    ],
    logo: "/projects/berkeley.svg",
  },
  {
    school: "Fullerton College",
    degree: "AS Computer Science",
    location: "Fullerton, CA",
    dates: "August 2022 – August 2024",
    coursework: [
      "Data Structures & Algorithms",
      "C Language for Math and Science",
      "Intro to Programming in C++",
    ],
    logo: "",
  },
];
