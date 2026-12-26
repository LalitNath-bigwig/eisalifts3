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
  buildSteps,
  designedAround,
  homeFaqs,
  homeFeatures,
  homeLiftTypes,
  materials,
  planningSteps,
  safety,
  whyChoose,
} from "@/home-lifts";

export const metadata: Metadata = {
  title: "Home Lifts for Modern Homes in India | EISA Lifts",
  description:
    "Explore compact, glass, hydraulic and custom home lifts by EISA Lifts, designed around your space. Get a free consultation.",
};

export default function HomeLiftsPage() {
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
            { label: "Home lifts" },
          ]}
          lines={["Home lifts for", "modern homes"]}
          paragraphs={[
            "Explore comfortable, space-efficient and beautifully designed home lifts by EISA Lifts. Find the right lifting solution for your home’s layout, space and lifestyle.",
            "Whether you want a simple lift for home use or a statement glass cabin, a home lift makes every floor easy to reach for your whole family.",
          ]}
          ctas={[
            { label: "Explore Home Lifts", href: "#types" },
            { label: "Get a Free Consultation", href: "#enquiry", primary: true },
          ]}
          image={{ src: "/img/residential/hero-lift-cabin.jpg", alt: "A warmly lit lift cabin with bronze doors open onto a dark landing" }}
          badge="Compact, glass, hydraulic and custom"
        />

        <TypeCards
          title="Find the right home lift for your space"
          intro="The best lift for home in India is the one that fits your building, your family and your budget."
          types={homeLiftTypes}
        />

        <FeatureSplit
          id="designed-around-you"
          title="Designed around your home, not the other way around"
          intro="Every house is different, so we start with yours."
          items={designedAround}
          image={{ src: "/img/residential/brass-lift-doors.jpg", alt: "Brass lift doors in a warmly lit hallway with wall lamps", className: "object-[85%_center]" }}
          imageSide="left"
        />

        <FeatureSplit
          id="features"
          title="Explore the features that make every ride better"
          items={homeFeatures}
          image={{ src: "/img/residential/wood-panel-buttons.jpg", alt: "Lit lift buttons set into a dark wood-finished panel" }}
          tone="mist"
          layout="rows"
        />

        <OptionTabs
          id="materials"
          title="Quality materials. Thoughtful craftsmanship."
          intro="Choose a material to see it."
          label="Materials and finishes"
          options={materials}
        />

        <FeatureSplit
          id="safety"
          title="Your family’s safety comes first"
          items={safety}
          image={{ src: "/img/residential/lift-buttons.jpg", alt: "Close-up of round stainless steel lift buttons with numbers and Braille" }}
          tone="dark"
          imageSide="left"
        />

        <StepsList
          id="planning"
          title="From planning to installation, we handle it all"
          intro="As home elevator suppliers, we stay with you from the first visit to after-sales care."
          steps={planningSteps}
          image={{ src: "/img/residential/technician-panel.jpg", alt: "A technician wiring a lift control panel", className: "object-[center_35%]" }}
          tone="light"
        />

        <ProcessTrack
          title="How we build your home lift"
          intro="As home elevator manufacturers, we follow a clear process."
          steps={buildSteps}
        />

        <FeatureSplit
          id="why-eisa"
          title="Why choose EISA Lifts for your home?"
          items={whyChoose}
          image={{ src: "/img/hero-indicator.jpg", alt: "A brass floor indicator above lift doors in a timber-panelled lobby" }}
          layout="rows"
        />

        <Faq title="Frequently asked questions about home lifts" faqs={homeFaqs} />

        <CtaBanner
          title="Bring comfort and convenience home with EISA Lifts"
          paragraphs={[
            "Looking for the best home lifts in India or the best home elevators for your family? Find a home lift designed around your space, preferences and requirements. Talk to our team to explore the right solution for your home.",
            "From home lifts India wide to home elevators India buyers can tailor, the best lifts in India are the ones that fit your needs safely. Ask us about electric lifts for homes and the right home elevator lift for yours.",
          ]}
          cta={{ label: "Get a Home Lift Consultation", href: "#enquiry" }}
          image={{ src: "/img/residential/atrium-capsules.jpg" }}
        />

        <Enquiry defaultType="Home lifts" />
      </main>
      <Footer />
    </>
  );
}
