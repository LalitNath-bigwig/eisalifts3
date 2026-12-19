"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Fades and slides content in once, from the side or from below. */
export function Reveal({
  children,
  from = "up",
  delay = 0,
  className,
}: {
  children: ReactNode;
  from?: "up" | "left" | "right";
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const offset = { up: { y: 40 }, left: { x: -70 }, right: { x: 70 } }[from];
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline lines rise out of a mask, one after another. */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  as = "h2",
  animateOnLoad = false,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: (i: number) => string;
  delay?: number;
  as?: "h1" | "h2";
  animateOnLoad?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as === "h1" ? motion.h1 : motion.h2;
  // The heading itself is observed: the hidden lines are clipped, so they never "enter" the viewport.
  const trigger = animateOnLoad
    ? { animate: "show" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <Tag className={className} initial={reduce ? false : "hidden"} {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={`block ${lineClassName?.(i) ?? ""}`}
            variants={{
              hidden: { y: "110%" },
              show: { y: "0%", transition: { duration: 1.1, ease, delay: delay + i * 0.12 } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
