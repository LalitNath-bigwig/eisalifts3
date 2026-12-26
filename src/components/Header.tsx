"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { contact, services } from "@/content";
import { type LiftGroup, liftMenu, resolve } from "@/nav";

type Link = { href: string; label: string; items?: { href: string; label: string }[]; groups?: LiftGroup[] };

const links: Link[] = [
  { href: "/lifts", label: "Lifts", groups: liftMenu },
  {
    href: "/#enquiry",
    label: "Services",
    items: [...services.map((s) => ({ href: "/#enquiry", label: s.title })), { href: "/#survey", label: "Live camera survey" }],
  },
  { href: "/#standards", label: "About" },
  { href: "/#engineering", label: "Technology" },
  { href: "#enquiry", label: "Contact" },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** Groups with sub-pages get a column each; neighbouring single pages share one. */
function columns(groups: LiftGroup[]) {
  const cols: LiftGroup[][] = [];
  for (const g of groups) {
    const last = cols[cols.length - 1];
    if (!g.items && last && !last[0].items) last.push(g);
    else cols.push([g]);
  }
  return cols;
}

function LiftsPanel({ groups, onClose }: { groups: LiftGroup[]; onClose: () => void }) {
  const path = usePathname();
  const current = (href: string) => (path === href ? "page" : undefined);
  return (
    <div className="w-[min(780px,calc(100vw-12rem))] overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_28px_70px_-30px_rgb(29_31_33/0.45)]">
      <div className="grid gap-1 p-2 lg:grid-cols-3">
        {columns(groups).map((col) => (
          <div key={col[0].label} className="flex flex-col gap-1">
            {col.map((g) => (
              <div key={g.label} className="rounded-2xl p-4 transition-colors hover:bg-mist/70">
                <a
                  href={resolve(g)}
                  onClick={onClose}
                  aria-current={current(g.href)}
                  className="group/t flex items-center justify-between gap-3 text-[15px] font-medium text-ink"
                >
                  <span className="wide">{g.label}</span>
                  <svg viewBox="0 0 12 10" className="h-2.5 w-3 shrink-0 -translate-x-1 text-signal opacity-0 transition-all duration-300 group-hover/t:translate-x-0 group-hover/t:opacity-100" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                    <path d="M1 5h10M7 1l4 4-4 4" />
                  </svg>
                </a>
                <p className="mt-1 text-[13px] leading-snug text-mute">{g.text}</p>
                {g.items && (
                  <ul className="mt-4 border-t border-line pt-2">
                    {g.items.map((it) => (
                      <li key={it.label}>
                        <a
                          href={resolve(it)}
                          onClick={onClose}
                          aria-current={current(it.href)}
                          className="flex items-center gap-2.5 py-1.5 text-[14px] text-mute transition-colors hover:text-ink aria-[current=page]:text-ink"
                        >
                          <span className="h-1 w-1 rounded-full bg-line transition-colors [a:hover>&]:bg-signal [a[aria-current=page]>&]:bg-signal" aria-hidden />
                          {it.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <a
        href="/lifts"
        onClick={onClose}
        className="flex items-center justify-between border-t border-line bg-mist/60 px-6 py-3.5 text-[14px] text-ink transition-colors hover:bg-mist"
      >
        <span>View all lifts</span>
        <span className="text-mute">Passenger, MRL, hospital, dumbwaiters and more</span>
      </a>
    </div>
  );
}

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
            {link.groups ? (
              <LiftsPanel groups={link.groups} onClose={onClose} />
            ) : (
              <ul className="w-[250px] rounded-[18px] border border-line bg-white p-2 shadow-[0_24px_60px_-28px_rgb(29_31_33/0.4)]">
                {link.items?.map((it) => (
                  <li key={it.label}>
                    <a href={it.href} onClick={onClose} className="block rounded-xl px-3.5 py-2.5 text-[14px] text-ink transition-colors hover:bg-mist">
                      {it.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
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
        <Link href="/" aria-label="EISA Lifts home" className="shrink-0">
          <Image src="/logo-red.png" alt="EISA" width={900} height={182} priority className="h-5 w-auto sm:h-6" style={{ width: "auto" }} />
        </Link>
        <nav ref={navRef} aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) =>
            l.items || l.groups ? (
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
                  {l.groups && (
                    <ul className="mb-3 grid gap-x-6 gap-y-4 border-l border-line pl-4 sm:grid-cols-2">
                      {l.groups.map((g) => (
                        <li key={g.label}>
                          <a href={resolve(g)} onClick={() => setOpen(false)} className="text-[16px] font-medium text-ink">
                            {g.label}
                          </a>
                          {g.items && (
                            <ul className="mt-1">
                              {g.items.map((it) => (
                                <li key={it.label}>
                                  <a href={resolve(it)} onClick={() => setOpen(false)} className="block py-1 text-[15px] text-mute">
                                    {it.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
