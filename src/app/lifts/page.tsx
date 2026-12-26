import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { MaskLines, Reveal } from "@/components/Reveal";
import { products } from "@/content";
import { residentialTypes } from "@/residential";

export const metadata: Metadata = {
  title: "Lifts | Residential, Passenger, Hospital & Goods Lifts | EISA Lifts",
  description:
    "Explore EISA's full range of lifts: residential home, villa and apartment lifts, passenger, high-rise, MRL, capsule, hospital bed, goods lifts and dumbwaiters.",
};

const others = products.filter((p) => p.slug !== "home");

export default function LiftsPage() {
  return (
    <>
      <a
        href="#residential"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="top">
        {/* Intro */}
        <section className="bg-white pb-16 pt-32 sm:pb-24 sm:pt-40">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-[14px] text-mute">
                <li><Link href="/" className="hover:text-ink">Home</Link></li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-ink">Lifts</li>
              </ol>
            </nav>
            <div className="mt-6 grid gap-8 lg:grid-cols-12">
              <MaskLines
                as="h1"
                animateOnLoad
                className="wide text-[clamp(2.2rem,4.6vw,4.75rem)] lg:col-span-8"
                lines={["A lift for every", "kind of building"]}
              />
              <Reveal delay={0.4} className="lg:col-span-4 lg:self-end">
                <p className="text-[17px] leading-relaxed text-mute">
                  From a two-storey home to a hospital, a warehouse or a high-rise tower. Every EISA lift is made to
                  order and installed by our own teams.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.2}>
              <div className="relative mt-14 aspect-[16/10] overflow-hidden rounded-[24px] sm:aspect-[21/9]">
                <Image src="/img/lobby.jpg" alt="A marble lift lobby with timber-panelled walls and lift doors" fill loading="eager" fetchPriority="high" sizes="100vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Residential, featured */}
        <section id="residential" className="scroll-mt-16 overflow-x-clip bg-mist py-24 sm:py-32">
          <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16">
            <Reveal from="left" className="lg:col-span-7">
              <Link href="/residential-lifts" className="group relative block aspect-[4/3] overflow-hidden rounded-[24px]">
                <Image
                  src="/img/residential/villa-lift-gold.jpg"
                  alt="Gold-finished lift doors beside a marble staircase and potted palms"
                  fill
                  sizes="(min-width:1024px) 55vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-[13px] text-ink backdrop-blur">
                  Home, villa and apartment lifts
                </span>
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5">
              <h2 className="wide text-[clamp(1.85rem,3vw,3rem)]">Residential lifts</h2>
              <p className="mt-6 max-w-[42ch] text-[17px] leading-relaxed text-mute">
                Compact, quiet lifts for homes, villas and apartments. Gearless, with no machine room, and running on a
                single-phase household supply.
              </p>
              <ul className="mt-10" role="list">
                {residentialTypes.map((t) => (
                  <li key={t.slug} className="border-t border-line last:border-b">
                    <Link href={t.href} className="group flex items-center justify-between gap-6 py-4">
                      <span className="wide text-[22px] transition-colors group-hover:text-signal">{t.name}</span>
                      <svg viewBox="0 0 12 12" className="h-3 w-3 stroke-ink/50 transition-transform group-hover:translate-x-1 group-hover:stroke-signal" fill="none" strokeWidth="1.5" aria-hidden>
                        <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/residential-lifts"
                className="mt-10 inline-block rounded-full bg-signal px-8 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-signal-dark"
              >
                Explore residential lifts
              </Link>
            </Reveal>
          </div>
        </section>

        {/* The rest of the range */}
        <section id="range" className="scroll-mt-16 bg-white py-24 sm:py-32">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
            <Reveal>
              <h2 className="wide max-w-[20ch] text-[clamp(1.85rem,3vw,3rem)]">Commercial and specialist lifts</h2>
            </Reveal>
            <ul className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" role="list">
              {others.map((p, i) => {
                // First and last span two columns on desktop, so seven cards fill three rows.
                const wide = i === 0 || i === others.length - 1;
                return (
                <li key={p.slug} id={`lift-${p.slug}`} className={`scroll-mt-24 ${wide ? "lg:col-span-2" : ""}`}>
                  <Reveal delay={(i % 3) * 0.1}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-mist lg:aspect-auto lg:h-[clamp(240px,22vw,320px)]">
                      <Image src={p.image} alt={p.alt} fill sizes={wide ? "(min-width:1024px) 64vw, (min-width:640px) 48vw, 100vw" : "(min-width:1024px) 31vw, (min-width:640px) 48vw, 100vw"} className="object-cover" />
                    </div>
                    <h3 className="wide mt-6 text-[clamp(1.35rem,1.7vw,1.65rem)]">{p.name}</h3>
                    <p className="mt-3 max-w-[42ch] text-[15px] leading-relaxed text-mute">{p.text}</p>
                    <a href="#enquiry" className="mt-5 inline-block border-b border-ink/30 pb-0.5 text-[15px] font-medium transition-colors hover:border-signal hover:text-signal">
                      Get a quote<span className="sr-only"> for {p.name}</span>
                    </a>
                  </Reveal>
                </li>
                );
              })}
            </ul>
          </div>
        </section>

        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
