import { HeroParallax } from "@/components/hero-parallax";
import { FloatingNavbar } from "@/components/floating-navbar";
import { FadeInSection } from "@/components/fade-in";
import { Lamp } from "@/components/ui/lamp";
import { BorderBeam } from "@/components/ui/border-beam";
import { NumberTicker } from "@/components/ui/number-ticker";
import { Marquee } from "@/components/ui/marquee";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { HoverEffect } from "@/components/ui/card-hover-effect";
import { Timeline } from "@/components/ui/timeline";
import { WorldGlobe } from "@/components/ui/world-globe";
import {
  products,
  stats,
  projectCards,
  roles,
  activities,
  publications,
  education,
  techStack,
} from "@/lib/data";
import { allPins, livedArcs, countries } from "@/lib/countries";
import Image from "next/image";

export default function Home() {
  return (
    <main id="top" className="bg-background text-foreground">
      <FloatingNavbar />
      <HeroParallax products={products} />

      {/* About / Currently Building */}
      <FadeInSection id="about" className="mx-auto max-w-7xl px-6 mt-24 md:mt-0 pb-32 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
              About
            </div>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-[280px,1fr] gap-8 md:gap-10 items-start">
              <div className="relative w-full sm:w-[280px] aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-muted">
                <Image
                  src="/profile.jpg"
                  alt="Jacob Shin"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 280px"
                  priority
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  End-to-end ownership. Software with human impact.
                </h2>
                <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed">
                  Software engineer at{" "}
                  <span className="text-foreground font-semibold">
                    Curious Cardinals
                  </span>
                  , an{" "}
                  <span className="text-foreground font-semibold">
                    ed-tech mentorship marketplace
                  </span>{" "}
                  in San Francisco — joining full-time after graduating{" "}
                  <span className="text-foreground font-semibold">
                    Berkeley
                  </span>
                  .
                </p>
                <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
                  I want to build software that&apos;s{" "}
                  <span className="text-foreground font-semibold">
                    rigorous and matters
                  </span>{" "}
                  — removing friction so people can focus on the work only they
                  can do.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[
                    "Next.js",
                    "TypeScript",
                    "PostgreSQL",
                    "Prisma",
                    "BullMQ",
                    "Stripe",
                    "Twilio",
                    "SendGrid",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-mono text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-8">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[var(--accent)] font-mono">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"></span>
              </span>
              Currently shipping
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-tight">
              Internal ops tooling
            </h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Replacing hours of manual weekly work.
            </p>
            <div className="mt-6 font-mono text-xs text-muted-foreground space-y-1">
              <div>→ Multi-table schema migration</div>
              <div>→ Idempotent background workers</div>
              <div>→ Hybrid ORM + raw SQL queries</div>
              <div>→ Lifecycle batching</div>
            </div>
            <BorderBeam
              size={260}
              duration={10}
              colorFrom="#FDB515"
              colorTo="#003262"
            />
          </div>
        </div>
      </FadeInSection>

      {/* Education — moved right after About */}
      <FadeInSection id="education" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
          Education
        </div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
          School
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 relative overflow-hidden rounded-2xl border border-border bg-card p-8 md:p-10">
            {/* UC Berkeley campus photo as background — ucb1 (Sather Tower) on mobile, ucb3 on desktop */}
            <div className="absolute inset-0 pointer-events-none md:hidden">
              <Image
                src="/ucb1.jpeg"
                alt=""
                fill
                className="object-cover object-left opacity-50"
                sizes="100vw"
              />
            </div>
            <div className="absolute inset-0 pointer-events-none hidden md:block">
              <Image
                src="/ucb3.jpeg"
                alt=""
                fill
                className="object-cover opacity-50"
                sizes="66vw"
              />
            </div>
            {/* Gradient overlay — fades image on the left where text lives */}
            <div className="absolute inset-0 bg-gradient-to-r from-card/95 via-card/70 to-card/10 pointer-events-none" />
            {/* White wash behind text region (top-left) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 70% 80% at 20% 35%, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.55) 35%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <div className="text-xs uppercase tracking-widest text-[var(--gold)] font-mono">
                    Class of 2026
                  </div>
                  <h3 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight">
                    UC Berkeley
                  </h3>
                  <p className="mt-1 text-muted-foreground">
                    {education[0].degree} · {education[0].location}
                  </p>
                  <p className="mt-1 text-xs font-mono text-muted-foreground">
                    {education[0].dates}
                  </p>
                </div>
                <div className="text-6xl md:text-7xl font-bold text-[var(--berkeley)] leading-none drop-shadow-sm">
                  &apos;26
                </div>
              </div>
              <div className="mt-8">
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-3">
                  Relevant Coursework
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {education[0].coursework.map((c) => (
                    <div
                      key={c}
                      className="rounded-lg border border-border bg-card/90 backdrop-blur-sm px-4 py-2 text-sm font-mono text-foreground"
                    >
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-8">
            {/* Fullerton College photo as background */}
            <div className="absolute inset-0 pointer-events-none">
              <Image
                src="/fc2.jpeg"
                alt=""
                fill
                className="object-cover opacity-45"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-card/75 to-card/95 pointer-events-none" />
            {/* White wash behind text region (centered) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse 90% 70% at 50% 50%, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.35) 50%, transparent 85%)",
              }}
            />

            <div className="relative z-10">
              <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
                Transfer
              </div>
              <h3 className="mt-2 text-xl font-bold tracking-tight">
                Fullerton College
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {education[1].degree}
              </p>
              <p className="mt-1 text-xs font-mono text-muted-foreground">
                {education[1].dates}
              </p>
              <ul className="mt-6 space-y-1.5 text-xs font-mono text-foreground/85">
                {education[1].coursework.map((c) => (
                  <li key={c}>· {c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </FadeInSection>


      {/* Featured project — full-bleed TabNote moment */}
      <FadeInSection
        id="featured-project"
        className="relative py-20 md:py-32"
        style={{
          background:
            "linear-gradient(to bottom, #FAFAFA 0%, #FBF7EC 18%, #FBF7EC 82%, #FAFAFA 100%)",
        }}
      >
        <Lamp>
          <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
            Currently building
          </div>
          <h2 className="mt-4 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Built solo. Used daily.
          </h2>
        </Lamp>

        {/* TabNote heading only — above screenshot */}
        <div className="mt-12 md:mt-16 mx-auto max-w-2xl px-6 text-center">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tight">
            TabNote
          </h3>
          <div className="mt-4 h-px w-16 bg-[var(--berkeley)] mx-auto" />
        </div>

        {/* Full-bleed screenshot — 85vw */}
        <div className="mt-10 md:mt-14 mx-auto w-[85vw] max-w-[1700px]">
          <Image
            src="/projects/tabnote.png"
            alt="TabNote app — guitar tab practice with PDF auto-scroll and metronome"
            width={2400}
            height={1500}
            className="w-full h-auto rounded-2xl shadow-[0_30px_80px_-20px_rgba(0,0,0,0.25)]"
            unoptimized
            priority
          />
        </div>

        {/* TabNote description block — under screenshot */}
        <div className="mt-14 md:mt-20 mx-auto max-w-4xl px-6">
          <div className="space-y-6 text-lg md:text-2xl text-muted-foreground leading-relaxed">
            <p>
              I wanted an auto-scroll guitar tab app with a built-in metronome.
              The App Store had a few for $2–3, none did what I needed. So I
              built it.
            </p>
            <p>
              Hands-free practice, per-song memory, smart song flow.{" "}
              <span className="text-foreground font-semibold">Built solo.</span>{" "}
              Shipped, used, still iterating.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <span className="relative group">
              <a
                href="https://tabnote-music.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg md:text-xl font-mono font-semibold text-[var(--gold)] underline decoration-[var(--gold)]/40 decoration-2 underline-offset-[6px] hover:decoration-[var(--gold)] hover:text-[var(--berkeley)] transition"
              >
                tabnote.app →
              </a>
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md">
                tabnote-music.vercel.app
              </span>
            </span>
            <span className="relative group">
              <a
                href="https://github.com/Jacobshin04/TabNote"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-lg md:text-xl font-mono font-semibold text-[var(--gold)] underline decoration-[var(--gold)]/40 decoration-2 underline-offset-[6px] hover:decoration-[var(--gold)] hover:text-[var(--berkeley)] transition"
              >
                github.com/TabNote →
              </a>
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md">
                github.com/Jacobshin04/TabNote
              </span>
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              "Next.js 16",
              "TypeScript",
              "Supabase",
              "react-pdf",
              "Zustand",
              "IndexedDB",
              "Tailwind 4",
            ].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </FadeInSection>

      {/* Projects grid — Card Hover Effect */}
      <FadeInSection id="projects" className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
          More projects
        </div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
          What I&apos;ve shipped
        </h2>
        <HoverEffect
          items={projectCards.map((p) => ({
            title: p.title,
            description: p.description,
            link: p.link,
            external: p.external,
            thumbnail: p.thumbnail,
            stack: p.stack,
          }))}
        />
      </FadeInSection>

      {/* Experience Timeline */}
      <FadeInSection id="experience" className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 mb-6">
          <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
            Experience
          </div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Roles, in order
          </h2>
        </div>
        <Timeline
          data={roles.map((role) => ({
            title: role.dates,
            content: (
              <div key={`${role.company}-${role.dates}`}>
                <div className="flex items-center gap-3">
                  {role.companyLogo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={role.companyLogo}
                      alt={`${role.company} logo`}
                      className="h-12 w-12 rounded-md object-cover shrink-0 border border-border"
                    />
                  )}
                  <h3 className="text-xl md:text-2xl font-bold tracking-tight">
                    {role.title}
                    {role.companyUrl ? (
                      <>
                        {" · "}
                        <a
                          href={role.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--berkeley)] hover:underline"
                        >
                          {role.company}
                        </a>
                      </>
                    ) : (
                      ` · ${role.company}`
                    )}
                  </h3>
                </div>
                <p className="mt-1 text-xs font-mono text-muted-foreground">
                  {role.location}
                </p>
                <ul className="mt-4 space-y-2 text-sm md:text-base text-muted-foreground leading-relaxed">
                  {role.bullets.map((b, i) => (
                    <li
                      key={`${role.company}-bullet-${i}`}
                      className="flex gap-2"
                    >
                      <span className="text-[var(--gold)] mt-1">→</span>
                      <span>
                        <span className="font-semibold text-foreground">
                          {b.verb}
                        </span>{" "}
                        {b.rest}
                      </span>
                    </li>
                  ))}
                </ul>
                {role.tags && role.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {role.tags.map((tag) => (
                      <span
                        key={`${role.company}-tag-${tag}`}
                        className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {role.company === "Curious Cardinals" &&
                  role.title === "Software Engineering Intern" && (
                    <div className="mt-6 pt-6 border-t border-border">
                      <div className="text-xs uppercase tracking-widest text-muted-foreground font-mono mb-4">
                        By the numbers · 4 weeks · Q1 2026
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat) => (
                          <div
                            key={stat.label}
                            className="rounded-xl border border-border bg-card p-4"
                          >
                            <div className="flex items-baseline gap-1 text-3xl md:text-4xl font-bold tracking-tight text-[var(--berkeley)]">
                              <NumberTicker
                                value={stat.value}
                                className="text-[var(--berkeley)]"
                              />
                              {stat.suffix && <span>{stat.suffix}</span>}
                            </div>
                            <div className="mt-2 text-xs text-muted-foreground leading-snug whitespace-pre-line">
                              {stat.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            ),
          }))}
        />
      </FadeInSection>

      {/* Publications */}
      <FadeInSection
        id="publications"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
          Publications
        </div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
          Published research
        </h2>
        <div className="mt-10 space-y-6">
          {publications.map((pub) => (
            <article
              key={pub.doi}
              className="rounded-2xl border border-border bg-card p-8 md:p-10"
            >
              <div className="grid grid-cols-1 sm:grid-cols-[360px_1fr] gap-8 md:gap-10">
                {/* Paper thumbnail — first page render */}
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-[3/4] w-full sm:w-[360px] rounded-md overflow-hidden border border-border bg-muted shadow-md hover:shadow-lg transition-shadow shrink-0 self-start"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/publications/syw-thumb.png"
                    alt="First page of the ZDM Mathematics Education paper"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </a>

                <div>
                  <div className="flex items-baseline justify-between gap-4 flex-wrap">
                    <div className="text-xs uppercase tracking-widest text-[var(--gold)] font-mono">
                      {pub.journal} · {pub.date}
                    </div>
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-muted-foreground hover:text-[var(--berkeley)] transition"
                    >
                      DOI {pub.doi} ↗
                    </a>
                  </div>
                  <h3 className="mt-3 text-xl md:text-2xl font-bold tracking-tight leading-snug">
                    {pub.title}
                  </h3>
                  <p className="mt-3 text-sm font-mono text-muted-foreground">
                    {pub.authors}
                  </p>
                  <div className="mt-5 space-y-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                    {pub.abstract.split(/\n\n+/).map((para, i) => (
                      <p key={i}>
                        {para
                          .split(/(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*)/g)
                          .map((part, j) => {
                            if (part.startsWith("***") && part.endsWith("***")) {
                              return (
                                <strong
                                  key={j}
                                  className="font-semibold italic text-foreground"
                                >
                                  {part.slice(3, -3)}
                                </strong>
                              );
                            }
                            if (part.startsWith("**") && part.endsWith("**")) {
                              return (
                                <strong
                                  key={j}
                                  className="font-semibold text-foreground"
                                >
                                  {part.slice(2, -2)}
                                </strong>
                              );
                            }
                            return <span key={j}>{part}</span>;
                          })}
                      </p>
                    ))}
                  </div>
                  {pub.tags && pub.tags.length > 0 && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {pub.tags.map((tag) => (
                        <span
                          key={`${pub.doi}-tag-${tag}`}
                          className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-mono text-muted-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-8">
                    <span className="relative group/tip inline-block">
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-attr="cta-publication"
                        className="inline-flex items-center gap-2 rounded-full bg-[var(--berkeley)] px-7 py-3.5 text-base font-semibold text-white shadow-md hover:shadow-lg hover:opacity-95 transition"
                      >
                        Read the paper ↗
                      </a>
                      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 shadow-md">
                        doi.org/{pub.doi}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </FadeInSection>

      {/* At Berkeley — student leadership / community work */}
      <FadeInSection
        id="at-berkeley"
        className="mx-auto max-w-7xl px-6 py-16 md:py-24"
      >
        <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
          At Berkeley
        </div>
        <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
          Teaching and team leadership
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {activities.map((act) => (
            <div
              key={act.title}
              className="rounded-2xl border border-border bg-card overflow-hidden"
            >
              <div className="p-8">
              <div className="flex items-start gap-4">
                {act.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={act.image}
                    alt={`${act.title} context`}
                    className="h-14 w-14 rounded-lg object-cover shrink-0 border border-border"
                  />
                )}
                <div>
                  <h3 className="text-lg font-bold tracking-tight">
                    {act.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {act.orgUrl ? (
                      <a
                        href={act.orgUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--berkeley)] hover:underline"
                      >
                        {act.org}
                      </a>
                    ) : (
                      act.org
                    )}
                  </p>
                  <p className="mt-1 text-xs font-mono text-muted-foreground">
                    {act.dates} · {act.location}
                  </p>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground leading-relaxed">
                {act.bullets.map((b, i) => (
                  <li
                    key={`${act.title}-bullet-${i}`}
                    className="flex gap-2"
                  >
                    <span className="text-[var(--gold)] mt-1">→</span>
                    <span>
                      <span className="font-semibold text-foreground">
                        {b.verb}
                      </span>{" "}
                      {b.rest}
                    </span>
                  </li>
                ))}
              </ul>
              {act.tags && act.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {act.tags.map((tag) => (
                    <span
                      key={`${act.title}-tag-${tag}`}
                      className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-mono text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              </div>
            </div>
          ))}
        </div>
      </FadeInSection>

      {/* Tech stack Marquee — moved here, right before Contact, as a quick-reference end-of-page toolbox */}
      <FadeInSection className="py-16 md:py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 mb-10">
          <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
            Stack
          </div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold tracking-tight">
            Tools I ship with
          </h2>
        </div>
        <div className="relative">
          {(() => {
            const n = techStack.length;
            // Mobile: 3 rows
            const m1 = Math.ceil(n / 3);
            const m2 = Math.ceil((2 * n) / 3);
            const mRow1 = techStack.slice(0, m1);
            const mRow2 = techStack.slice(m1, m2);
            const mRow3 = techStack.slice(m2);
            // Desktop: 2 rows
            const d1 = Math.ceil(n / 2);
            const dRow1 = techStack.slice(0, d1);
            const dRow2 = techStack.slice(d1);
            const chipClass =
              "inline-flex items-center gap-2 md:gap-2.5 rounded-full border border-border bg-card pl-2 md:pl-3 pr-3 md:pr-5 py-1 md:py-2 text-xs md:text-sm font-mono text-foreground mx-1.5 md:mx-2";
            const logoClass = "h-4 w-4 md:h-5 md:w-5";
            const Chip = ({ t, prefix }: { t: typeof techStack[number]; prefix: string }) => (
              <span key={`${prefix}-${t.name}`} className={chipClass}>
                {t.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={t.logo} alt="" width={20} height={20} className={logoClass} />
                )}
                {t.name}
              </span>
            );
            return (
              <>
                {/* Mobile — 3 rows */}
                <div className="md:hidden">
                  <Marquee pauseOnHover className="[--duration:60s]">
                    {mRow1.map((t) => (
                      <Chip key={`m1-${t.name}`} t={t} prefix="m1" />
                    ))}
                  </Marquee>
                  <Marquee pauseOnHover reverse className="[--duration:75s] mt-3">
                    {mRow2.map((t) => (
                      <Chip key={`m2-${t.name}`} t={t} prefix="m2" />
                    ))}
                  </Marquee>
                  <Marquee pauseOnHover className="[--duration:90s] mt-3">
                    {mRow3.map((t) => (
                      <Chip key={`m3-${t.name}`} t={t} prefix="m3" />
                    ))}
                  </Marquee>
                </div>
                {/* Desktop — 2 rows */}
                <div className="hidden md:block">
                  <Marquee pauseOnHover className="[--duration:60s]">
                    {dRow1.map((t) => (
                      <Chip key={`d1-${t.name}`} t={t} prefix="d1" />
                    ))}
                  </Marquee>
                  <Marquee pauseOnHover reverse className="[--duration:80s] mt-4">
                    {dRow2.map((t) => (
                      <Chip key={`d2-${t.name}`} t={t} prefix="d2" />
                    ))}
                  </Marquee>
                </div>
              </>
            );
          })()}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent" />
        </div>
      </FadeInSection>

      {/* Resume */}
      <FadeInSection
        id="resume"
        className="mx-auto max-w-7xl px-6 pt-28 md:pt-40 pb-4 md:pb-6"
      >
        <div className="rounded-2xl border border-border bg-card p-8 md:p-10 flex flex-col items-start">
          <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
            Resume
          </div>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight">
            Want the full picture?
          </h2>
          <p className="mt-3 text-muted-foreground">
            One-page PDF with experience, skills, and project highlights.
          </p>
          <div className="mt-6">
            <span className="relative group/tip inline-block">
              <a
                href="https://drive.google.com/file/d/1MyUdnatyiOYBTTFDm7W_xeC9W8K1q2qk/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                data-attr="cta-resume"
              >
                <ShimmerButton
                  className="shadow-xl"
                  shimmerColor="#FDB515"
                  background="rgba(0, 50, 98, 1)"
                  borderRadius="100px"
                >
                  <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white">
                    Open resume on Drive ↗
                  </span>
                </ShimmerButton>
              </a>
              <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 shadow-md">
                drive.google.com/jacob-resume
              </span>
            </span>
          </div>
        </div>
      </FadeInSection>

      {/* Contact / Say Hi — photo left, form right */}
      <FadeInSection
        id="contact"
        className="mx-auto max-w-7xl px-6 pt-4 md:pt-6 pb-16 md:pb-24"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-stretch rounded-2xl border border-border bg-card overflow-hidden">
          {/* Photo — left column, full height */}
          <div className="relative min-h-[420px] md:min-h-0 bg-muted">
            <Image
              src="/casual.jpg"
              alt="Jacob at CalHacks 12.0"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>

          {/* Contact details — right column */}
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
              Contact
            </div>
            <h3 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
              Say hi
            </h3>
            <div className="mt-6 space-y-4 text-lg">
              <a href="mailto:jacob_shin@berkeley.edu" className="block group">
                <div className="text-sm text-muted-foreground">
                  Email · Berkeley
                </div>
                <div className="text-foreground group-hover:text-[var(--berkeley)] transition">
                  jacob_shin@berkeley.edu
                </div>
              </a>
              <a href="mailto:k.jacobshin@gmail.com" className="block group">
                <div className="text-sm text-muted-foreground">
                  Email · Personal
                </div>
                <div className="text-foreground group-hover:text-[var(--berkeley)] transition">
                  k.jacobshin@gmail.com
                </div>
              </a>
              <div>
                <div className="text-sm text-muted-foreground">
                  Phone
                </div>
                <div className="text-foreground">
                  +1 562-966-1916
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <span className="relative group/tip">
                  <a
                    href="https://www.linkedin.com/in/jacob-shin-cs"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-attr="cta-linkedin"
                    className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-base font-medium hover:bg-[var(--berkeley)] hover:text-background hover:border-[var(--berkeley)] transition"
                  >
                    LinkedIn
                  </a>
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 shadow-md">
                    linkedin.com/in/jacob-shin-cs
                  </span>
                </span>
                <span className="relative group/tip">
                  <a
                    href="https://github.com/Jacobshin04"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-attr="cta-github"
                    className="inline-flex items-center rounded-full border border-border bg-muted px-5 py-2 text-base font-medium hover:bg-[var(--berkeley)] hover:text-background hover:border-[var(--berkeley)] transition"
                  >
                    GitHub
                  </a>
                  <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 shadow-md">
                    github.com/Jacobshin04
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      <footer className="mx-auto max-w-7xl px-6 py-12 border-t border-border">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10 md:gap-12">
          {/* Left: SO FAR block */}
          <div className="text-sm text-muted-foreground">
            <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
              So far
            </div>
            <div
              className="mt-1 text-sm text-foreground tracking-wide"
              style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
            >
              Seoul → Yongin → Fullerton → Berkeley
            </div>
            {/* Divider + signature: desktop only (mobile shows them at the very bottom) */}
            <div className="hidden md:block">
              <div className="my-3 h-px w-32 bg-border" />
              <div className="font-mono text-xs">
                Jacob Shin · {new Date().getFullYear()}
              </div>
            </div>
          </div>

          {/* Right: 21 countries label + globe + marquee */}
          <div className="flex flex-col gap-2 w-full md:w-auto">
            <div className="text-sm uppercase tracking-widest text-[var(--gold)] font-mono font-semibold">
              21 countries
            </div>
            <div className="flex items-center gap-4">
              {/* Globe — smaller on mobile so globe + marquee fit within viewport */}
              <div className="w-[150px] md:w-[260px] shrink-0">
                <WorldGlobe pins={allPins} arcs={livedArcs} />
              </div>

              {/* Animated country marquee */}
              <div
                className="relative h-[150px] md:h-[260px] overflow-hidden flex flex-1 md:flex-initial"
                style={{ ["--gap" as string]: "0.4rem" }}
              >
                <Marquee
                  vertical
                  pauseOnHover
                  className="[--duration:55s]"
                >
                  {countries.map((c) => (
                    <div
                      key={c.name}
                      className="flex items-center gap-2 px-3 py-1 text-xs text-muted-foreground tracking-wide"
                      style={{ fontFamily: "var(--font-geist-mono), ui-monospace, monospace" }}
                    >
                      <span className="inline-block h-1 w-1 rounded-full bg-[var(--berkeley)] shrink-0" />
                      {c.name}
                    </div>
                  ))}
                </Marquee>
                <div className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-background to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-background to-transparent" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-only: divider + signature pinned to the very bottom of footer */}
        <div className="md:hidden mt-8">
          <div className="h-px w-full bg-border" />
          <div className="mt-3 font-mono text-xs text-muted-foreground">
            Jacob Shin · {new Date().getFullYear()}
          </div>
        </div>
      </footer>
    </main>
  );
}
