import { Reveal } from "./Reveal";

const groups = [
  {
    label: "Built to",
    items: [
      { name: "IS specifications", text: "Every lift, every safety part." },
      { name: "EN81", text: "The European lift safety standard, on request." },
    ],
  },
  {
    label: "Trusted on projects for",
    items: [
      { name: "RITES Limited", text: "Government engineering and infrastructure." },
      { name: "Nuclear Power Corporation of India", text: "Service lifts inside reactor buildings." },
    ],
  },
];

export default function Standards() {
  return (
    <section id="standards" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 sm:px-10 lg:grid-cols-2">
        {groups.map((g, gi) => (
          <Reveal key={g.label} delay={gi * 0.1}>
            <h2 className="text-[15px] text-mute">{g.label}</h2>
            <dl className="mt-6">
              {g.items.map((it) => (
                <div key={it.name} className="border-t border-line py-6">
                  <dt className="wide text-[clamp(1.6rem,2.6vw,2.4rem)]">{it.name}</dt>
                  <dd className="mt-2 text-[15px] text-mute">{it.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
