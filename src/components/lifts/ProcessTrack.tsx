"use client";

import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "../Reveal";

type Step = { title: string; text: string };

/* Literal class names so Tailwind generates them. */
const cols: Record<number, string> = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" };

const ease = [0.22, 1, 0.36, 1] as const;
const signal = "#c0141f"; // --color-signal; motion needs a literal colour to tween

/**
 * Build stages as a track, read like floors on a shaft. On entering view a red
 * line runs along the rail; each stop lights as the line reaches it, then its text rises.
 */
export default function ProcessTrack({
  id = "how-we-build",
  title,
  intro,
  steps,
}: {
  id?: string;
  title: string;
  intro: string;
  steps: Step[];
}) {
  const reduce = useReducedMotion();
  const n = steps.length;
  const run = 0.45 * n; // seconds for the line to cross the whole rail
  const at = (i: number) => (i / n) * run; // stop i sits i/n of the way along

  const rail = (axis: "x" | "y") => ({
    hidden: axis === "x" ? { scaleX: 0 } : { scaleY: 0 },
    show: { ...(axis === "x" ? { scaleX: 1 } : { scaleY: 1 }), transition: { duration: run, ease: "linear" as const } },
  });
  const stop = {
    hidden: { scale: 0.4, opacity: 0, backgroundColor: "#ffffff", color: signal },
    show: (i: number) => ({
      scale: 1,
      opacity: 1,
      backgroundColor: signal,
      color: "#ffffff",
      transition: { delay: at(i), duration: 0.5, ease },
    }),
  };
  const body = {
    hidden: { opacity: 0, y: 16 },
    show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: at(i) + 0.15, duration: 0.8, ease } }),
  };

  return (
    <section id={id} className="scroll-mt-16 bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <h2 className="wide max-w-[24ch] text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-mute">{intro}</p>
        </Reveal>

        <motion.ol
          className={`relative mt-14 grid gap-10 lg:gap-6 ${cols[n] ?? "lg:grid-cols-5"}`}
          role="list"
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        >
          {/* Grey rail, with the red progress line drawn over it */}
          <span className="absolute left-[11px] top-3 bottom-3 w-px bg-line lg:left-0 lg:right-0 lg:top-[11px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden />
          <motion.span variants={rail("y")} className="absolute left-[11px] top-3 bottom-3 w-px origin-top bg-signal lg:hidden" aria-hidden />
          <motion.span variants={rail("x")} className="absolute inset-x-0 top-[11px] hidden h-px origin-left bg-signal lg:block" aria-hidden />

          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-12">
              <motion.span
                custom={i}
                variants={stop}
                className="tabular absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-signal bg-signal text-[11px] font-medium text-white"
                aria-hidden
              >
                {i + 1}
              </motion.span>
              <motion.div custom={i} variants={body}>
                {/* Two-line slot keeps every description on the same baseline */}
                <h3 className="wide text-[clamp(1.15rem,1.4vw,1.3rem)] lg:min-h-[2lh]">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-mute">{s.text}</p>
              </motion.div>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
