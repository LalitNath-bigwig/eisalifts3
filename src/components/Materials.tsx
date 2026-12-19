"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const items = [
  { part: "Mild steel", source: "Tata, SAIL and Vizag", note: "Structural steel for car frames, slings and guide brackets, from these three mills only.", image: "/img/goods.jpg", alt: "A large industrial floor with steel roof trusses" },
  { part: "Stainless steel", source: "Jindal Stainless", note: "Bought direct for car panels and landing doors, with no traders in between.", image: "/img/mrl.jpg", alt: "Brushed stainless steel lift doors" },
  { part: "Switchgear", source: "Siemens", note: "Proven switchgear in every controller, chosen for unsteady Indian power.", image: "/img/panel.jpg", alt: "Close-up of lift floor buttons" },
  { part: "Safety components", source: "Our own plant", note: "Made under our supervision to IS specifications, and to EN81 when asked.", image: "/img/welding.jpg", alt: "A welder fabricating a steel part" },
];

function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const on = () => setWide(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
}

function Panel({ it }: { it: (typeof items)[number] }) {
  return (
    <article className="flex w-[82vw] shrink-0 snap-start flex-col sm:w-[60vw] lg:w-[min(42vw,620px)]">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
        <Image src={it.image} alt={it.alt} fill sizes="(min-width:1024px) 42vw, 82vw" className="object-cover" />
      </div>
      <p className="mt-6 text-[14px] text-mute">{it.part}</p>
      <h3 className="wide mt-1 text-[clamp(1.8rem,3vw,2.75rem)]">{it.source}</h3>
      <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-mute">{it.note}</p>
    </article>
  );
}

const intro = (
  <div className="flex w-[82vw] shrink-0 flex-col justify-center sm:w-[60vw] lg:w-[min(34vw,520px)]">
    <h2 className="wide text-[clamp(2.2rem,4.2vw,4rem)]">Safety starts with what goes in</h2>
    <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-mute">
      We name our suppliers, check raw material at every step, and make the safety-critical parts ourselves.
    </p>
  </div>
);

export default function Materials() {
  const wide = useWide();
  const reduce = useReducedMotion();
  const pinned = wide && !reduce;
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="materials"
      ref={section}
      className={pinned ? "relative bg-mist" : "scroll-mt-16 bg-mist py-24"}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      {pinned ? (
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <motion.div ref={track} className="flex items-center gap-14 px-10 pr-24" style={{ x }}>
            {intro}
            {items.map((it) => (
              <Panel key={it.part} it={it} />
            ))}
          </motion.div>
          <div className="absolute inset-x-10 bottom-10 h-px bg-line">
            <motion.span className="absolute inset-y-0 left-0 bg-signal" style={{ width: bar }} />
          </div>
        </div>
      ) : (
        <div className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-10 [scrollbar-width:none]">
          {intro}
          {items.map((it) => (
            <Panel key={it.part} it={it} />
          ))}
        </div>
      )}
    </section>
  );
}
