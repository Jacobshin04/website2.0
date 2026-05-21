"use client";
import React from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { TypeAnimation } from "react-type-animation";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Highlight } from "@/components/ui/highlight";

export const HeroParallax = ({
  products,
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
}) => {
  const firstRow = products.slice(0, 4);
  const secondRow = products.slice(4, 8);
  const thirdRow = products.slice(8, 12);
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1100]),
    springConfig
  );
  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1100]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );
  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );
  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [8, 0]),
    springConfig
  );
  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-350, 80]),
    springConfig
  );
  return (
    <div
      ref={ref}
      className="h-[150vh] md:h-[140vh] pt-12 pb-0 overflow-hidden antialiased relative flex flex-col self-auto [perspective:1000px] [transform-style:preserve-3d]"
    >
      <Header />
      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
        className=""
      >
        <motion.div className="flex flex-row-reverse gap-8 md:gap-20 mb-12 md:mb-20">
          {firstRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row gap-8 md:gap-20 mb-12 md:mb-20">
          {secondRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateXReverse}
              key={product.title}
            />
          ))}
        </motion.div>
        <motion.div className="flex flex-row-reverse gap-8 md:gap-20">
          {thirdRow.map((product) => (
            <ProductCard
              product={product}
              translate={translateX}
              key={product.title}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export const Header = () => {
  return (
    <div
      className="max-w-7xl relative z-50 mx-auto pt-20 md:pt-40 pb-12 md:pb-20 px-6 md:px-4 w-full left-0 top-0 isolate"
      style={{ transform: "translateZ(50px)" }}
    >
      <div className="flex items-center gap-4 md:gap-5">
        <Image
          src="/avatar.jpg"
          alt="Jacob Shin"
          width={112}
          height={112}
          className="rounded-full border-[3px] border-[var(--berkeley)] w-16 h-16 md:w-[5.5rem] md:h-[5.5rem] object-cover shrink-0"
          priority
        />
        <h1 className="text-2xl md:text-7xl font-bold tracking-tight text-foreground">
          Jacob Shin
        </h1>
      </div>
      <div className="mt-3 md:mt-4 text-xl md:text-4xl font-semibold tracking-tight text-[var(--berkeley)] min-h-[1.2em]">
        I&apos;m a{" "}
        <TypeAnimation
          sequence={[
            "Software Engineer",
            2000,
            "Web Developer",
            2000,
            "Critical Thinker",
            2000,
            "Team Player",
            2000,
            "Continuous Learner",
            2000,
          ]}
          wrapper="span"
          speed={50}
          repeat={Infinity}
          cursor
          className="text-[var(--berkeley)] underline decoration-[var(--gold)] decoration-4 underline-offset-4"
        />
      </div>
      <p className="max-w-xs md:max-w-2xl text-sm md:text-xl mt-6 text-muted-foreground">
        UC Berkeley CS &apos;26. Joining{" "}
        <span className="font-semibold text-foreground">Curious Cardinals</span>{" "}
        full-time — building the mentorship marketplace in SF.
      </p>
      <Dock
        className="mt-8 mx-0 border-border bg-card/60"
        iconSize={32}
        iconMagnification={52}
      >
        <DockIcon className="bg-muted hover:bg-foreground hover:text-background transition-colors">
          <Link
            href="https://github.com/Jacobshin04"
            target="_blank"
            aria-label="GitHub"
            className="flex h-full w-full items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.08-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.82 1.19 3.08 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.13 0 .31.21.68.79.56C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
            </svg>
          </Link>
        </DockIcon>
        <DockIcon className="bg-muted hover:bg-[var(--berkeley)] hover:text-background transition-colors">
          <Link
            href="https://www.linkedin.com/in/jacob-shin-cs"
            target="_blank"
            aria-label="LinkedIn"
            className="flex h-full w-full items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
            </svg>
          </Link>
        </DockIcon>
        <DockIcon className="bg-muted hover:bg-[var(--gold)] hover:text-foreground transition-colors">
          <Link
            href="mailto:jacob_shin@berkeley.edu"
            aria-label="Email"
            className="flex h-full w-full items-center justify-center"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="m22 7-10 6L2 7" />
            </svg>
          </Link>
        </DockIcon>
      </Dock>
    </div>
  );
};

export const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
}) => {
  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      key={product.title}
      className="group/product h-28 w-[12rem] md:h-72 md:w-[32rem] relative shrink-0"
    >
      <Link
        href={product.link}
        className="block group-hover/product:shadow-2xl"
      >
        <Image
          src={product.thumbnail}
          height="600"
          width="600"
          className="object-cover object-left-top absolute h-full w-full inset-0 rounded-xl"
          alt={product.title}
          unoptimized
        />
      </Link>
      <div className="absolute inset-0 h-full w-full opacity-0 group-hover/product:opacity-80 bg-black pointer-events-none rounded-xl transition" />
      <h2 className="absolute bottom-4 left-4 opacity-0 group-hover/product:opacity-100 text-white font-semibold transition">
        {product.title}
      </h2>
    </motion.div>
  );
};
