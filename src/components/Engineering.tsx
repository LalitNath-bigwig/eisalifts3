"use client";

import { motion, MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { technologies } from "@/content";
import { Reveal } from "./Reveal";

const WIRES = 14;
const H = 360;
const MID = H / 2;

function Wire({ i, t }: { i: number; t: MotionValue<number> }) {
  const spread = 24 + (i * (H - 48)) / (WIRES - 1);
  // Each wire's run between the two boxes collapses onto the single serial line.
  const d = useTransform(t, (v) => {
    const y = spread + (MID - spread) * v;
    return `M 92 ${spread} C 200 ${spread}, 230 ${y}, 320 ${y} S 440 ${spread}, 548 ${spread}`;
  });
  const opacity = useTransform(t, [0, 0.85, 1], [0.55, 0.3, i === Math.floor(WIRES / 2) ? 1 : 0]);
  return <motion.path d={d} style={{ opacity }} className="fill-none stroke-white" strokeWidth={1.2} />;
}

export default function Engineering() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "center 45%"] });
  const t = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
  const pct = useTransform(t, (v) => `${Math.round(v * 80)}%`);
  const serialOpacity = useTransform(t, [0.7, 1], [0, 1]);

  return (
    <section id="engineering" className="scroll-mt-16 bg-graphite py-24 text-white sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <h2 className="wide max-w-[16ch] text-[clamp(2.2rem,4.6vw,4.25rem)]">Less wiring. Less power. Fewer breakdowns.</h2>
        </Reveal>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-12">
          <div ref={ref} className="lg:col-span-7">
            <div className="rounded-[20px] border border-white/10 bg-graphite-2/60 p-5 sm:p-8">
              <svg viewBox="0 0 640 360" className="h-auto w-full" role="img" aria-label="Many separate control wires merging into one serial line between the controller and the lift car">
                {Array.from({ length: WIRES }).map((_, i) => (
                  <Wire key={i} i={i} t={t} />
                ))}
                <motion.path
                  d={`M 92 ${MID} L 548 ${MID}`}
                  className="fill-none stroke-signal"
                  strokeWidth={3}
                  style={{ opacity: serialOpacity }}
                />
                <rect x="20" y="120" width="72" height="120" rx="8" className="fill-graphite stroke-white/40" />
                <text x="56" y="186" textAnchor="middle" className="fill-white/70 text-[11px]">Controller</text>
                <rect x="548" y="110" width="72" height="140" rx="8" className="fill-graphite stroke-white/40" />
                <text x="584" y="186" textAnchor="middle" className="fill-white/70 text-[11px]">Lift car</text>
              </svg>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-[14px] text-white/60">Wiring and connections removed by single-wire serial technology</p>
                <motion.p className="wide tabular text-5xl text-signal">{pct}</motion.p>
              </div>
            </div>
          </div>

          <ul className="flex flex-col lg:col-span-5">
            {technologies.map((tech, i) => (
              <li key={tech.title} className="border-t border-white/10 py-7">
                <Reveal delay={i * 0.1}>
                  <h3 className="wide text-[22px]">{tech.title}</h3>
                  <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white/60">{tech.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
