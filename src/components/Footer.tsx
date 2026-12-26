import Image from "next/image";
import { contact, products } from "@/content";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-graphite text-white">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pt-20 sm:px-10 md:grid-cols-3">
        <div>
          <p className="text-[14px] text-white/50">Corporate office</p>
          <address className="mt-3 text-[15px] not-italic leading-relaxed text-white/80">
            {contact.company}
            <br />
            {contact.address.join(", ")}
          </address>
        </div>
        <div>
          <p className="text-[14px] text-white/50">Talk to us</p>
          <div className="tabular mt-3 flex flex-col gap-1.5 text-[15px] text-white/80">
            {contact.phones.map((p) => (
              <a key={p.href} href={p.href} className="w-fit hover:text-white">{p.label}</a>
            ))}
            <span>Fax {contact.fax}</span>
            <a href={`mailto:${contact.email}`} className="w-fit hover:text-white">{contact.email}</a>
          </div>
        </div>
        <nav aria-label="Lifts">
          <p className="text-[14px] text-white/50">Lifts</p>
          <ul className="mt-3 grid grid-cols-1 gap-1.5 text-[15px] text-white/80 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {products.map((p) => (
              <li key={p.slug}>
                <a href={p.slug === "home" ? "/residential-lifts" : `/lifts#lift-${p.slug}`} className="hover:text-white">{p.slug === "home" ? "Residential lifts" : p.name}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-20 max-w-[1440px] px-5 sm:px-10">
        <Image src="/logo-red.png" alt="EISA Lifts" width={900} height={182} className="h-auto w-full" />
      </div>
      <p className="mx-auto max-w-[1440px] px-5 py-8 text-[13px] text-white/40 sm:px-10">
        © 2026 EISA Lifts Pvt. Ltd. All rights reserved. Photography from Unsplash and Pexels.
      </p>
    </footer>
  );
}
