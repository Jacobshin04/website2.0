"use client";
import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
} from "motion/react";
import Link from "next/link";
import { useState } from "react";

const sections = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#publications", label: "Publications" },
  { href: "#contact", label: "Contact" },
];

const RESUME_URL =
  "https://drive.google.com/file/d/1MyUdnatyiOYBTTFDm7W_xeC9W8K1q2qk/view?usp=sharing";

export function FloatingNavbar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    setVisible(current > 600);
    // Auto-close menu when scrolling past it
    if (current < 600) setMenuOpen(false);
  });

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed top-4 inset-x-0 z-[100] mx-auto w-max max-w-[95vw]"
        >
          {/* Top pill bar */}
          <div className="flex items-center gap-1 rounded-full border border-border bg-card/50 md:bg-card/80 backdrop-blur-md px-2 py-1 md:py-1.5 shadow-sm">
            <Link
              href="#top"
              className="px-3 py-0.5 md:py-1.5 rounded-full text-xs font-mono font-semibold text-foreground hover:bg-muted transition"
              onClick={() => setMenuOpen(false)}
            >
              JS
            </Link>

            {/* Desktop: full nav inline */}
            <div className="hidden md:flex items-center gap-1">
              <span className="h-4 w-px bg-border mx-1" />
              {sections.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="px-3 py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition whitespace-nowrap"
                >
                  {s.label}
                </Link>
              ))}
              <span className="h-4 w-px bg-border mx-1" />
              <span className="relative group/tip">
                <Link
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-attr="cta-nav-resume"
                  className="px-4 py-1.5 rounded-full text-xs font-medium bg-[var(--berkeley)] text-background hover:opacity-90 transition whitespace-nowrap"
                >
                  Resume ↗
                </Link>
                <span className="pointer-events-none absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground text-background px-2.5 py-1 text-xs font-mono opacity-0 group-hover/tip:opacity-100 transition-opacity duration-150 shadow-md">
                  drive.google.com/jacob-resume
                </span>
              </span>
            </div>

            {/* Mobile: hamburger toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden ml-1 inline-flex items-center justify-center h-6 w-6 rounded-full hover:bg-muted transition"
            >
              {menuOpen ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile dropdown panel */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="md:hidden mt-2 rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-lg p-2 min-w-[220px]"
              >
                <div className="flex flex-col">
                  {sections.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setMenuOpen(false)}
                      className="px-4 py-2.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition"
                    >
                      {s.label}
                    </Link>
                  ))}
                  <div className="my-2 h-px bg-border mx-2" />
                  <Link
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-attr="cta-nav-resume-mobile"
                    onClick={() => setMenuOpen(false)}
                    className="mx-2 mb-1 px-4 py-2.5 rounded-lg text-sm font-medium bg-[var(--berkeley)] text-background hover:opacity-90 transition text-center"
                  >
                    Resume ↗
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
