import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import PartnersSection from "@/components/sections/PartnersSection";
import PackagesSection from "@/components/sections/PackagesSection";
import AccommodationsSection from "@/components/sections/AccommodationsSection";
import DistanceSection from "@/components/sections/DistanceSection";
import TransportSection from "@/components/sections/TransportSection";
import ScholarsSection from "@/components/sections/ScholarsSection";
import SpiritualImageSection from "@/components/sections/SpiritualImageSection";
import CountersSection from "@/components/sections/CountersSection";
import BlogSection from "@/components/sections/BlogSection";
import HealthSafetySection from "@/components/sections/HealthSafetySection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import ContactFooter from "@/components/sections/ContactFooter";

const Index = () => (
  <div className="overflow-x-hidden">
    <Navbar />
    <HeroSection />
    <PartnersSection />
    <PackagesSection />
    <AccommodationsSection />
    <DistanceSection />
    <TransportSection />
    <ScholarsSection />
    <SpiritualImageSection />
    <CountersSection />
    <BlogSection />
    <HealthSafetySection />
    <ReviewsSection />
    <ContactFooter />
  </div>
);

export default Index;
