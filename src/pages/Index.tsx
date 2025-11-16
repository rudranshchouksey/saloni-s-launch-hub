import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import MediaKit from "@/components/sections/MediaKit";
import LaunchStrategy from "@/components/sections/LaunchStrategy";
import ContentCalendar from "@/components/sections/ContentCalendar";
import InfluencerOutreach from "@/components/sections/InfluencerOutreach";
import ReelGuide from "@/components/sections/ReelGuide";
import PlaceholderSection from "@/components/sections/PlaceholderSection";
import { Download, BarChart } from "lucide-react";

const Index = () => {
  const sectionsRef = useRef<{ [key: string]: HTMLElement | null }>({});

  const handleNavigate = (section: string) => {
    const element = document.getElementById(section);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen">
      <HeroSection onNavigate={handleNavigate} />
      <MediaKit />
      <LaunchStrategy />
      <ContentCalendar />
      <ReelGuide />
      <InfluencerOutreach />
      <PlaceholderSection
        id="analytics"
        title="Analytics Dashboard"
        description="Track your metrics, engagement rates, and campaign performance in real-time"
        icon={BarChart}
      />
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
