import Image from "next/image";
import { Reveal } from "../Reveal";

export default function Intro() {
  return (
    <section className="overflow-x-clip bg-white py-20 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 sm:gap-14 lg:gap-16 sm:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="wide text-[clamp(1.85rem,3vw,3rem)]">Smooth and quiet travel in a compact space</h2>
          <p className="mt-6 max-w-[42ch] text-[17px] leading-relaxed text-mute">
            A lift at home should feel effortless. Our residential lifts start and stop gently, run quietly and need no
            separate machine room.
          </p>
          <p className="mt-4 max-w-[42ch] text-[17px] leading-relaxed text-mute">
            They suit elderly parents, children and anyone who finds stairs difficult.
          </p>
          <dl className="mt-10 grid max-w-md grid-cols-2 border-t border-line">
            <div className="border-r border-line py-5 pr-6">
              <dt className="text-[14px] text-mute">Machine room</dt>
              <dd className="wide mt-1 text-[22px] sm:text-[26px]">Not needed</dd>
            </div>
            <div className="py-5 pl-6">
              <dt className="text-[14px] text-mute">Drive</dt>
              <dd className="wide mt-1 text-[22px] sm:text-[26px]">Gearless</dd>
            </div>
          </dl>
        </Reveal>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <Reveal from="right">
            <div className="relative ml-auto aspect-[16/11] overflow-hidden rounded-[20px] sm:aspect-[16/11] lg:aspect-auto lg:h-[min(64svh,540px)] lg:w-[92%]">
              <Image
                src="/img/residential/hero-lift-cabin.jpg"
                alt="A warmly lit lift cabin with bronze doors open onto a dark landing"
                fill
                sizes="(min-width:1024px) 42vw, 100vw"
                className="object-cover object-[center_40%]"
              />
            </div>
          </Reveal>
          <Reveal delay={0.25} className="absolute -bottom-6 left-3 w-[30%] sm:-bottom-8 sm:-left-6 sm:w-[24%] lg:-left-4 lg:w-[26%]">
            <div className="relative aspect-square overflow-hidden rounded-[14px] border-[5px] border-white shadow-[0_30px_60px_-30px_rgb(29_31_33/0.5)]">
              <Image src="/img/residential/brass-buttons.jpg" alt="Brass lift buttons with floor numbers and Braille" fill sizes="(min-width:1024px) 12vw, 30vw" className="object-cover object-[center_75%]" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
