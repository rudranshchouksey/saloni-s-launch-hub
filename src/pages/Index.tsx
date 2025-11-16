import { useRef } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MediaKit from "@/components/sections/MediaKit";
import LaunchStrategy from "@/components/sections/LaunchStrategy";
import QuickStartPlaybook from "@/components/sections/QuickStartPlaybook";
import ContentCalendar from "@/components/sections/ContentCalendar";
import ReelGuide from "@/components/sections/ReelGuide";
import InfluencerOutreach from "@/components/sections/InfluencerOutreach";
import AnalyticsDashboard from "@/components/sections/AnalyticsDashboard";
import ResearchInsights from "@/components/sections/ResearchInsights";
import PlaceholderSection from "@/components/sections/PlaceholderSection";
import { Download } from "lucide-react";

const Index = () => {
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      const offset = 80; // Account for fixed navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={handleNavigate} />
      <div id="hero">
        <HeroSection onNavigate={handleNavigate} />
      </div>
      <MediaKit />
      <LaunchStrategy />
      <QuickStartPlaybook />
      <ContentCalendar />
      <ReelGuide />
      <InfluencerOutreach />
      <AnalyticsDashboard />
      <ResearchInsights />
      <PlaceholderSection
        id="downloads"
        title="Downloads Center"
        description="Access all PDFs, templates, and resources in one convenient location"
        icon={Download}
      />
    </div>
  );
};

export default Index;
