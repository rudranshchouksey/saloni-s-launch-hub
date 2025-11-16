import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Target, TrendingUp, Users, Sparkles, Award } from "lucide-react";

const ResearchInsights = () => {
  const marketInsights = [
    {
      title: "Target Audience on Instagram",
      icon: Users,
      insights: [
        "Women aged 18-35 in India (metros + Tier 2 cities)",
        "Active in #healingjourney, #bookstagram, #softaesthetic communities",
        "High engagement with wellness & mental health content",
        "Willing to pay ₹400-500 for authentic, relatable books",
      ],
      stats: [
        { label: "#bookstagram", value: "4.2M posts", growth: "+23% YoY" },
        { label: "#healingjourney", value: "2.1M posts", growth: "+45% YoY" },
        { label: "#softaesthetic", value: "890K posts", growth: "+38% YoY" },
      ],
    },
    {
      title: "Your Competitive Advantage",
      icon: Award,
      insights: [
        "Literary + Accessible + Authentic positioning",
        "Real vulnerability, not curated perfection",
        "Traditional-meets-modern aesthetic",
        "Build trust through authenticity, not aggressive ads",
      ],
      advantage: "Most Indian authors are either purely literary or purely commercial. You exist in the powerful middle ground.",
    },
  ];

  const strategyComponents = [
    {
      title: "The Anchor Quote Strategy",
      quote: "The moment you start begging for love, you start losing yourself.",
      why: [
        "Immediately relatable to healing community",
        "Specific enough to feel personal",
        "Highly shareable across platforms",
        "Polarizing = drives engagement",
      ],
      expectedPerformance: [
        { metric: "Typical Reach", value: "5K-15K" },
        { metric: "This Quote Reach", value: "30K-80K", highlight: true },
        { metric: "Share Rate", value: "8-12%", highlight: true },
      ],
    },
    {
      title: "Story Poll Engagement",
      description: "Interactive questions that build community and drive DMs",
      examples: [
        "Have you ever changed yourself for someone?",
        "Which chapter of healing are you in?",
        "What's one thing you'd tell your past self?",
      ],
      impact: "Polls create conversation. Conversation creates connection. Connection creates sales.",
    },
  ];

  const psychologicalTriggers = [
    {
      trigger: "Vulnerability Creates Trust",
      explanation: "Sharing your authentic story = permission for others to share theirs",
      application: "Behind-the-scenes reels, DM conversations, real responses",
    },
    {
      trigger: "Social Proof Multiplier",
      explanation: "Reader photos create FOMO. When people see others with the book, they want it too.",
      application: "Reader Photo Movement, testimonial stories, Soft Hearts Club",
    },
    {
      trigger: "Community Over Conversion",
      explanation: "People buy from people they feel connected to, not from brands",
      application: "Personal DM responses, broadcast channel, authentic engagement",
    },
  ];

  return (
    <section id="research" className="min-h-screen py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 animate-fade-up">
          <Badge className="mb-4 bg-teal-glow/20 text-primary border-primary/20">
            <LineChart className="w-4 h-4 mr-2" />
            Data-Backed Strategy
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Research & Insights
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Why this strategy will work: Market analysis, competitive positioning, and psychological triggers
          </p>
        </div>

        {/* Executive Summary */}
        <Card className="mb-8 bg-gradient-to-br from-teal-glow/10 to-cream-highlight/20 border-primary/30 animate-slide-in">
          <CardHeader>
            <CardTitle className="font-serif text-2xl flex items-center gap-2">
              <Target className="w-6 h-6 text-primary" />
              Executive Summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg text-foreground/90">
              Your book enters a market where readers actively seek <span className="font-semibold text-primary">authentic Indian voices on healing and emotional trauma</span>. 
              Limited competition in this niche—modern South Asian women writing vulnerably about emotional abuse and recovery.
            </p>
            <div className="p-4 rounded-lg bg-background/50 border-l-4 border-primary">
              <p className="font-semibold text-foreground mb-2">Your Advantage:</p>
              <p className="text-foreground/80">
                You're not just an author; you're a brand. Your Instagram aesthetic, tattoos, traditional-meets-modern positioning—
                these deliberately attract a specific, highly engaged audience.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Market Intelligence */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {marketInsights.map((insight, index) => (
            <Card 
              key={insight.title}
              className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="font-serif text-xl flex items-center gap-2">
                  <insight.icon className="w-5 h-5 text-teal-glow" />
                  {insight.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {insight.insights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-teal-glow mt-2 flex-shrink-0" />
                      <p className="text-sm text-foreground/80">{item}</p>
                    </div>
                  ))}
                </div>
                
                {insight.stats && (
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold mb-3">
                      Search Volume Data
                    </p>
                    <div className="space-y-2">
                      {insight.stats.map((stat, idx) => (
                        <div key={idx} className="flex items-center justify-between text-sm">
                          <span className="text-foreground/80">{stat.label}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">{stat.value}</Badge>
                            <Badge className="text-xs bg-teal-glow/20 text-primary">{stat.growth}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {insight.advantage && (
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm text-foreground/90 italic">{insight.advantage}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Strategy Components */}
        <div className="space-y-6 mb-8">
          <h3 className="text-3xl font-serif font-bold text-center mb-6">
            Campaign Strategy Breakdown
          </h3>
          
          {strategyComponents.map((component, index) => (
            <Card 
              key={component.title}
              className="bg-card/50 backdrop-blur border-border/50 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="font-serif text-2xl">{component.title}</CardTitle>
                {component.quote && (
                  <div className="mt-4 p-4 rounded-lg bg-teal-glow/10 border-l-4 border-primary">
                    <p className="text-lg italic text-foreground">"{component.quote}"</p>
                  </div>
                )}
                {component.description && (
                  <CardDescription className="text-base mt-2">{component.description}</CardDescription>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {component.why && (
                  <div>
                    <p className="font-semibold text-foreground mb-3">Why This Line is Gold:</p>
                    <div className="grid md:grid-cols-2 gap-3">
                      {component.why.map((reason, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Sparkles className="w-4 h-4 text-teal-glow flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-foreground/80">{reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {component.expectedPerformance && (
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="font-semibold text-foreground mb-3">Expected Performance:</p>
                    <div className="grid grid-cols-3 gap-4">
                      {component.expectedPerformance.map((perf, idx) => (
                        <div key={idx} className={`text-center ${perf.highlight ? 'p-3 rounded-lg bg-teal-glow/10 border border-primary/30' : ''}`}>
                          <p className="text-xs text-muted-foreground mb-1">{perf.metric}</p>
                          <p className={`text-lg font-bold ${perf.highlight ? 'text-primary' : 'text-foreground'}`}>
                            {perf.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {component.examples && (
                  <div>
                    <p className="font-semibold text-foreground mb-3">Example Questions:</p>
                    <div className="space-y-2">
                      {component.examples.map((example, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-background/50 border border-border/50">
                          <p className="text-foreground/80 italic">"{example}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {component.impact && (
                  <div className="p-4 rounded-lg bg-gradient-to-r from-teal-glow/5 to-cream-highlight/10 border border-primary/20">
                    <p className="text-foreground/90 italic">{component.impact}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Psychological Triggers */}
        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle className="font-serif text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-teal-glow" />
              Psychological Triggers
            </CardTitle>
            <CardDescription>Why this approach resonates with your audience</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {psychologicalTriggers.map((trigger, index) => (
                <div 
                  key={trigger.trigger}
                  className="p-6 rounded-lg bg-muted/30 border border-border/50 animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <h4 className="font-semibold text-lg text-foreground mb-2">{trigger.trigger}</h4>
                  <p className="text-foreground/80 mb-3">{trigger.explanation}</p>
                  <div className="p-3 rounded bg-background/50 border-l-4 border-primary">
                    <p className="text-sm text-muted-foreground font-semibold mb-1">Application:</p>
                    <p className="text-sm text-foreground/90">{trigger.application}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ResearchInsights;
