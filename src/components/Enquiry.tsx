"use client";

import { useState } from "react";
import { contact, products, services } from "@/content";
import { Reveal } from "./Reveal";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3.5 text-[16px] text-ink placeholder:text-mute/60 transition-colors focus:border-ink focus:outline-none";

export default function Enquiry({ defaultType = "" }: { defaultType?: string } = {}) {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const body = [`Name: ${get("name")}`, `Phone: ${get("phone")}`, `Email: ${get("email")}`, `Floors: ${get("floors")}`, `Lift type: ${get("type")}`, "", get("message")].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Lift enquiry from ${get("name")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="enquiry" className="scroll-mt-16 bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="wide text-[clamp(2.2rem,4.4vw,4rem)]">Start with your building</h2>
          <p className="mt-6 max-w-[40ch] text-[17px] leading-relaxed text-mute">
            Tell us the floors and the use. A representative calls back with options and a quote, whether it is a
            new lift or work on an existing one.
          </p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.title} className="rounded-full border border-line bg-white px-4 py-2 text-[14px] text-ink">{s.title}</li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-1">
            {contact.phones.map((p) => (
              <a key={p.href} href={p.href} className="wide tabular w-fit text-2xl transition-colors hover:text-signal">{p.label}</a>
            ))}
            <a href={`mailto:${contact.email}`} className="wide w-fit text-2xl transition-colors hover:text-signal">{contact.email}</a>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <form onSubmit={onSubmit} className="grid gap-5 rounded-[24px] bg-white p-6 sm:grid-cols-2 sm:p-10">
            <label className="flex flex-col gap-2">
              <span className="text-[14px] text-mute">Your name</span>
              <input name="name" required autoComplete="name" className={field} />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[14px] text-mute">Phone</span>
              <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" className={field} />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[14px] text-mute">Email</span>
              <input name="email" type="email" autoComplete="email" className={field} />
            </label>
            <label className="flex flex-col gap-2">
              <span className="text-[14px] text-mute">Number of floors</span>
              <input name="floors" inputMode="numeric" className={field} />
            </label>
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="text-[14px] text-mute">Type of lift</span>
              <select name="type" defaultValue={defaultType} className={field}>
                <option value="" disabled>Choose one</option>
                {products.map((p) => (
                  <option key={p.slug}>{p.name}</option>
                ))}
                <option>Live camera survey</option>
                <option>Modernisation of an existing lift</option>
                <option>Maintenance or AMC</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 sm:col-span-2">
              <span className="text-[14px] text-mute">Anything else</span>
              <textarea name="message" rows={3} placeholder="Passengers or load, and when you need the lift" className={`${field} resize-y`} />
            </label>
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-mute">This opens your email app with your details filled in.</p>
              <button type="submit" className="rounded-full bg-signal px-8 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-signal-dark">
                Send enquiry
              </button>
            </div>
            {sent && (
              <p role="status" className="text-[14px] text-ink sm:col-span-2">
                Your email app should now be open with the enquiry ready to send. If it did not open, email {contact.email}.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
