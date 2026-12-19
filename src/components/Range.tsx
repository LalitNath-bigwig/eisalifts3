"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { products } from "@/content";
import { Reveal } from "./Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Range() {
  const [active, setActive] = useState(0);
  const current = products[active];

  return (
    <section id="range" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="wide text-[clamp(2.2rem,4.6vw,4.25rem)]">Eight kinds of lift, one standard of build</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[17px] leading-relaxed text-mute">
              Choose a type to see it. Every lift is made to order, from a two-storey home to a reactor building.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <ul className="lg:col-span-6" role="list">
            {products.map((p, i) => {
              const on = i === active;
              return (
                <li key={p.slug} id={`lift-${p.slug}`} className="scroll-mt-24 border-t border-line last:border-b">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={on}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span className={`wide text-[clamp(1.35rem,2.3vw,2rem)] transition-colors duration-300 ${on ? "text-ink" : "text-ink/35 group-hover:text-ink/70"}`}>
                      {p.name}
                    </span>
                    <motion.span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full border"
                      animate={{
                        backgroundColor: on ? "#c0141f" : "rgba(0,0,0,0)",
                        borderColor: on ? "#c0141f" : "#dcdfe2",
                        rotate: on ? 0 : -45,
                      }}
                      transition={{ duration: 0.4, ease }}
                      aria-hidden
                    >
                      <svg viewBox="0 0 12 12" className={`h-3 w-3 ${on ? "stroke-white" : "stroke-ink/50"}`} fill="none" strokeWidth="1.5">
                        <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" />
                      </svg>
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[48ch] pb-6 text-[15px] leading-relaxed text-mute">{p.text}</p>
                        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
                          <Image src={p.image} alt={p.alt} fill sizes="100vw" className="object-cover" />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24 aspect-[4/5] overflow-hidden rounded-[20px] bg-mist">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={current.slug}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0 0 0)" }}
                  animate={{ clipPath: "inset(0% 0 0 0)" }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.8, ease }}
                >
                  <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease }}>
                    <Image src={current.image} alt={current.alt} fill sizes="45vw" className="object-cover" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[13px] text-ink backdrop-blur">
                {current.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
