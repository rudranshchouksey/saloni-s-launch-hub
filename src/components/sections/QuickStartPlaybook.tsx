import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckSquare, Copy, Clock, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const QuickStartPlaybook = () => {
  const { toast } = useToast();

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: `${label} copied to clipboard`,
    });
  };

  const reelScripts = [
    {
      day: "Day 1",
      title: "Why I Wrote This",
      hook: "I spent 5 years asking why he didn't love me",
      voiceover: "Instead of asking why *he* didn't love me, I should've been asking why I didn't love myself. That realization became a book.",
      caption: `Why I wrote this book 💙

I spent years begging for someone to choose me. This is the story of learning to choose myself. If you've ever felt small in someone else's hands, this is for you.

Available now | Link in bio

Who needs to read this?`,
    },
    {
      day: "Day 2",
      title: "The Anchor Quote",
      hook: "The moment you start begging for love...",
      voiceover: "...you start losing yourself. And I lost myself for 5 years.",
      caption: `This line changed my life. 💙

When I wrote this, I was sitting alone at a café realizing I'd become invisible trying to be visible to one person.

Do you know what that feels like?

DM me your answer. I want to know your story.

#BeforeTheBruises #Healing #SoftHearts`,
    },
    {
      day: "Day 3",
      title: "A Letter to Past Me",
      hook: "If I could tell my past self one thing...",
      voiceover: "I would say: 'He's not your ending. He's just a chapter. And chapters don't define books.'",
      caption: `Letter to my past self 💙

Dear me at 22,

You're not too much. You're not too sensitive. You're not 'too' anything. You're just looking for love in the wrong places.

One day you'll write about this. And people will find themselves in your pain. And then they'll find themselves again.

That day is today.

Lots of love,
You at 27

#BeforeTheBruises #LettersToMyself #Healing`,
    },
    {
      day: "Day 4",
      title: "Café Content",
      hook: "Reading my own memoir back to myself",
      voiceover: "It's weird reading your own pain on pages. But it's healing. And maybe that's why I wrote it. Not just for you, but for me too.",
      caption: `Healing in public 💙

There's something vulnerable about putting your pain into a book. But there's also something powerful.

If you've been through something that broke you, maybe your story can be what heals someone else.

#BeforeTheBruises #WritingHeals`,
    },
    {
      day: "Day 5",
      title: "Behind The Writing",
      hook: "How I wrote a book about trauma while still healing",
      voiceover: "Writing this book was therapy. Every chapter was a conversation with my younger self. Every line was permission to let go.",
      caption: `The process of healing 💙

This book took 2 years to write. Not because I couldn't write fast, but because I needed time to heal first.

You can't tell your story while you're still in it. You have to step out, breathe, and then look back.

That's what Before The Bruises is—looking back with love.

#WritingProcess #HealingJourney`,
    },
  ];

  const dailyRoutine = [
    { time: "Morning", duration: "30 mins", tasks: [
      "Check Instagram DMs + respond personally (5 mins)",
      "Write 1 engaging comment on 5 posts in your niche (10 mins)",
      "Check Soft Hearts Club messages (5 mins)",
      "Plan your evening Reel theme (5 mins)",
      "Check metrics from previous day (2-3 mins)",
    ]},
    { time: "Evening", duration: "30 mins", tasks: [
      "Record/edit your Reel (20 mins)",
      "Upload Reel + write caption (5 mins)",
      "Post 8-10 Stories throughout the evening (5 mins)",
    ]},
  ];

  return (
    <section id="quick-start" className="min-h-screen py-20 px-4 bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 animate-fade-up">
          <Badge className="mb-4 bg-teal-glow/20 text-primary border-primary/20">
            <Sparkles className="w-4 h-4 mr-2" />
            Ready To Launch
          </Badge>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Quick-Start Playbook
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            What to do RIGHT NOW. Simple, actionable steps for Week 1 success.
          </p>
        </div>

        {/* Daily Routine */}
        <Card className="mb-8 bg-card/50 backdrop-blur border-border/50 animate-slide-in">
          <CardHeader>
            <CardTitle className="font-serif text-2xl flex items-center gap-2">
              <Clock className="w-6 h-6 text-teal-glow" />
              Your Daily Routine (Takes 1 Hour)
            </CardTitle>
            <CardDescription>Simple, consistent actions that drive results</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {dailyRoutine.map((routine, index) => (
                <div 
                  key={routine.time}
                  className="p-6 rounded-lg bg-muted/30 border border-border/50"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold">{routine.time}</h3>
                    <Badge variant="outline">{routine.duration}</Badge>
                  </div>
                  <div className="space-y-3">
                    {routine.tasks.map((task, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckSquare className="w-4 h-4 text-teal-glow flex-shrink-0 mt-1" />
                        <p className="text-sm text-foreground/80">{task}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reel Scripts */}
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-serif font-bold mb-2">Your 5 Reels for Week 1</h3>
            <p className="text-muted-foreground">Copy these scripts and customize with your voice</p>
          </div>

          {reelScripts.map((reel, index) => (
            <Card 
              key={reel.day}
              className="bg-card/50 backdrop-blur border-border/50 hover:border-primary/30 transition-all animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <Badge className="mb-2">{reel.day}</Badge>
                    <CardTitle className="font-serif text-2xl">{reel.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Hook */}
                <div className="p-4 rounded-lg bg-teal-glow/10 border border-primary/20">
                  <p className="text-xs uppercase tracking-wide text-primary font-semibold mb-2">
                    Hook (First 3 seconds)
                  </p>
                  <p className="text-foreground italic">"{reel.hook}"</p>
                </div>

                {/* Voiceover */}
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold mb-2">
                    Voiceover
                  </p>
                  <p className="text-foreground/90">{reel.voiceover}</p>
                </div>

                {/* Caption */}
                <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">
                      Caption
                    </p>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => copyToClipboard(reel.caption, `${reel.day} caption`)}
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                  <p className="text-foreground/90 whitespace-pre-line text-sm">{reel.caption}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Tip */}
        <Card className="mt-8 bg-gradient-to-br from-teal-glow/10 to-cream-highlight/20 border-primary/30">
          <CardContent className="p-6">
            <p className="text-center text-lg">
              <span className="font-semibold text-primary">Pro Tip:</span> Post these reels between 6-9 PM IST. 
              Your audience is most active during evening hours. Consistency at the same time trains the algorithm to boost your content.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default QuickStartPlaybook;
