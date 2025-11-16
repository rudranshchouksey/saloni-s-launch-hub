import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import MediaKit from "@/components/sections/MediaKit";
import LaunchStrategy from "@/components/sections/LaunchStrategy";
import PlaceholderSection from "@/components/sections/PlaceholderSection";
import { Calendar, Users, Video, Download, BarChart } from "lucide-react";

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
      <PlaceholderSection
        id="analytics"
        title="Analytics Dashboard"
        description="Track your metrics, engagement rates, and campaign performance in real-time"
        icon={BarChart}
      />
      <PlaceholderSection
        id="reel-guide"
        title="Reel Shooting Guide"
        description="Step-by-step shooting guides for all 6 reels with hooks, scripts, and shot lists"
        icon={Video}
      />
      <PlaceholderSection
        id="influencer"
        title="Influencer Outreach"
        description="Curated list of influencers, DM scripts, and gifting strategy for maximum impact"
        icon={Users}
      />
      <PlaceholderSection
        id="calendar"
        title="Content Calendar"
        description="Week-by-week content planning with daily reel ideas and posting schedules"
        icon={Calendar}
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
