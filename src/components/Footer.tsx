import Image from "next/image";
import Link from "next/link";
import { contact } from "@/content";
import { liftMenu, resolve, techMenu } from "@/nav";

type Item = { label: string; href: string };
type Column = { title: string; href?: string; items: Item[] };

/* Lift columns follow the sitemap (src/nav.ts), so the footer and header menu never drift apart. */
const withItems = liftMenu.filter((g) => g.items);
const single = liftMenu.filter((g) => !g.items);

const columns: Column[] = [
  ...withItems.map((g) => ({
    title: g.label,
    href: resolve(g),
    items: g.items!.map((it) => ({ label: it.label, href: resolve(it) })),
  })),
  {
    title: "More lifts",
    items: [...single.map((g) => ({ label: g.label, href: resolve(g) })), { label: "All lifts", href: "/lifts" }],
  },
  { title: "Technologies", items: techMenu.map((t) => ({ label: t.label, href: resolve(t) })) },
];

const linkCls = "text-white/70 transition-colors hover:text-white";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-graphite text-white">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 sm:px-10 sm:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Call to action */}
          <div className="lg:col-span-4">
            <p className="wide max-w-[18ch] text-[clamp(1.6rem,2.4vw,2.25rem)] leading-tight">Planning a lift? Talk to our team.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#enquiry" className="rounded-full bg-signal px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-signal-dark">
                Get a quote
              </a>
              <a href={contact.phones[0].href} className="tabular rounded-full border border-white/20 px-6 py-3 text-[14px] text-white transition-colors hover:border-white/60">
                {contact.phones[0].label}
              </a>
            </div>
          </div>

          {/* Sitemap */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 lg:col-span-8">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[14px] font-medium">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-white/70">{c.title}</Link>
                  ) : (
                    c.title
                  )}
                </p>
                <ul className="mt-4 flex flex-col gap-2.5 text-[14px]">
                  {c.items.map((it) => (
                    <li key={it.label}>
                      <Link href={it.href} className={linkCls}>{it.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>


        {/* Contact, as one row so neither side of the footer runs long */}
        <dl className="mt-16 grid gap-8 border-t border-white/10 pt-10 text-[14px] sm:grid-cols-3 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <dt className="text-white/45">Corporate office</dt>
            <dd className="mt-2 leading-relaxed text-white/75">
              <address className="not-italic">
                {contact.company}
                <br />
                {contact.address.join(", ")}
              </address>
            </dd>
          </div>
          <div className="lg:col-span-4">
            <dt className="text-white/45">Phone</dt>
            <dd className="tabular mt-2 flex flex-col gap-1">
              {contact.phones.map((p) => (
                <a key={p.href} href={p.href} className={`w-fit ${linkCls}`}>{p.label}</a>
              ))}
              <span className="text-white/50">Fax {contact.fax}</span>
            </dd>
          </div>
          <div className="lg:col-span-4">
            <dt className="text-white/45">Email</dt>
            <dd className="mt-2">
              <a href={`mailto:${contact.email}`} className={`w-fit ${linkCls}`}>{contact.email}</a>
            </dd>
          </div>
        </dl>

        <Image
          src="/logo-red.png"
          alt="EISA Lifts"
          width={900}
          height={182}
          sizes="(min-width:1440px) 1360px, 100vw"
          className="mt-16 h-auto w-full opacity-90"
        />
      </div>

      <div className="mx-auto mt-8 flex max-w-[1440px] flex-col gap-3 border-t border-white/10 px-5 py-6 text-[13px] text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <p>© 2026 EISA Lifts Pvt. Ltd. All rights reserved. Photography from Unsplash and Pexels.</p>
        <a href="#top" className="w-fit transition-colors hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  );
}
