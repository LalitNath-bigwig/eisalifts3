import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import CtaBanner from "@/components/lifts/CtaBanner";
import OptionTabs from "@/components/lifts/OptionTabs";
import SplitHero from "@/components/lifts/SplitHero";
import StepsList from "@/components/lifts/StepsList";
import CarPanel from "@/components/residential/CarPanel";
import Intro from "@/components/residential/Intro";
import Types from "@/components/residential/Types";
import { customOptions, installSteps } from "@/residential";

export const metadata: Metadata = {
  title: "Residential Lifts | Home, Villa & Apartment Elevators",
  description:
    "Compact, quiet residential lifts for homes, villas and apartments. Gearless, machine-room-less, single-phase operation with expert installation.",
};

export default function ResidentialLiftsPage() {
  return (
    <>
      <a
        href="#types"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <SplitHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Lifts", href: "/lifts" }, { label: "Residential" }]}
          lines={["Residential lifts", "designed for", "everyday living"]}
          paragraphs={["Move between floors safely and comfortably with residential elevators that fit your space, your style and your family."]}
          ctas={[{ label: "Get a free site visit", href: "#enquiry", primary: true }]}
          image={{ src: "/img/residential/onyx-cabin.jpg", alt: "An open lift cabin with mirrored steel walls, framed in backlit onyx" }}
          badge="340 kg, up to 4 stops"
        />
        <Intro />
        <Types />
        <CarPanel />
        <StepsList
          id="installation"
          title="Installed with care and precision"
          intro="Good residential elevator installation depends on getting the details right before work begins."
          steps={installSteps}
          image={{ src: "/img/open-car.jpg", alt: "An open lift car with lit interior, seen from a dark landing" }}
        />
        <OptionTabs
          id="customise"
          title="Customise your lift to suit your needs"
          intro="As residential elevator suppliers, we help you choose each detail."
          label="Customisation options"
          options={customOptions}
        />
        <CtaBanner
          title="Ready to plan your lift?"
          paragraphs={["Book a free site visit and we will suggest the right model for your home."]}
          cta={{ label: "Get a free site visit", href: "#enquiry" }}
          image={{ src: "/img/residential/lift-core-spiral.jpg" }}
        />
        <Enquiry defaultType="Home lifts" />
      </main>
      <Footer />
    </>
  );
}
