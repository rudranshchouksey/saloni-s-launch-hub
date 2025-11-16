import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Eye, Heart, Share2, Bookmark, Users, MessageCircle, BarChart3 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const AnalyticsDashboard = () => {
  const dailyMetrics = [
    { label: "Reel Views", icon: Eye, color: "text-teal-glow", where: "Instagram Insights" },
    { label: "Reel Likes", icon: Heart, color: "text-rose-400", where: "Instagram Insights" },
    { label: "Reel Shares", icon: Share2, color: "text-teal-glow", where: "Instagram Insights" },
    { label: "Reel Saves", icon: Bookmark, color: "text-amber-400", where: "Instagram Insights" },
    { label: "Comments", icon: MessageCircle, color: "text-blue-400", where: "Reel directly" },
    { label: "New Followers", icon: Users, color: "text-teal-glow", where: "Profile" },
  ];

  const weeklyData = [
    { week: "Week 1", followers: "+2,500", reach: "150K", sales: "450", engagement: "4.5%" },
    { week: "Week 2", followers: "+3,200", reach: "200K", sales: "650", engagement: "5.2%" },
    { week: "Week 3", followers: "+2,800", reach: "180K", sales: "580", engagement: "4.8%" },
    { week: "Week 4", followers: "+3,500", reach: "220K", sales: "720", engagement: "5.5%" },
  ];

  const projections = [
    { 
      month: "Month 1", 
      followers: "+7,000", 
      reach: "400K", 
      sales: "1,500", 
      engagement: "4-5%",
      type: "conservative"
    },
    { 
      month: "Month 2", 
      followers: "+12,000", 
      reach: "750K", 
      sales: "3,200", 
      engagement: "5-6%",
      type: "optimistic"
    },
    { 
      month: "Month 3", 
      followers: "+20,000", 
      reach: "1.2M", 
      sales: "5,500", 
      engagement: "6-8%",
      type: "viral"
    },
  ];

  return (
    <section id="analytics" className="min-h-screen py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 animate-fade-up">
          <Badge className="mb-4 bg-teal-glow/20 text-primary border-primary/20">
            <BarChart3 className="w-4 h-4 mr-2" />
            Data-Driven Insights
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Analytics Dashboard
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Track your metrics, engagement, and campaign performance. You can't manage what you don't measure.
          </p>
        </div>

        {/* Why Tracking Matters */}
        <Card className="mb-8 bg-card/50 backdrop-blur border-border/50 animate-slide-in">
          <CardHeader>
            <CardTitle className="font-serif text-2xl flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-teal-glow" />
              Why Tracking Matters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-foreground/80">✓ Know what content resonates</p>
                <p className="text-foreground/80">✓ Identify peak engagement times</p>
                <p className="text-foreground/80">✓ Validate working strategies</p>
              </div>
              <div className="space-y-2">
                <p className="text-foreground/80">✓ Discover growth opportunities</p>
                <p className="text-foreground/80">✓ Make data-driven adjustments</p>
                <p className="text-foreground/80">✓ Optimize campaign performance</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Daily Tracking Metrics */}
        <Card className="mb-8 bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Daily Tracking Sheet</CardTitle>
            <CardDescription>Track these metrics every day (takes 5 minutes)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dailyMetrics.map((metric, index) => (
                <div 
                  key={metric.label}
                  className="p-4 rounded-lg bg-muted/50 border border-border/50 hover:border-primary/30 transition-all animate-fade-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <metric.icon className={`w-5 h-5 ${metric.color} flex-shrink-0 mt-1`} />
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground mb-1">{metric.label}</h4>
                      <p className="text-xs text-muted-foreground">{metric.where}</p>
                    </div>
                  </div>
                  <Input 
                    type="number" 
                    placeholder="Enter value..."
                    className="bg-background/50"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Summary */}
        <Card className="mb-8 bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Weekly Summary</CardTitle>
            <CardDescription>Review these metrics every Sunday</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold">Week</th>
                    <th className="text-left py-3 px-4 font-semibold">Followers Gained</th>
                    <th className="text-left py-3 px-4 font-semibold">Total Reach</th>
                    <th className="text-left py-3 px-4 font-semibold">Book Sales</th>
                    <th className="text-left py-3 px-4 font-semibold">Engagement</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyData.map((week, index) => (
                    <tr 
                      key={week.week}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                    >
                      <td className="py-3 px-4">
                        <Badge variant="outline">{week.week}</Badge>
                      </td>
                      <td className="py-3 px-4 text-teal-glow font-semibold">{week.followers}</td>
                      <td className="py-3 px-4">{week.reach}</td>
                      <td className="py-3 px-4">{week.sales}</td>
                      <td className="py-3 px-4">{week.engagement}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Projections */}
        <Card className="bg-card/50 backdrop-blur border-border/50">
          <CardHeader>
            <CardTitle className="font-serif text-2xl">Monthly Projections</CardTitle>
            <CardDescription>Conservative to viral growth scenarios</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              {projections.map((proj, index) => (
                <div 
                  key={proj.month}
                  className="p-6 rounded-lg border-2 border-border/50 hover:border-primary/50 transition-all hover:shadow-glow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-serif text-xl font-bold">{proj.month}</h4>
                    <Badge 
                      variant={proj.type === "conservative" ? "outline" : proj.type === "optimistic" ? "secondary" : "default"}
                      className={proj.type === "viral" ? "bg-teal-glow/20 text-primary" : ""}
                    >
                      {proj.type}
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-muted-foreground">New Followers</p>
                      <p className="text-2xl font-bold text-teal-glow">{proj.followers}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Total Reach</p>
                      <p className="text-lg font-semibold">{proj.reach}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Book Sales</p>
                      <p className="text-lg font-semibold">{proj.sales}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Engagement Rate</p>
                      <p className="text-lg font-semibold">{proj.engagement}</p>
                    </div>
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

export default AnalyticsDashboard;
