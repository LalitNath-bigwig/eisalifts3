"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { MaskLines } from "../Reveal";

const ease = [0.22, 1, 0.36, 1] as const;

type Crumb = { label: string; href?: string };
type Cta = { label: string; href: string; primary?: boolean };

/**
 * Split hero for lift pages: headline on a light mist ground, and a lift photo on the
 * right whose brushed-steel doors slide open once on load.
 */
export default function SplitHero({
  crumbs,
  lines,
  paragraphs,
  ctas,
  image,
  badge,
}: {
  crumbs: Crumb[];
  lines: string[];
  paragraphs: string[];
  ctas: Cta[];
  image: { src: string; alt: string; className?: string };
  badge?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden border-b border-line bg-mist text-ink">
      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] gap-12 px-5 pb-14 pt-28 sm:px-10 sm:pb-16 lg:grid-cols-12 lg:items-center lg:gap-16 lg:pt-28">
        <div className="flex flex-col justify-center lg:col-span-7">
          <motion.nav
            aria-label="Breadcrumb"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <ol className="flex flex-wrap items-center gap-2 text-[14px] text-mute">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-ink">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="text-ink">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </motion.nav>

          <MaskLines
            as="h1"
            animateOnLoad
            delay={0.25}
            className="wide mt-6 text-[clamp(2rem,3.2vw,3.25rem)]"
            lines={lines}
          />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.85 }}
          >
            {paragraphs.map((p, i) => (
              <p key={i} className={`${i === 0 ? "mt-6" : "mt-3"} max-w-[62ch] text-[17px] leading-relaxed text-mute`}>
                {p}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap gap-3">
              {ctas.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  className={
                    c.primary
                      ? "rounded-full bg-signal px-8 py-4 text-[15px] font-medium text-white transition-colors hover:bg-signal-dark"
                      : "rounded-full border border-ink/20 bg-white px-8 py-4 text-[15px] font-medium text-ink transition-colors hover:border-ink"
                  }
                >
                  {c.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-steel sm:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:h-[min(66svh,560px)]">
          <motion.div className="absolute inset-0" style={{ y }}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width:1024px) 40vw, 100vw"
              className={`scale-110 object-cover ${image.className ?? ""}`}
            />
          </motion.div>
          {!reduce && (
            <>
              <motion.div
                className="brushed absolute inset-y-0 left-0 w-1/2 border-r border-black/15"
                initial={{ x: "0%" }}
                animate={{ x: "-101%" }}
                transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.7 }}
                aria-hidden
              />
              <motion.div
                className="brushed absolute inset-y-0 right-0 w-1/2 border-l border-white/40"
                initial={{ x: "0%" }}
                animate={{ x: "101%" }}
                transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1], delay: 0.7 }}
                aria-hidden
              />
            </>
          )}
          {badge && (
            <div className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[13px] text-ink backdrop-blur">
              {badge}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
