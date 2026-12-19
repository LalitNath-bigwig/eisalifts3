"use client";

import { useReducedMotion } from "motion/react";
import Image from "next/image";
import { clients } from "@/content";

/** One slow, continuous strip of client logos. Pauses on hover; static for reduced motion. */
export default function Clients() {
  const reduce = useReducedMotion();
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24" aria-hidden={hidden || undefined}>
      {clients.map((c) => (
        <li key={c.logo} className="shrink-0">
          <Image
            src={c.logo}
            alt={hidden ? "" : c.name}
            width={160}
            height={64}
            style={{ width: "auto" }}
            className="h-12 w-auto max-w-[140px] object-contain"
          />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-labelledby="clients-heading" className="border-y border-line bg-white py-16 sm:py-20">
      <div className="mx-auto mb-10 max-w-[1440px] px-5 sm:px-10">
        <h2 id="clients-heading" className="text-[15px] text-mute">
          Trusted by
        </h2>
      </div>
      {reduce ? (
        <div className="mx-auto max-w-[1440px] overflow-x-auto px-5 sm:px-10">{row(false)}</div>
      ) : (
        <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee flex w-max group-hover:[animation-play-state:paused]">
            {row(false)}
            {row(true)}
          </div>
        </div>
      )}
    </section>
  );
}
