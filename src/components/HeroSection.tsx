import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Users, Image as ImageIcon, TrendingUp, Calendar, BarChart3, Eye } from "lucide-react";
import saloniPortrait from "@/assets/saloni-portrait.jpg";
import bookCover from "@/assets/book-cover.jpg";

interface HeroSectionProps {
  onNavigate: (section: string) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  const metrics = [
    { icon: Users, label: "Followers", value: "1,385" },
    { icon: ImageIcon, label: "Total Uploads", value: "116" },
    { icon: TrendingUp, label: "Engagement Rate", value: "10.22%" },
    { icon: Calendar, label: "Content", value: "19" },
    { icon: BarChart3, label: "Avg Posts/Day", value: "0.63" },
    { icon: Eye, label: "Total Organic Views", value: "72K" },
  ];

  const ctaButtons = [
    { label: "Media Kit", section: "media-kit" },
    { label: "Launch Plan", section: "launch-plan" },
    { label: "Analytics Tracker", section: "analytics" },
    { label: "Reel Guide", section: "reel-guide" },
    { label: "Influencer Outreach", section: "influencer" },
    { label: "Downloads", section: "downloads" },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16 film-grain">
      {/* Hero Header */}
      <div className="max-w-7xl w-full space-y-12 animate-fade-up">
        {/* Title */}
        <div className="text-center space-y-4">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight">
            Before The Bruises
          </h1>
          <p className="text-xl md:text-2xl font-serif italic text-primary">
            Marketing & Launch Strategy Portal
          </p>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            A centralized home for Saloni's content, analytics, collaborations & launch journey.
          </p>
        </div>

        {/* Visual Layout - Images and Metrics */}
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left Side - Portrait */}
          <div className="relative group animate-slide-in">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl transform translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
            <div className="relative overflow-hidden rounded-2xl shadow-soft">
              <img
                src={saloniPortrait}
                alt="Saloni Hassaan"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-primary-foreground">
                <p className="text-2xl font-serif font-bold">Saloni Hassaan</p>
                <p className="text-sm opacity-90">Author & Creator</p>
              </div>
            </div>
          </div>

          {/* Right Side - Book Cover and Metrics */}
          <div className="space-y-6">
            <div className="relative group">
              <div className="absolute inset-0 bg-accent/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all glow-teal"></div>
              <div className="relative overflow-hidden rounded-2xl shadow-soft bg-card">
                <img
                  src={bookCover}
                  alt="Before The Bruises Book Cover"
                  className="w-full h-[300px] object-contain p-8 hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Instagram Metrics Card */}
            <Card className="p-6 shadow-soft border-2 border-primary/20 hover:border-primary/40 transition-colors animate-slide-in">
              <h3 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                Instagram Metrics (Live Overview)
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors group"
                  >
                    <metric.icon className="w-5 h-5 text-primary group-hover:text-accent transition-colors" />
                    <div>
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                      <p className="text-lg font-bold text-foreground animate-pulse-gentle">
                        {metric.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4 text-center italic">
                Updated automatically
              </p>
            </Card>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 pt-8">
          {ctaButtons.map((button, index) => (
            <Button
              key={index}
              onClick={() => onNavigate(button.section)}
              className="px-6 py-6 text-base font-medium bg-primary hover:bg-accent hover:shadow-glow transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {button.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-20 text-center">
        <p className="text-sm text-muted-foreground">
          Created for Saloni Hassaan — Designed & Developed by{" "}
          <span className="text-primary font-medium">Rudransh Chouksey</span> ✨
        </p>
      </footer>
    </section>
  );
};

export default HeroSection;
