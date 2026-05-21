"use client";
import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import Link from "next/link";
import React from "react";

export type HoverCardItem = {
  title: string;
  description?: string;
  link: string;
  external?: boolean;
  thumbnail?: string;
  stack?: string[];
};

export const HoverEffect = ({
  items,
  className,
}: {
  items: HoverCardItem[];
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 py-10 gap-2",
        className
      )}
    >
      {items.map((item, idx) => (
        <Link
          href={item.link}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          key={item.link + idx}
          className="relative group block p-2 h-full w-full"
        >
          <Card>
            {item.thumbnail && (
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden mb-4 border border-border">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <CardTitle>{item.title}</CardTitle>
            {item.description && <CardDescription>{item.description}</CardDescription>}
            {item.stack && item.stack.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-[opacity,transform] duration-300 ease-out">
                {item.stack.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-[10px] font-mono text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            )}
          </Card>
        </Link>
      ))}
    </div>
  );
};

export const Card = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  };
  const handleLeave = () => {
    mouseX.set(-200);
    mouseY.set(-200);
  };

  const mask = useMotionTemplate`radial-gradient(260px circle at ${mouseX}px ${mouseY}px, rgba(253,181,21,0.18), transparent 70%)`;

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn(
        "rounded-2xl h-full w-full p-5 overflow-hidden bg-card border border-border relative z-20 transition-colors duration-300",
        className
      )}
    >
      {/* Gradient ring (navy → brighter blue), masked so only the 1.5px border shows */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          padding: "1.5px",
          background: "linear-gradient(135deg, #003262, #60A5FA)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: mask }}
      />
      <div className="relative z-50">
        <div className="p-1">{children}</div>
      </div>
    </div>
  );
};

export const CardTitle = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h4 className={cn("text-foreground font-bold tracking-tight text-lg", className)}>
      {children}
    </h4>
  );
};

export const CardDescription = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  const renderInline = (text: string) =>
    text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      )
    );

  const content =
    typeof children === "string"
      ? children
          .split(/\n\n+/)
          .map((para, i) => (
            <p
              key={i}
              className={cn(
                "text-muted-foreground tracking-wide leading-relaxed text-sm",
                i === 0 ? "mt-2" : "mt-3"
              )}
            >
              {renderInline(para)}
            </p>
          ))
      : (
          <p
            className={cn(
              "mt-2 text-muted-foreground tracking-wide leading-relaxed text-sm",
              className
            )}
          >
            {children}
          </p>
        );

  return <>{content}</>;
};
