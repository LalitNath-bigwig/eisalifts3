import Image from "next/image";
import { Reveal } from "../Reveal";

type Item = { title: string; text: string };

/**
 * A heading, a set of short items and one photo. `layout` sets how the items
 * sit: a two-column grid, or stacked rows with the title beside the text.
 */
export default function FeatureSplit({
  id,
  title,
  intro,
  items,
  image,
  tone = "white",
  imageSide = "right",
  layout = "grid",
}: {
  id: string;
  title: string;
  intro?: string;
  items: Item[];
  image: { src: string; alt: string; className?: string };
  tone?: "white" | "mist" | "dark";
  imageSide?: "left" | "right";
  layout?: "grid" | "rows";
}) {
  const dark = tone === "dark";
  const bg = dark ? "bg-graphite text-white" : tone === "mist" ? "bg-mist" : "bg-white";
  const muted = dark ? "text-white/65" : "text-mute";
  const rule = dark ? "border-white/12" : "border-line";

  const photo = (
    <Reveal from={imageSide === "left" ? "left" : "right"} className={`lg:col-span-5 lg:self-stretch ${imageSide === "left" ? "lg:order-first" : "lg:col-start-8"}`}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] lg:sticky lg:top-24 lg:aspect-auto lg:h-[min(72svh,600px)]">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 38vw, 100vw" className={`object-cover ${image.className ?? ""}`} />
      </div>
    </Reveal>
  );

  return (
    <section id={id} className={`scroll-mt-16 overflow-x-clip py-20 sm:py-28 ${bg}`}>
      <div className="mx-auto grid max-w-[1440px] items-start gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-6 ${imageSide === "left" ? "lg:col-start-7" : ""}`}>
          <Reveal>
            <h2 className="wide max-w-[20ch] text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
            {intro && <p className={`mt-6 max-w-[44ch] text-[17px] leading-relaxed ${muted}`}>{intro}</p>}
          </Reveal>

          {layout === "grid" ? (
            <dl className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {items.map((it, i) => (
                <Reveal key={it.title} delay={(i % 2) * 0.08}>
                  <div className={`border-t pt-5 ${rule}`}>
                    <dt className="wide text-[clamp(1.15rem,1.4vw,1.3rem)]">{it.title}</dt>
                    <dd className={`mt-2.5 text-[15px] leading-relaxed ${muted}`}>{it.text}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          ) : (
            <dl className="mt-10">
              {items.map((it) => (
                <div key={it.title} className={`grid gap-2 border-t py-6 last:border-b sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:gap-8 ${rule}`}>
                  <dt className="wide text-[clamp(1.15rem,1.4vw,1.3rem)]">{it.title}</dt>
                  <dd className={`text-[15px] leading-relaxed ${muted}`}>{it.text}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        {photo}
      </div>
    </section>
  );
}
