import type { Metadata } from "next";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import CtaBanner from "@/components/lifts/CtaBanner";
import Faq from "@/components/lifts/Faq";
import FeatureSplit from "@/components/lifts/FeatureSplit";
import OptionTabs from "@/components/lifts/OptionTabs";
import ProcessTrack from "@/components/lifts/ProcessTrack";
import SplitHero from "@/components/lifts/SplitHero";
import StepsList from "@/components/lifts/StepsList";
import TypeCards from "@/components/lifts/TypeCards";
import {
  complements,
  engineeringSteps,
  projectSteps,
  spaces,
  villaFaqs,
  villaFeatures,
  villaLiftTypes,
  villaMaterials,
  villaSafety,
  villaWhyChoose,
} from "@/villa-lifts";

export const metadata: Metadata = {
  title: "Villa Lifts That Complement Your Architecture | EISA Lifts",
  description:
    "Customised glass, panoramic, compact and indoor or outdoor villa lifts by EISA Lifts, designed around your villa's layout and style. Get a free consultation.",
};

export default function VillaLiftsPage() {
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
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Lifts", href: "/lifts" },
            { label: "Residential", href: "/residential-lifts" },
            { label: "Villa lifts" },
          ]}
          lines={["Villa lifts that complement", "your architecture"]}
          paragraphs={[
            "Bring convenience, comfort and refined design to every floor of your villa with EISA Lifts. We manufacture customised villa lifts that fit your property’s layout, architectural style and functional requirements.",
            "From elegant glass cabins to space-conscious lift designs, every solution is planned around the way you want your home to feel and function.",
          ]}
          ctas={[
            { label: "Explore Villa Lifts", href: "#types" },
            { label: "Get a Free Consultation", href: "#enquiry", primary: true },
          ]}
          image={{ src: "/img/residential/villa-lift-gold.jpg", alt: "Gold-finished lift doors beside a marble staircase and potted palms" }}
          badge="Glass, panoramic, compact and custom"
        />

        <TypeCards
          title="Explore villa lift designs for every kind of villa"
          intro="Every villa has its own architectural character, space requirements and design preferences. Our villa lifts balance appearance and performance across different layouts, interiors and installation requirements."
          types={villaLiftTypes}
        />

        <FeatureSplit
          id="customise"
          title="A villa lift that complements your architecture"
          intro="A well-designed villa lift should feel like a natural part of your property, from cabin dimensions to interior finishes."
          items={complements}
          image={{ src: "/img/residential/brass-lift-doors.jpg", alt: "Brass lift doors in a warmly lit hallway with wall lamps", className: "object-[85%_center]" }}
          imageSide="left"
          layout="rows"
        />

        <FeatureSplit
          id="features"
          title="Features that make every villa lift exceptional"
          intro="A villa lift should deliver more than floor-to-floor movement. Its design and operation should add to the comfort of everyday living."
          items={villaFeatures}
          image={{ src: "/img/residential/wood-panel-buttons.jpg", alt: "Lit lift buttons set into a dark wood-finished panel" }}
          tone="mist"
          layout="rows"
        />

        <OptionTabs
          id="materials"
          title="Premium materials for a refined villa experience"
          intro="Materials shape both the cabin’s appearance and its long-term usability. Choose a material to see it."
          label="Materials and finishes"
          options={villaMaterials}
        />

        <FeatureSplit
          id="safety"
          title="Advanced safety features for complete peace of mind"
          intro="We consider the lift’s intended use, building requirements and appropriate safety provisions while planning and manufacturing each solution."
          items={villaSafety}
          image={{ src: "/img/residential/lift-buttons.jpg", alt: "Close-up of round stainless steel lift buttons with numbers and Braille" }}
          tone="dark"
          imageSide="left"
        />

        <FeatureSplit
          id="spaces"
          title="Villa lifts designed for different spaces and structures"
          intro="Not every villa is built with a dedicated lift shaft or the same structure. Choosing the right lift starts with understanding the building, the available space and the installation conditions."
          items={spaces}
          image={{ src: "/img/home.jpg", alt: "A modern villa at dusk with a lit double-height glass atrium" }}
          layout="rows"
        />

        <ProcessTrack
          title="How we engineer and manufacture your villa lift"
          intro="Our approach brings together planning, engineering, component selection and quality checks at every important stage."
          steps={engineeringSteps}
        />

        <StepsList
          id="planning"
          title="From your first consultation to final installation"
          intro="Getting a villa lift involves more than choosing a cabin design. We move your project from initial planning to installation and ongoing support."
          steps={projectSteps}
          image={{ src: "/img/residential/technician-panel.jpg", alt: "A technician wiring a lift control panel", className: "object-[center_35%]" }}
          tone="light"
        />

        <FeatureSplit
          id="why-eisa"
          title="Why choose EISA Lifts for your villa?"
          intro="A villa lift is a long-term addition to your property, and it deserves thoughtful planning and attention to the smallest details."
          items={villaWhyChoose}
          image={{ src: "/img/hero-indicator.jpg", alt: "A brass floor indicator above lift doors in a timber-panelled lobby" }}
          tone="mist"
          layout="rows"
        />

        <Faq title="Frequently asked questions about villa lifts" faqs={villaFaqs} />

        <CtaBanner
          title="Give your villa the comfort of a beautifully designed lift"
          paragraphs={[
            "Your villa deserves a lifting solution that fits its architecture, available space and everyday requirements. Explore customised villa lift designs that bring together thoughtful engineering, refined finishes and convenient movement across every floor.",
            "Let’s discuss your space, design preferences and requirements to find the right villa lift for your property.",
          ]}
          cta={{ label: "Discuss Your Villa Lift Requirements", href: "#enquiry" }}
          image={{ src: "/img/residential/atrium-capsules.jpg" }}
        />

        <Enquiry defaultType="Home lifts" />
      </main>
      <Footer />
    </>
  );
}
