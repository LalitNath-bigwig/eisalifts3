import Image from "next/image";
import { Reveal } from "../Reveal";

type LiftType = { name: string; text: string; image: string; alt: string; position?: string };

/** Five types: two wide cards, then three narrower ones, so the grid closes evenly. */
export default function TypeCards({ title, intro, types }: { title: string; intro: string; types: LiftType[] }) {
  return (
    <section id="types" className="scroll-mt-16 bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="wide text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-[17px] leading-relaxed text-mute">{intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-6" role="list">
          {types.map((t, i) => {
            const wide = i < 2;
            return (
              <li key={t.name} className={wide ? "lg:col-span-3" : "lg:col-span-2"}>
                <Reveal delay={(i % 3) * 0.1}>
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-[20px] bg-steel ${wide ? "lg:aspect-auto lg:h-[min(46svh,400px)]" : "lg:aspect-auto lg:h-[min(36svh,300px)]"}`}>
                    <Image
                      src={t.image}
                      alt={t.alt}
                      fill
                      sizes={wide ? "(min-width:1024px) 46vw, (min-width:640px) 48vw, 100vw" : "(min-width:1024px) 30vw, (min-width:640px) 48vw, 100vw"}
                      className={`object-cover ${t.position ?? ""}`}
                    />
                  </div>
                  <h3 className="wide mt-6 text-[clamp(1.35rem,1.7vw,1.65rem)]">{t.name}</h3>
                  <p className="mt-2.5 max-w-[46ch] text-[15px] leading-relaxed text-mute">{t.text}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
