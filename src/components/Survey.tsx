"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const steps = [
  { title: "Show us the space", text: "Slowly film the shaft, pit or stairwell where the lift will go." },
  { title: "We analyse the video", text: "It finds the opening, the walls and the floor levels as you film." },
  { title: "Get the details live", text: "Measurements, the lift types that fit and what the site needs, on your screen." },
];

/** Illustrative readout only: real values come from the survey. */
const readout = [
  { label: "Opening width", value: "1,100 mm" },
  { label: "Opening height", value: "2,100 mm" },
  { label: "Shaft depth", value: "1,750 mm" },
  { label: "Pit depth", value: "1,400 mm" },
  { label: "Fits", value: "Passenger, MRL" },
];

const spring = { type: "spring", bounce: 0, duration: 0.8 } as const;

function PhoneView() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const on = inView || !!reduce;
  const t = (d: number) => (reduce ? { duration: 0 } : { ...spring, delay: d });
  const stroke = { stroke: "white", strokeWidth: 0.5, vectorEffect: "non-scaling-stroke" as const };

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[420px] sm:max-w-[540px]">
      <div className="relative mx-auto aspect-[9/17] w-[78%] rounded-[40px] bg-gradient-to-br from-[#e4e7ea] via-steel to-[#8f959b] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)] p-[9px] sm:mx-0 sm:w-[300px] lg:h-[min(600px,calc(100svh-170px))] lg:w-auto">
        <div className="relative h-full w-full overflow-hidden rounded-[31px] bg-black">
          <Image
            src="/img/open-car.jpg"
            alt="A phone camera pointed at an open lift doorway, with measurement lines drawn over it"
            fill
            sizes="300px"
            className="object-cover"
          />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-4 text-[11px] font-medium text-white">
            <span className="flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
              Live
            </span>
            <span className="rounded-full bg-black/45 px-2.5 py-1 backdrop-blur">Camera survey</span>
          </div>

          {!reduce && on && (
            <motion.div
              className="absolute inset-x-0 h-16 bg-gradient-to-b from-transparent via-white/20 to-transparent"
              initial={{ top: "-10%" }}
              animate={{ top: ["-10%", "100%"] }}
              transition={{ duration: 2.6, ease: "easeInOut", repeat: Infinity, repeatDelay: 0.6 }}
              aria-hidden
            />
          )}

          <svg viewBox="0 0 100 190" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            <motion.rect
              x="22"
              y="16"
              width="56"
              height="140"
              fill="rgb(192 20 31 / 0.10)"
              stroke="white"
              strokeWidth="0.6"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={on ? { pathLength: 1, opacity: 1 } : {}}
              transition={t(0.3)}
            />
            <motion.g initial={{ opacity: 0 }} animate={on ? { opacity: 1 } : {}} transition={t(1.1)}>
              <line x1="22" y1="164" x2="78" y2="164" {...stroke} />
              <line x1="22" y1="161" x2="22" y2="167" {...stroke} />
              <line x1="78" y1="161" x2="78" y2="167" {...stroke} />
              <line x1="86" y1="16" x2="86" y2="156" {...stroke} />
              <line x1="83" y1="16" x2="89" y2="16" {...stroke} />
              <line x1="83" y1="156" x2="89" y2="156" {...stroke} />
            </motion.g>
          </svg>
          <motion.span
            className="absolute bottom-[10%] left-1/2 -translate-x-1/2 rounded-md px-2 py-0.5 text-[11px] font-semibold bg-signal text-white"
            initial={{ opacity: 0, y: 6 }}
            animate={on ? { opacity: 1, y: 0 } : {}}
            transition={t(1.3)}
          >
            1,100 mm
          </motion.span>
          <motion.span
            className="absolute right-[3%] top-[44%] rounded-md px-1.5 py-0.5 text-[11px] font-semibold [writing-mode:vertical-rl] bg-signal text-white"
            initial={{ opacity: 0, x: 6 }}
            animate={on ? { opacity: 1, x: 0 } : {}}
            transition={t(1.45)}
          >
            2,100 mm
          </motion.span>
        </div>
      </div>

      <motion.div
        className="relative -mt-4 ml-auto w-[240px] rounded-2xl p-4 sm:absolute sm:bottom-12 sm:right-0 sm:mt-0 bg-graphite-2 text-white shadow-[0_24px_60px_-24px_rgb(0_0_0/0.7)] ring-1 ring-white/10"
        initial={{ opacity: 0, y: 16 }}
        animate={on ? { opacity: 1, y: 0 } : {}}
        transition={t(0.9)}
      >
        <p className="flex items-center justify-between text-[12px] text-white/55">
          Example reading
          <span className="flex items-center gap-1 text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
            Live
          </span>
        </p>
        <dl className="mt-2">
          {readout.map((r, i) => (
            <motion.div
              key={r.label}
              className="flex items-baseline justify-between gap-3 border-t py-1.5 text-[13px] border-white/10"
              initial={{ opacity: 0 }}
              animate={on ? { opacity: 1 } : {}}
              transition={t(1.2 + i * 0.25)}
            >
              <dt className="text-white/55">{r.label}</dt>
              <dd className="wide tabular text-[14px] text-white">{r.value}</dd>
            </motion.div>
          ))}
        </dl>
      </motion.div>
    </div>
  );
}

export default function Survey() {
  const pickSurvey = () => {
    const select = document.querySelector<HTMLSelectElement>('#enquiry select[name="type"]');
    if (select) select.value = "Live camera survey";
  };

  return (
    <section id="survey" className="flex items-center overflow-hidden py-20 sm:py-28 lg:min-h-[100svh] lg:py-14 scroll-mt-16 bg-graphite text-white">
      <div className="mx-auto grid w-full max-w-[1440px] px-5 sm:px-10 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16">
        <div>
          <Reveal>
            <h2 className="max-w-[22ch] wide text-[clamp(2.1rem,3.6vw,3.4rem)]">Measure your site with your phone camera</h2>
            <p className="mt-4 max-w-[48ch] text-[16px] leading-[1.65] text-white/65">
              Show us the space where the lift will go. We analyse the video and send back the measurements and
              installation details live, before anyone visits your site.
            </p>
          </Reveal>

          <ol className="mt-7 border-b border-white/12">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t py-3.5 border-white/12">
                <span className="wide tabular text-[15px] leading-6 text-signal" aria-hidden>{`0${i + 1}`}</span>
                <div>
                  <h3 className="text-[16px] font-medium text-white">{s.title}</h3>
                  <p className="mt-0.5 text-[14px] leading-relaxed text-white/60">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#enquiry" onClick={pickSurvey} className="rounded-full bg-signal px-7 py-3 text-[16px] font-medium text-white transition-colors hover:bg-signal-dark">
              Book a camera survey
            </a>
            <p className="text-[14px] text-white/60">Works on any phone with a camera.</p>
          </div>
        </div>

        <PhoneView />
      </div>
    </section>
  );
}
