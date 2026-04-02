import SidebarLayout from "@/components/layout/SidebarLayout";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import WhyUs from "@/components/home/WhyUs";
import ServicesOverview from "@/components/home/ServicesOverview";
import Outcomes from "@/components/home/Outcomes";
import Process from "@/components/home/Process";
import EngagementModels from "@/components/home/EngagementModels";
import Industries from "@/components/home/Industries";
import AboutPreview from "@/components/home/AboutPreview";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";

const Index = () => (
  <SidebarLayout>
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
    <Footer />
  </SidebarLayout>
);

export default Index;
