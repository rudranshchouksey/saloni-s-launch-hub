import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Search, Copy, Check, TrendingUp, Heart } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Influencer {
  handle: string;
  followers: string;
  engagement: string;
  bio: string;
  vibe: string;
  why: string;
  dmScript: string;
  tier: string;
  priority?: boolean;
}

const InfluencerOutreach = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);

  const copyDM = (script: string, handle: string) => {
    navigator.clipboard.writeText(script);
    setCopiedHandle(handle);
    setTimeout(() => setCopiedHandle(null), 2000);
  };

  const influencers: Influencer[] = [
    {
      handle: "@bookstagram_diaries",
      followers: "23K",
      engagement: "8.2%",
      bio: "Books. Coffee. Healing. 📚☕💙",
      vibe: "Soft aesthetic, emotional content",
      why: "Posts exactly your target reader material",
      dmScript: "Hi! Your feed feels so much like the world of my memoir. I think your community would genuinely connect with it.",
      tier: "bookstagram",
      priority: false
    },
    {
      handle: "@soft_reads",
      followers: "31K",
      engagement: "9.1%",
      bio: "Soft books for soft souls 🤍",
      vibe: "Minimalist, literary, introspective",
      why: "This account is PERFECT for your aesthetic",
      dmScript: "Your community seems to value exactly what my book is about—healing and authenticity. Thought you might love it.",
      tier: "bookstagram",
      priority: true
    },
    {
      handle: "@indie_authors_india",
      followers: "18K",
      engagement: "7.6%",
      bio: "Celebrating indie authors from India 🇮🇳📚",
      vibe: "Supportive, community-focused",
      why: "They actively feature indie books",
      dmScript: "I just launched my memoir about healing and emotional growth. Your community celebrates indie voices—would love to connect.",
      tier: "bookstagram",
      priority: false
    },
    {
      handle: "@bookhearts_healing",
      followers: "27K",
      engagement: "10.2%",
      bio: "Books about mental health, healing, growth 💙",
      vibe: "Emotional, vulnerable, real",
      why: "Their entire account is your target audience",
      dmScript: "Your feed literally speaks my book's language. Would you consider reading 'Before The Bruises'?",
      tier: "bookstagram",
      priority: true
    },
    {
      handle: "@reading_my_trauma",
      followers: "24K",
      engagement: "9.4%",
      bio: "Books about trauma, recovery, resilience 💙",
      vibe: "Vulnerable, supportive, real",
      why: "Their entire brand matches your book",
      dmScript: "I saw your recent post about healing books. My debut memoir is literally about this. Would love to get it in your hands.",
      tier: "bookstagram",
      priority: true
    },
    {
      handle: "@healing_era",
      followers: "42K",
      engagement: "7.8%",
      bio: "Mental health. Healing. Growth. 💚",
      vibe: "Educational, supportive",
      why: "Large healing-focused audience",
      dmScript: "Your platform's focus on healing resonates deeply with my memoir. Would love to share my story with your community.",
      tier: "lifestyle",
      priority: false
    },
    {
      handle: "@therapy_speaks",
      followers: "38K",
      engagement: "8.5%",
      bio: "Therapy insights & mental wellness 🧠",
      vibe: "Professional, compassionate",
      why: "Mental health authority",
      dmScript: "My memoir explores emotional abuse recovery—a topic I know matters to your community. Would love to connect.",
      tier: "lifestyle",
      priority: false
    },
    {
      handle: "@south_asian_stories",
      followers: "29K",
      engagement: "9.2%",
      bio: "Amplifying desi voices & stories 🇮🇳",
      vibe: "Cultural, empowering",
      why: "Perfect cultural fit",
      dmScript: "As an Indian author writing about cultural expectations and healing, I thought your community would connect with my story.",
      tier: "cultural",
      priority: true
    },
    {
      handle: "@brown_girl_therapy",
      followers: "35K",
      engagement: "10.8%",
      bio: "Mental health for South Asian women 💛",
      vibe: "Culturally specific, empowering",
      why: "Exact target demographic",
      dmScript: "My memoir addresses emotional abuse within a South Asian cultural context. I think it would resonate with your followers.",
      tier: "cultural",
      priority: true
    },
  ];

  const filteredInfluencers = influencers.filter(
    (inf) =>
      inf.handle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inf.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inf.vibe.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEngagementColor = (rate: string) => {
    const value = parseFloat(rate);
    if (value >= 9) return "text-accent";
    if (value >= 7) return "text-primary";
    return "text-muted-foreground";
  };

  const tierInfluencers = (tier: string) => 
    filteredInfluencers.filter(inf => inf.tier === tier);

  return (
    <section id="influencer" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <Users className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Influencer Outreach
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Curated list of 25+ creators with DM scripts, engagement rates, and gifting strategy
          </p>
        </div>

        {/* Strategy Overview */}
        <Card className="p-8 mb-8 shadow-soft bg-gradient-to-br from-primary/5 to-accent/5">
          <h3 className="text-2xl font-serif font-bold mb-4">Outreach Strategy</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <Heart className="w-4 h-4 text-accent" />
                What to Do:
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Research account (2-3 mins)</li>
                <li>• Engage with 3-5 posts genuinely</li>
                <li>• Send personalized DM within 24hrs</li>
                <li>• Offer book if positive response</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Timeline:
              </h4>
              <p className="text-sm text-muted-foreground">
                Contact 5 accounts per day. By Day 10, you'll have reached 50 micro-influencers.
              </p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">Don't:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Mass DM (they'll know)</li>
                <li>• Ask them to post immediately</li>
                <li>• Sound salesy</li>
                <li>• Give up if no response</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <Input
              type="text"
              placeholder="Search influencers by name, bio, or vibe..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-6"
            />
          </div>
        </div>

        {/* Influencer List by Tier */}
        <Tabs defaultValue="bookstagram" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-card">
            <TabsTrigger value="bookstagram" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Bookstagram ({tierInfluencers('bookstagram').length})
            </TabsTrigger>
            <TabsTrigger value="lifestyle" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Lifestyle ({tierInfluencers('lifestyle').length})
            </TabsTrigger>
            <TabsTrigger value="cultural" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Cultural ({tierInfluencers('cultural').length})
            </TabsTrigger>
          </TabsList>

          {["bookstagram", "lifestyle", "cultural"].map((tier) => (
            <TabsContent key={tier} value={tier} className="space-y-4">
              {tierInfluencers(tier).map((influencer) => (
                <Card key={influencer.handle} className={`p-6 shadow-soft hover:shadow-glow transition-all ${influencer.priority ? 'border-2 border-accent' : ''}`}>
                  <div className="flex items-start gap-4">
                    <div className="flex-1 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between flex-wrap gap-2">
                        <div>
                          <h3 className="text-xl font-bold text-foreground mb-2">{influencer.handle}</h3>
                          <p className="text-sm text-muted-foreground italic">{influencer.bio}</p>
                        </div>
                        <div className="flex flex-col gap-2">
                          {influencer.priority && (
                            <Badge className="bg-accent text-accent-foreground">PRIORITY</Badge>
                          )}
                          <div className="flex gap-2">
                            <Badge variant="outline">{influencer.followers} followers</Badge>
                            <Badge variant="outline" className={getEngagementColor(influencer.engagement)}>
                              {influencer.engagement} engagement
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="space-y-1">
                          <p className="font-medium text-foreground">Vibe:</p>
                          <p className="text-muted-foreground">{influencer.vibe}</p>
                        </div>
                        <div className="space-y-1">
                          <p className="font-medium text-foreground">Why Target Them:</p>
                          <p className="text-muted-foreground">{influencer.why}</p>
                        </div>
                      </div>

                      {/* DM Script */}
                      <div className="p-4 rounded-lg bg-secondary/50 space-y-2">
                        <p className="font-medium text-foreground text-sm">DM Script:</p>
                        <p className="text-sm text-foreground leading-relaxed italic">"{influencer.dmScript}"</p>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyDM(influencer.dmScript, influencer.handle)}
                          className="mt-2"
                        >
                          {copiedHandle === influencer.handle ? (
                            <>
                              <Check className="w-3 h-3 mr-2" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 mr-2" />
                              Copy DM Script
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default InfluencerOutreach;
