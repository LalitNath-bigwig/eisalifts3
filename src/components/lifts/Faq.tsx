import { Reveal } from "../Reveal";

type Faq = { q: string; a: string };

/** Native details/summary, so every answer works without JavaScript and is indexable. */
export default function Faq({ title, faqs }: { title: string; faqs: Faq[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <section id="faq" className="scroll-mt-16 bg-mist py-20 sm:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-4">
          <h2 className="wide text-[clamp(1.85rem,3vw,3rem)] lg:sticky lg:top-28">{title}</h2>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-t border-steel last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="wide text-[clamp(1.1rem,1.4vw,1.3rem)]">{f.q}</span>
                <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full border border-steel bg-white transition-colors group-open:border-signal group-open:bg-signal" aria-hidden>
                  <span className="absolute h-px w-3 bg-ink group-open:bg-white" />
                  <span className="absolute h-3 w-px bg-ink transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-7 pr-14 text-[15px] leading-relaxed text-mute">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
