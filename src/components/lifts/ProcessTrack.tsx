import { Reveal } from "../Reveal";

type Step = { title: string; text: string };

/* Literal class names so Tailwind generates them. */
const cols: Record<number, string> = { 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" };

/** Build stages as a horizontal track, read left to right, like floors on a shaft. */
export default function ProcessTrack({
  id = "how-we-build",
  title,
  intro,
  steps,
}: {
  id?: string;
  title: string;
  intro: string;
  steps: Step[];
}) {
  return (
    <section id={id} className="scroll-mt-16 bg-mist py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <Reveal>
          <h2 className="wide max-w-[24ch] text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
          <p className="mt-6 max-w-[52ch] text-[17px] leading-relaxed text-mute">{intro}</p>
        </Reveal>

        <ol className={`relative mt-14 grid gap-10 lg:gap-6 ${cols[steps.length] ?? "lg:grid-cols-5"}`} role="list">
          {/* Guide rail joining the stages */}
          <span className="absolute left-[11px] top-3 bottom-3 w-px bg-line lg:left-0 lg:right-0 lg:top-[11px] lg:bottom-auto lg:h-px lg:w-auto" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} className="relative pl-10 lg:pl-0 lg:pt-12">
              <Reveal delay={i * 0.1}>
                <span
                  className="tabular absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-signal bg-white text-[11px] font-medium text-signal"
                  aria-hidden
                >
                  {i + 1}
                </span>
                <h3 className="wide text-[clamp(1.15rem,1.4vw,1.3rem)]">{s.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-mute">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
