"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "../Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

type Option = { name: string; text: string; image: string; alt: string };

/** Option names on the left; the photo on the right changes to match the chosen option. */
export default function OptionTabs({
  id,
  title,
  intro,
  options,
  label,
  tone = "white",
}: {
  id: string;
  title: string;
  intro: string;
  options: Option[];
  label: string;
  tone?: "white" | "mist";
}) {
  const [active, setActive] = useState(0);
  const current = options[active];

  return (
    <section id={id} className={`scroll-mt-16 py-20 sm:py-28 ${tone === "mist" ? "bg-mist" : "bg-white"}`}>
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="wide text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
              <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-mute">
                {intro}
              </p>
            </Reveal>

            <div role="tablist" aria-label={label} className="mt-10">
              {options.map((o, i) => {
                const on = i === active;
                return (
                  <div key={o.name} className="border-t border-line last:border-b">
                    <button
                      type="button"
                      role="tab"
                      id={`${id}-tab-${i}`}
                      aria-selected={on}
                      aria-controls={`${id}-panel`}
                      onClick={() => setActive(i)}
                      onMouseEnter={() => setActive(i)}
                      className="group flex w-full items-baseline justify-between gap-6 py-5 text-left"
                    >
                      <span className={`wide text-[clamp(1.3rem,1.9vw,1.7rem)] transition-colors duration-300 ${on ? "text-ink" : "text-ink/35 group-hover:text-ink/70"}`}>
                        {o.name}
                      </span>
                      <span className={`h-2 w-2 shrink-0 rounded-full transition-colors ${on ? "bg-signal" : "bg-line"}`} aria-hidden />
                    </button>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease }}
                          className="max-w-[44ch] overflow-hidden pb-6 text-[15px] leading-relaxed text-mute"
                        >
                          {o.text}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} className="lg:col-span-7">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-steel lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(70svh,580px)]">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={current.name}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(0 0 0 100%)" }}
                  animate={{ clipPath: "inset(0 0 0 0%)" }}
                  exit={{ opacity: 0.6 }}
                  transition={{ duration: 0.8, ease }}
                >
                  <motion.div className="absolute inset-0" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 1.2, ease }}>
                    <Image src={current.image} alt={current.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="object-cover" />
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
