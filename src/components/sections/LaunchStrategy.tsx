import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Rocket, Calendar, Heart, MessageSquare, Camera } from "lucide-react";

const LaunchStrategy = () => {
  const weeks = [
    {
      week: "Week 1",
      theme: "Building Anticipation",
      days: [
        { day: 1, title: "Teaser Post", description: "Share emotional book excerpt with 'Coming Soon' caption" },
        { day: 2, title: "Story Polls", description: "Ask followers about their healing journeys" },
        { day: 3, title: "Behind-the-Scenes", description: "Show writing process, vulnerability" },
        { day: 4, title: "Countdown Begins", description: "Start 30-day countdown to launch" },
        { day: 5, title: "Reader Connection", description: "Share why this book matters" },
      ],
    },
    {
      week: "Week 2",
      theme: "Content Momentum",
      days: [
        { day: 6, title: "Reel #1", description: "Emotional hook about healing" },
        { day: 7, title: "Q&A Session", description: "Answer follower questions in stories" },
        { day: 8, title: "Reel #2", description: "Book journey and inspiration" },
        { day: 9, title: "DM Strategy Launch", description: "Begin warm influencer outreach" },
        { day: 10, title: "Community Spotlight", description: "Feature reader story" },
      ],
    },
    {
      week: "Week 3",
      theme: "Launch Preparation",
      days: [
        { day: 11, title: "Reel #3", description: "What readers will gain from the book" },
        { day: 12, title: "Pre-order Announcement", description: "Open pre-orders with special offer" },
        { day: 13, title: "Influencer Features", description: "Share gifting partnerships" },
        { day: 14, title: "Reel #4", description: "Testimonials and early reactions" },
        { day: 15, title: "Reader Photo Movement", description: "Launch #BeforeTheBruises campaign" },
      ],
    },
    {
      week: "Week 4",
      theme: "Launch Week",
      days: [
        { day: 16, title: "Final Countdown", description: "7 days to launch excitement" },
        { day: 17, title: "Reel #5", description: "Raw, emotional launch message" },
        { day: 18, title: "Soft Hearts Club", description: "Announce exclusive reader community" },
        { day: 19, title: "Launch Day!", description: "Big announcement, celebrations, links" },
        { day: 20, title: "Gratitude & Momentum", description: "Thank supporters, share early wins" },
      ],
    },
  ];

  return (
    <section id="launch-plan" className="py-20 px-4 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <Rocket className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            30-Day Launch Strategy
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete timeline to build anticipation, engage your audience, and launch successfully
          </p>
        </div>

        {/* Strategy Overview */}
        <Card className="p-8 mb-12 shadow-soft bg-gradient-to-br from-primary/5 to-accent/5">
          <h3 className="text-2xl font-serif font-bold mb-4">Launch Philosophy</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            This launch strategy focuses on authentic connection, emotional resonance, and community building. 
            Rather than aggressive selling, we'll cultivate genuine relationships and let the book's message 
            speak through vulnerability and shared experiences.
          </p>
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-card">
              <Heart className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Authentic Storytelling</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-card">
              <MessageSquare className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Community Engagement</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-card">
              <Camera className="w-5 h-5 text-accent" />
              <span className="text-sm font-medium">Visual Storytelling</span>
            </div>
          </div>
        </Card>

        {/* Weekly Timeline */}
        <div className="space-y-8">
          {weeks.map((week, weekIndex) => (
            <Card key={weekIndex} className="p-6 shadow-soft hover:shadow-glow transition-all">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <Badge className="mb-2 bg-primary text-primary-foreground">{week.week}</Badge>
                  <h3 className="text-2xl font-serif font-bold text-foreground">{week.theme}</h3>
                </div>
                <Calendar className="w-8 h-8 text-accent" />
              </div>
              
              <div className="space-y-3">
                {week.days.map((day, dayIndex) => (
                  <div
                    key={dayIndex}
                    className="flex items-start gap-4 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors group"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm group-hover:scale-110 transition-transform">
                      {day.day}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-1">{day.title}</h4>
                      <p className="text-sm text-muted-foreground">{day.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Key Campaigns */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <Card className="p-6 shadow-soft">
            <h3 className="text-xl font-serif font-bold mb-4">📸 Reader Photo Movement</h3>
            <p className="text-muted-foreground mb-4">
              Encourage readers to share photos with the book using #BeforeTheBruises. 
              Feature the best submissions to build community and social proof.
            </p>
            <Badge variant="outline">Viral Potential</Badge>
          </Card>

          <Card className="p-6 shadow-soft">
            <h3 className="text-xl font-serif font-bold mb-4">💝 Soft Hearts Club</h3>
            <p className="text-muted-foreground mb-4">
              Exclusive reader community for early supporters. Offer behind-the-scenes content, 
              first access to new releases, and special discussions.
            </p>
            <Badge variant="outline">Community Building</Badge>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default LaunchStrategy;
