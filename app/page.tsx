import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import HowItWorks from "@/components/HowItWorks";
import StatsSection from "@/components/StatsSection";
import Categories from "@/components/Categories";
import Benefits from "@/components/Benefits";
import ValueProp from "@/components/ValueProp";
import FeaturesHighlight from "@/components/FeaturesHighlight";
import WhyKaroPitch from "@/components/WhyKaroPitch";
import Process from "@/components/Process";
import Testimonials from "@/components/Testimonials";
import Investors from "@/components/Investors";
import Startups from "@/components/Startups";
import KaroStartup from "@/components/KaroStartup";
import CallToActionGradient from "@/components/CallToActionGradient";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsSection />
      <About />
      <HowItWorks />
      <ValueProp />
      <Categories />
      <FeaturesHighlight />
      <Benefits />
      <WhyKaroPitch />
      <Process />
      <Testimonials />
      <Investors />
      <Startups />
      <KaroStartup />
      <CallToActionGradient />
      <CTA />
    </main>
  );
}