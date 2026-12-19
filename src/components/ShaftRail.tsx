"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * A lift shaft along the right edge. The car travels down with the page;
 * the counterweight on the other rail travels up, as it does in a real lift.
 */
export default function ShaftRail() {
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.6 });
  const car = useTransform(p, (v) => `calc(${v} * (100% - 28px))`);
  const weight = useTransform(p, (v) => `calc(${1 - v} * (100% - 18px))`);
  const cable = useTransform(p, (v) => `calc(${v} * (100% - 28px))`);

  return (
    <div className="pointer-events-none fixed bottom-8 right-5 top-24 z-40 hidden w-6 xl:block" aria-hidden>
      {/* Guide rails */}
      <span className="absolute inset-y-0 left-0 w-px bg-ink/15" />
      <span className="absolute inset-y-0 right-0 w-px bg-ink/15" />
      {/* Floor ticks */}
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} className="absolute left-0 h-px w-1.5 bg-ink/25" style={{ top: `${(i / 8) * 100}%` }} />
      ))}
      {/* Hoist cable */}
      <motion.span className="absolute left-[7px] top-0 w-px bg-ink/30" style={{ height: cable }} />
      {/* Car */}
      <motion.span
        className="absolute left-[1px] h-7 w-3 rounded-[2px] border border-signal bg-white shadow-[0_0_0_3px_rgb(192_20_31/0.08)]"
        style={{ top: car }}
      >
        <span className="absolute inset-x-[2px] top-1/2 h-px bg-signal/50" />
      </motion.span>
      {/* Counterweight */}
      <motion.span className="absolute right-[1px] h-[18px] w-2 rounded-[1px] bg-ink/35" style={{ top: weight }} />
    </div>
  );
}
