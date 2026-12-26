"use client";

import { motion, useReducedMotion } from "motion/react";
import { residentialFeatures, residentialSpecs } from "@/residential";
import { Reveal } from "../Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The page's one bold moment: the four numbers that define the lift, set on a
 * brushed-steel car operating panel, with the floor buttons lighting G to 3.
 */
export default function CarPanel() {
  const reduce = useReducedMotion();
  const floors = ["3", "2", "1", "G"];

  return (
    <section id="features" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <h2 className="wide max-w-[18ch] text-[clamp(1.85rem,3vw,3rem)]">Features of our residential lifts</h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Car operating panel */}
          <Reveal className="lg:col-span-7">
            <div className="brushed relative overflow-hidden rounded-[28px] p-3 shadow-[0_40px_80px_-40px_rgb(29_31_33/0.55)] sm:p-4">
              <div className="grid gap-3 rounded-[20px] bg-graphite p-6 text-white sm:grid-cols-[1fr_auto] sm:p-10">
                <dl className="grid grid-cols-2 gap-x-8 gap-y-10">
                  {residentialSpecs.map((s, i) => (
                    <motion.div
                      key={s.label}
                      initial={reduce ? false : { opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                      transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.12 }}
                    >
                      <dt className="text-[14px] text-white/55">{s.label}</dt>
                      <dd>
                        <span className="wide tabular mt-2 flex items-baseline gap-2">
                          <span className="text-[clamp(2.6rem,4.6vw,4.25rem)] leading-none">{s.value}</span>
                          <span className="text-[18px] text-white/60">{s.unit}</span>
                        </span>
                        <span className="mt-3 block max-w-[24ch] text-[14px] leading-relaxed text-white/60">{s.note}</span>
                      </dd>
                    </motion.div>
                  ))}
                </dl>

                {/* Floor buttons: four landings, the maximum */}
                <div className="mt-6 flex gap-3 border-t border-white/10 pt-6 sm:mt-0 sm:flex-col sm:border-l sm:border-t-0 sm:pl-10 sm:pt-0" aria-hidden>
                  {floors.map((f, i) => (
                    <motion.span
                      key={f}
                      className="tabular grid h-12 w-12 place-items-center rounded-full border text-[15px] font-medium"
                      initial={reduce ? false : { borderColor: "rgba(255,255,255,0.2)", color: "rgba(255,255,255,0.5)", boxShadow: "0 0 0 0 rgba(192,20,31,0)" }}
                      whileInView={{ borderColor: "#c0141f", color: "#ffffff", boxShadow: "0 0 18px 0 rgba(192,20,31,0.55)" }}
                      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
                      transition={{ duration: 0.5, delay: 0.6 + (floors.length - 1 - i) * 0.35 }}
                    >
                      {f}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Remaining features as a two-column table */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Other features and what they mean for you</caption>
              <thead>
                <tr className="text-[14px] text-mute">
                  <th scope="col" className="pb-4 font-normal">Feature</th>
                  <th scope="col" className="pb-4 font-normal">What it means for you</th>
                </tr>
              </thead>
              <tbody>
                {residentialFeatures.map((f) => (
                  <tr key={f.feature} className="border-t border-line align-top last:border-b">
                    <th scope="row" className="wide w-1/2 py-6 pr-6 text-[clamp(1.15rem,1.6vw,1.4rem)]">{f.feature}</th>
                    <td className="py-6 text-[15px] leading-relaxed text-mute">{f.meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
