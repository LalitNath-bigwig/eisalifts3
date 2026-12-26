import Image from "next/image";
import Link from "next/link";
import { residentialTypes } from "@/residential";
import { Reveal } from "../Reveal";

export default function Types() {
  return (
    <section id="types" className="scroll-mt-16 bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="wide text-[clamp(1.85rem,3vw,3rem)]">We have 3 types of residential lifts</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[17px] leading-relaxed text-mute">
              One build standard across all three. The difference is the building they are made for.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8" role="list">
          {residentialTypes.map((t, i) => (
            <li key={t.slug} className={i === 1 ? "md:mt-24" : i === 2 ? "md:mt-12" : ""}>
              <Reveal delay={i * 0.12}>
                <Link href={t.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-steel">
                    <Image
                      src={t.image}
                      alt={t.alt}
                      fill
                      sizes="(min-width:768px) 31vw, 100vw"
                      className={`object-cover ${"position" in t ? t.position : ""} transition-transform duration-[1200ms] ease-[var(--ease-out-soft)] group-hover:scale-[1.05]`}
                    />
                  </div>
                  <h3 className="wide mt-7 text-[clamp(1.45rem,1.9vw,1.85rem)]">{t.name}</h3>
                  <p className="mt-3 max-w-[40ch] text-[15px] leading-relaxed text-mute">{t.text}</p>
                  <span className="mt-6 inline-flex items-center gap-3 text-[15px] font-medium text-ink">
                    <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-signal group-hover:text-signal">
                      {t.cta}
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white transition-colors duration-300 group-hover:border-signal group-hover:bg-signal" aria-hidden>
                      <svg viewBox="0 0 12 12" className="h-3 w-3 stroke-ink/60 group-hover:stroke-white" fill="none" strokeWidth="1.5">
                        <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" />
                      </svg>
                    </span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
