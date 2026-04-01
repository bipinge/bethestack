import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import ServicesOverview from "@/components/home/ServicesOverview";
import Outcomes from "@/components/home/Outcomes";
import Process from "@/components/home/Process";
import Industries from "@/components/home/Industries";
import EngagementModels from "@/components/home/EngagementModels";
import AboutPreview from "@/components/home/AboutPreview";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

const Index = () => (
  <>
    <Navbar />
    <main>
      <Hero />
      <WhyUs />
      <ServicesOverview />
      <Outcomes />
      <Process />
      <EngagementModels />
      <Industries />
      <AboutPreview />
      <FAQ />
      <FinalCTA />
    </main>
    <Footer />
  </>
);

export default Index;
