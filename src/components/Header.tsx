"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { contact, products, services } from "@/content";

type Link = { href: string; label: string; items?: { href: string; label: string }[] };

const links: Link[] = [
  { href: "#range", label: "Lifts", items: products.map((p) => ({ href: `#lift-${p.slug}`, label: p.name })) },
  {
    href: "#enquiry",
    label: "Services",
    items: [...services.map((s) => ({ href: "#enquiry", label: s.title })), { href: "#survey", label: "Live camera survey" }],
  },
  { href: "#standards", label: "About" },
  { href: "#engineering", label: "Technology" },
  { href: "#enquiry", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Dropdown({ link, open, onOpen, onClose }: { link: Link; open: boolean; onOpen: () => void; onClose: () => void }) {
  const timer = useRef<number | undefined>(undefined);
  const enter = () => {
    window.clearTimeout(timer.current);
    onOpen();
  };
  const leave = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(onClose, 140);
  };
  const id = `menu-${link.label.toLowerCase()}`;
  return (
    <div className="relative flex h-16 items-center" onPointerEnter={enter} onPointerLeave={leave}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => (open ? onClose() : enter())}
        className={`flex items-center gap-1.5 text-[14px] transition-colors hover:text-ink ${open ? "text-ink" : "text-mute"}`}
      >
        {link.label}
        <svg viewBox="0 0 10 6" className={`h-[6px] w-[10px] transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            className="absolute left-0 top-full -mt-2 pt-0"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}
            transition={{ duration: 0.35, ease }}
          >
            <ul className={`rounded-[18px] border border-line bg-white p-2 shadow-[0_24px_60px_-28px_rgb(29_31_33/0.4)] ${(link.items?.length ?? 0) > 6 ? "grid w-[500px] grid-cols-2" : "w-[250px]"}`}>
              {link.items?.map((it) => (
                <li key={it.label}>
                  <a href={it.href} onClick={onClose} className="block rounded-xl px-3.5 py-2.5 text-[14px] text-ink transition-colors hover:bg-mist">
                    {it.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setMenu(null);
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setMenu(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-10 px-5 sm:px-10">
        <a href="#top" aria-label="EISA Lifts, back to top" className="shrink-0">
          <Image src="/logo-red.png" alt="EISA" width={900} height={182} priority className="h-5 w-auto sm:h-6" style={{ width: "auto" }} />
        </a>
        <nav ref={navRef} aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.items ? (
              <Dropdown key={l.label} link={l} open={menu === l.label} onOpen={() => setMenu(l.label)} onClose={() => setMenu((m) => (m === l.label ? null : m))} />
            ) : (
              <a key={l.label} href={l.href} className="text-[14px] text-mute transition-colors hover:text-ink">
                {l.label}
              </a>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <a href={contact.phones[0].href} className="tabular hidden text-[14px] text-mute transition-colors hover:text-ink lg:inline">
            {contact.phones[0].label}
          </a>
          <a href="#enquiry" className="rounded-full bg-signal px-5 py-2 text-[14px] font-medium text-white transition-colors hover:bg-signal-dark">
            Get a quote
          </a>
          <button
            type="button"
            className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-2.5 w-4" aria-hidden>
              <span className={`absolute left-0 h-px w-4 bg-ink transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-px w-4 bg-ink transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="overflow-hidden border-t border-line bg-white md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="px-5 py-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} onClick={() => setOpen(false)} className="wide block py-3 text-2xl">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
