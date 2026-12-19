"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Pinned landing: brushed steel doors hold the headline, then slide apart
 * as you scroll to reveal the lobby behind them.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const left = useTransform(p, [0.05, 0.6], ["0%", reduce ? "0%" : "-100%"]);
  const right = useTransform(p, [0.05, 0.6], ["0%", reduce ? "0%" : "100%"]);
  const headOpacity = useTransform(p, [0, 0.25], [1, 0]);
  const headY = useTransform(p, [0, 0.25], ["0%", "-12%"]);
  const imgScale = useTransform(p, [0.05, 0.9], [1.18, 1]);
  const revealOpacity = useTransform(p, [0.45, 0.75], [0, 1]);
  const revealY = useTransform(p, [0.45, 0.75], [40, 0]);

  return (
    <section id="top" ref={ref} className={reduce ? "relative" : "relative h-[240vh]"}>
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-graphite">
        {/* Behind the doors */}
        <motion.div className="absolute inset-0" style={{ scale: reduce ? 1 : imgScale }}>
          <Image src="/img/lobby.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(29_31_33/0.88)_0%,rgb(29_31_33/0.25)_55%,rgb(29_31_33/0.1)_100%)]" />

        <motion.div
          className="absolute inset-x-0 bottom-0 mx-auto max-w-[1440px] px-5 pb-14 text-white sm:px-10 sm:pb-20"
          style={reduce ? undefined : { opacity: revealOpacity, y: revealY }}
        >
          <p className="wide max-w-[18ch] text-[clamp(2rem,4.4vw,4rem)]">Designed and built in Noida, for every floor in India.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#range" className="rounded-full bg-white px-7 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-mist">
              See the range
            </a>
            <a href="#enquiry" className="rounded-full border border-white/40 px-7 py-3 text-[15px] font-medium text-white transition-colors hover:border-white">
              Get a quote
            </a>
          </div>
        </motion.div>

        {/* Doors */}
        {!reduce && (
          <>
            <motion.div className="brushed absolute inset-y-0 left-0 w-1/2 border-r border-black/10" style={{ x: left }}>
              <span className="absolute right-6 top-1/2 h-24 w-[3px] -translate-y-1/2 rounded-full bg-black/10" />
            </motion.div>
            <motion.div className="brushed absolute inset-y-0 right-0 w-1/2 border-l border-white/40" style={{ x: right }}>
              <span className="absolute left-6 top-1/2 h-24 w-[3px] -translate-y-1/2 rounded-full bg-black/10" />
            </motion.div>
          </>
        )}

        {/* Headline on the closed doors */}
        {!reduce && (
          <motion.div
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
            style={{ opacity: headOpacity, y: headY }}
          >
            <motion.h1
              className="wide max-w-[14ch] text-[clamp(2.6rem,7.4vw,7.25rem)] text-ink"
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.2, ease, delay: 0.2 }}
            >
              The ideal solution for all vertical transport
            </motion.h1>
            <motion.p
              className="mt-10 flex items-center gap-3 text-[13px] text-ink/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <span className="relative block h-8 w-[18px] rounded-full border border-ink/30">
                <motion.span
                  className="absolute left-1/2 top-1.5 h-1.5 w-[3px] -translate-x-1/2 rounded-full bg-signal"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                />
              </span>
              Scroll to open
            </motion.p>
          </motion.div>
        )}
        {reduce && <h1 className="sr-only">The ideal solution for all vertical transport</h1>}
      </div>
    </section>
  );
}
