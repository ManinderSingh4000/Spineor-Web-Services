import HeroSection from "../components/about/HeroSection";
import MissionVision from "../components/about/MissionVision";
import ApproachSection from "../components/about/ApproachSection";
import IndustriesSection from "../components/about/IndustriesSection";
import MetricsSection from "../components/about/MetricsSection";
import FAQSection from "../components/about/FAQSection";
import CTASection from "../components/about/CTASection";
import WhyChooseUs from "../components/about/WhyChooseUs";

const AboutPage = () => {
  return (
    <main className="overflow-hidden bg-[#f3f3f3]">
      <HeroSection />

      <div className="bg-white">
        <MissionVision />
      </div>

      <ApproachSection />

      <IndustriesSection />

      <MetricsSection />

      <WhyChooseUs />

      <div className="bg-white">
        <FAQSection tagline="Support" />
      </div>

      <CTASection />
    </main>
  );
};

export default AboutPage;
