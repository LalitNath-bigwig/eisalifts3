import Image from "next/image";
import { Reveal } from "../Reveal";

type Step = { title: string; text: string };

/** A numbered process (the content is a real sequence) beside a sticky photo. */
export default function StepsList({
  id,
  title,
  intro,
  steps,
  image,
  tone = "dark",
}: {
  id: string;
  title: string;
  intro: string;
  steps: Step[];
  image: { src: string; alt: string; className?: string };
  tone?: "dark" | "light";
}) {
  const dark = tone === "dark";
  const muted = dark ? "text-white/65" : "text-mute";
  const rule = dark ? "border-white/12" : "border-line";

  return (
    <section id={id} className={`scroll-mt-16 py-20 sm:py-28 ${dark ? "bg-graphite text-white" : "bg-white text-ink"}`}>
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="wide text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
              <p className={`mt-6 max-w-[40ch] text-[17px] leading-relaxed ${muted}`}>{intro}</p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[20px] lg:aspect-auto lg:h-[min(42svh,380px)]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width:1024px) 38vw, 100vw"
                  className={`object-cover ${image.className ?? ""}`}
                />
              </div>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7" role="list">
          {steps.map((s, i) => (
            <li key={s.title} className={`border-t last:border-b ${rule}`}>
              <Reveal delay={0.04 * (i % 3)}>
                <div className="grid grid-cols-[3rem_1fr] gap-4 py-7 sm:grid-cols-[4.5rem_1fr]">
                  <span className="wide tabular text-[clamp(1.25rem,1.6vw,1.5rem)] text-signal" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="wide text-[clamp(1.2rem,1.5vw,1.4rem)]">{s.title}</h3>
                    <p className={`mt-2.5 max-w-[48ch] text-[15px] leading-relaxed ${muted}`}>{s.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
