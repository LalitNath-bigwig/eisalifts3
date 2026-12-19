import Clients from "@/components/Clients";
import Engineering from "@/components/Engineering";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Survey from "@/components/Survey";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Materials from "@/components/Materials";
import Range from "@/components/Range";
import ShaftRail from "@/components/ShaftRail";
import Standards from "@/components/Standards";

export default function Home() {
  return (
    <>
      <a
        href="#range"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Header />
      <ShaftRail />
      <main>
        <Hero />
        <Range />
        <Engineering />
        <Materials />
        <Standards />
        <Clients />
        <Survey />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
