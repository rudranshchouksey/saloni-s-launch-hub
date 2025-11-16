import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Target, TrendingUp, Copy, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";

const ContentCalendar = () => {
  const [copiedDay, setCopiedDay] = useState<string | null>(null);

  const copyContent = (content: string, dayId: string) => {
    navigator.clipboard.writeText(content);
    setCopiedDay(dayId);
    setTimeout(() => setCopiedDay(null), 2000);
  };

  const weeks = [
    {
      number: 2,
      theme: "Reader Stories & Vulnerability Deepening",
      days: [
        { day: 8, date: "Mon", reel: "What Readers Are Saying", story: "Poll - What made you buy this book?", reach: "20,000-35,000", caption: "Social proof + community building" },
        { day: 9, date: "Tue", reel: "Writing This Was Hard", story: "Behind-the-scenes of one chapter", reach: "18,000-30,000", caption: "Emotional authenticity" },
        { day: 10, date: "Wed", reel: "A Letter I Got", story: "Q&A session", reach: "15,000-25,000", caption: "Community connection" },
        { day: 11, date: "Thu", reel: "Soft Aesthetic Moment", story: "Reader photo repost #1", reach: "12,000-20,000", caption: "Lifestyle + book integration" },
        { day: 12, date: "Fri", reel: "One Year Ago I...", story: "Soft Hearts Club exclusive", reach: "20,000-32,000", caption: "Gratitude + exclusivity" },
        { day: 13, date: "Sat", reel: "This Quote Changed My Life", story: "Reader photos repost #2-3", reach: "25,000-40,000", caption: "Inspirational positioning" },
        { day: 14, date: "Sun", reel: "Week 1 Recap + Thank You", story: "Week summary + metrics", reach: "18,000-28,000", caption: "Gratitude + momentum" },
      ],
      goals: ["200+ DM conversations", "400-700 book sales", "+2,000-3,500 followers", "5-10 brand inquiries", "50+ reader photos"],
    },
    {
      number: 3,
      theme: "Soft Hearts Club Launch & Reader Community",
      days: [
        { day: 15, date: "Mon", reel: "Join Soft Hearts Club", story: "Exclusive club content preview", reach: "22,000-35,000", caption: "Exclusivity + belonging" },
        { day: 16, date: "Tue", reel: "Reader Story Feature #1", story: "Reader photo #4-5", reach: "18,000-30,000", caption: "Reader empowerment" },
        { day: 17, date: "Wed", reel: "The Hardest Question I Got", story: "Poll - What should I write next?", reach: "16,000-28,000", caption: "Audience involvement" },
        { day: 18, date: "Thu", reel: "Café Content #2", story: "Reader photo #6-7", reach: "14,000-25,000", caption: "Location tagging" },
        { day: 19, date: "Fri", reel: "Healing Isn't...", story: "Soft Hearts exclusive voiceover", reach: "21,000-34,000", caption: "Education + expertise" },
        { day: 20, date: "Sat", reel: "Reader Story Feature #2", story: "Behind-the-scenes personal", reach: "19,000-33,000", caption: "Raw authenticity" },
        { day: 21, date: "Sun", reel: "Week 2 Recap", story: "Soft Hearts milestones", reach: "20,000-30,000", caption: "Community celebration" },
      ],
      goals: ["300+ DM conversations", "500-800 book sales", "+2,500-4,000 followers", "Launch Soft Hearts Club", "100+ member signups"],
    },
    {
      number: 4,
      theme: "Brand Momentum & Sales Push",
      days: [
        { day: 22, date: "Mon", reel: "Why People Love This Book", story: "Reader testimonials carousel", reach: "25,000-42,000", caption: "Social proof amplification" },
        { day: 23, date: "Tue", reel: "What I Learned Writing This", story: "Personal reflection story", reach: "18,000-32,000", caption: "Thought leadership" },
        { day: 24, date: "Wed", reel: "Before vs After Healing", story: "Transformation poll", reach: "20,000-35,000", caption: "Hope + inspiration" },
        { day: 25, date: "Thu", reel: "Soft Aesthetic #3", story: "Reader photo #8-10", reach: "15,000-28,000", caption: "Visual brand consistency" },
        { day: 26, date: "Fri", reel: "Reader Q&A Compilation", story: "Soft Hearts sneak peek", reach: "22,000-38,000", caption: "Engagement depth" },
        { day: 27, date: "Sat", reel: "Book Sale Announcement", story: "Limited time offer stories", reach: "30,000-50,000", caption: "Urgency + CTA" },
        { day: 28, date: "Sun", reel: "Month Reflection", story: "Gratitude message", reach: "20,000-35,000", caption: "Journey acknowledgment" },
      ],
      goals: ["400+ DM conversations", "600-1000 book sales", "+3,000-5,000 followers", "10+ brand partnerships", "200+ club members"],
    },
  ];

  return (
    <section id="calendar" className="py-20 px-4 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <CalendarIcon className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Content Calendar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Week-by-week posting schedule with daily reel ideas, expected reach, and strategic goals
          </p>
        </div>

        <Tabs defaultValue="week2" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8 bg-card">
            <TabsTrigger value="week2" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Week 2</TabsTrigger>
            <TabsTrigger value="week3" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Week 3</TabsTrigger>
            <TabsTrigger value="week4" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Week 4</TabsTrigger>
          </TabsList>

          {weeks.map((week) => (
            <TabsContent key={week.number} value={`week${week.number}`} className="space-y-6">
              {/* Week Header */}
              <Card className="p-6 shadow-soft bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <Badge className="mb-2 bg-primary text-primary-foreground">Week {week.number}</Badge>
                    <h3 className="text-2xl font-serif font-bold text-foreground">{week.theme}</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarIcon className="w-4 h-4" />
                    <span>Days {week.days[0].day}-{week.days[week.days.length - 1].day}</span>
                  </div>
                </div>
              </Card>

              {/* Daily Content Grid */}
              <div className="grid gap-4">
                {week.days.map((day) => (
                  <Card key={day.day} className="p-6 shadow-soft hover:shadow-glow transition-all group">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex flex-col items-center justify-center font-bold group-hover:scale-110 transition-transform">
                          <span className="text-xs">{day.date}</span>
                          <span className="text-lg">D{day.day}</span>
                        </div>
                      </div>
                      
                      <div className="flex-1 space-y-3">
                        <div>
                          <h4 className="text-xl font-serif font-bold text-foreground mb-1">{day.reel}</h4>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">🎬 Reel</Badge>
                            <Badge variant="outline" className="text-xs">📊 {day.reach}</Badge>
                            <Badge variant="outline" className="text-xs">⏰ 6 PM IST</Badge>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 text-sm">
                          <div className="space-y-1">
                            <p className="text-muted-foreground font-medium">Story Content:</p>
                            <p className="text-foreground">{day.story}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-muted-foreground font-medium">Caption Focus:</p>
                            <p className="text-foreground">{day.caption}</p>
                          </div>
                        </div>

                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyContent(`Day ${day.day}: ${day.reel}\nStory: ${day.story}\nCaption Focus: ${day.caption}`, `day-${day.day}`)}
                          className="mt-2"
                        >
                          {copiedDay === `day-${day.day}` ? (
                            <>
                              <Check className="w-3 h-3 mr-2" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 mr-2" />
                              Copy Plan
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Week Goals */}
              <Card className="p-6 shadow-soft bg-gradient-to-br from-accent/5 to-primary/5">
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-accent" />
                  <h3 className="text-xl font-serif font-bold">Week {week.number} Goals</h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {week.goals.map((goal, index) => (
                    <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-card hover:bg-secondary/50 transition-colors">
                      <TrendingUp className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">{goal}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ContentCalendar;
