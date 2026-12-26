import Image from "next/image";
import { Reveal } from "../Reveal";

export default function CtaBanner({
  title,
  paragraphs,
  cta,
  image,
}: {
  title: string;
  paragraphs: string[];
  cta: { label: string; href: string };
  image: { src: string; className?: string };
}) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="relative overflow-hidden rounded-[28px] bg-graphite text-white">
          <Image src={image.src} alt="" fill sizes="100vw" className={`object-cover opacity-45 ${image.className ?? ""}`} />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(29_31_33/0.94)_0%,rgb(29_31_33/0.6)_60%,rgb(29_31_33/0.25)_100%)]" />
          <Reveal className="relative px-6 py-16 sm:px-14 sm:py-24">
            <h2 className="wide max-w-[20ch] text-[clamp(1.85rem,3vw,3rem)]">{title}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className={`${i === 0 ? "mt-6" : "mt-4"} max-w-[56ch] text-[17px] leading-relaxed text-white/75`}>
                {p}
              </p>
            ))}
            <a
              href={cta.href}
              className="mt-10 inline-block rounded-full bg-white px-8 py-4 text-[15px] font-medium text-ink transition-colors hover:bg-mist"
            >
              {cta.label}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
