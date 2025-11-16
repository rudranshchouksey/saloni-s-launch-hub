import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Video, Camera, Clock, MapPin, MessageSquare, Download } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const ReelGuide = () => {
  const reels = [
    {
      number: 1,
      title: "Why I Wrote This",
      duration: "60 seconds",
      location: "Your Home (Bedroom or Bathroom Mirror)",
      hook: "I spent 5 years asking why he didn't love me",
      shots: [
        {
          time: "0-3 sec",
          name: "THE HOOK",
          description: "Face-level close-up with natural window light",
          wear: "Black lace dress (mirror selfie angle)",
          motion: "Slight head tilt, contemplative expression",
          text: "I spent 5 years asking why he didn't love me",
          howTo: "Set phone on tripod, frame chest up, record 10-15 seconds, try 3-4 takes for right emotional tone"
        },
        {
          time: "3-20 sec",
          name: "THE MIDDLE",
          description: "Different angle showing book + aesthetic shots",
          motion: "Voice over while showing content",
          voiceover: "Instead of asking why he didn't love me, I should've been asking why I didn't love myself. That realization became a book.",
          howTo: "Film 3-4 short clips: you holding book, book on table, you reading. Different angles (wide shot, close-up of hands, overhead). Each clip 3-5 seconds."
        },
        {
          time: "20-30 sec",
          name: "PROOF OF CONCEPT",
          description: "Book cover close-up then you speaking to camera",
          text: "Before The Bruises is out now",
          howTo: "Close-up of book cover (zoom in), 5-second recording of face smiling/vulnerable, optional holding book"
        },
        {
          time: "30-60 sec",
          name: "CALL TO ACTION",
          description: "Repeat book cover or aesthetic shot",
          text: "Available now | Link in bio",
          howTo: "3-second book cover shot, back to you (2-3 seconds), loop if needed to fill time"
        }
      ]
    },
    {
      number: 2,
      title: "The Anchor Quote",
      duration: "45 seconds",
      location: "Aesthetic Café in Indore (with good lighting)",
      hook: "The moment you start begging for love...",
      shots: [
        {
          time: "0-3 sec",
          name: "HOOK",
          description: "You in profile, soft lighting on face",
          text: "The moment you start begging for love...",
          emotion: "Thoughtful, vulnerable"
        },
        {
          time: "3-15 sec",
          name: "MONTAGE",
          description: "3-4 quick clips cycling: café cup, lights, book pages, sunset",
          voiceover: "...you start losing yourself.",
          howTo: "2-3 seconds each clip"
        },
        {
          time: "15-25 sec",
          name: "ANCHOR",
          description: "You close-up, emotional",
          text: "And I lost myself for 5 years.",
          note: "Just sit with this moment"
        },
        {
          time: "25-45 sec",
          name: "CALL TO ACTION",
          description: "Book cover full screen",
          text: "Before The Bruises - Link in bio"
        }
      ],
      cafeNotes: "Go in late afternoon (4-5 PM for golden light). Ask permission to film. Get permission from customers in background. Shoot multiple takes (5-10). 10-15 minutes total."
    },
    {
      number: 3,
      title: "Behind The Scenes",
      duration: "50 seconds",
      location: "Your Writing Space",
      hook: "This is the page I cried writing",
      shots: [
        {
          time: "0-4 sec",
          name: "HOOK",
          description: "Close-up of your hand on book page",
          text: "This is the page I cried writing",
          emotion: "Raw, honest"
        },
        {
          time: "4-20 sec",
          name: "STORY",
          description: "Show writing desk, journal, laptop",
          voiceover: "Writing about your trauma means reliving it. Every. Single. Word.",
          howTo: "Show your actual writing space, make it feel intimate"
        },
        {
          time: "20-35 sec",
          name: "VULNERABILITY",
          description: "You speaking directly to camera",
          message: "But if my pain can help someone else heal... it was worth every tear.",
          howTo: "Be authentic, let emotion show, don't try to be perfect"
        },
        {
          time: "35-50 sec",
          name: "CTA",
          description: "Book reveal",
          text: "Before The Bruises - Available now"
        }
      ]
    },
    {
      number: 4,
      title: "Reader Testimonial",
      duration: "40 seconds",
      location: "Natural Light Setting",
      hook: "Someone DM'd me this and I can't stop crying",
      shots: [
        {
          time: "0-3 sec",
          name: "HOOK",
          description: "Your emotional reaction face",
          text: "Someone DM'd me this and I can't stop crying",
          emotion: "Genuine emotion"
        },
        {
          time: "3-25 sec",
          name: "TESTIMONIAL",
          description: "Screen recording of DM or text overlay",
          content: "Read actual reader message about how book helped them",
          howTo: "Use screenshot with reading animation or text overlay with voiceover"
        },
        {
          time: "25-40 sec",
          name: "GRATITUDE",
          description: "You speaking sincerely",
          message: "This is why I wrote this book. Thank you for trusting me with your story.",
          text: "Link in bio"
        }
      ]
    },
    {
      number: 5,
      title: "Healing Journey",
      duration: "55 seconds",
      location: "Multiple Settings (montage style)",
      hook: "Healing doesn't look like what I thought it would",
      shots: [
        {
          time: "0-5 sec",
          name: "HOOK",
          description: "Aesthetic shot with you contemplative",
          text: "Healing doesn't look like what I thought it would",
          mood: "Introspective"
        },
        {
          time: "5-35 sec",
          name: "MONTAGE",
          description: "Series of aesthetic clips: café, street, home, mirror",
          voiceover: "It's messy. It's non-linear. Some days you're fine. Some days you're not. And that's okay.",
          howTo: "Collect clips over a week, each 3-5 seconds, show real life"
        },
        {
          time: "35-45 sec",
          name: "MESSAGE",
          description: "Direct camera address",
          message: "Your healing is valid. Even the messy parts.",
          emotion: "Empowering"
        },
        {
          time: "45-55 sec",
          name: "CTA",
          description: "Book + you",
          text: "Before The Bruises tells the whole story"
        }
      ]
    },
    {
      number: 6,
      title: "Launch Day Energy",
      duration: "30 seconds",
      location: "High-energy setting",
      hook: "IT'S HERE!!!",
      shots: [
        {
          time: "0-2 sec",
          name: "EXCITEMENT",
          description: "Your genuine excitement",
          text: "IT'S HERE!!!",
          energy: "High, celebratory"
        },
        {
          time: "2-15 sec",
          name: "MONTAGE",
          description: "Quick cuts: book unboxing, holding it, flipping pages",
          music: "Upbeat, emotional",
          howTo: "Fast-paced editing, show real excitement"
        },
        {
          time: "15-25 sec",
          name: "GRATITUDE",
          description: "You speaking emotionally",
          message: "Thank you for being part of this journey. This book is for all of us."
        },
        {
          time: "25-30 sec",
          name: "CTA",
          description: "Book cover + link",
          text: "Link in bio - Get your copy NOW"
        }
      ]
    }
  ];

  return (
    <section id="reel-guide" className="py-20 px-4 bg-gradient-to-b from-secondary/10 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <Video className="w-12 h-12 text-accent mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Reel Shooting Guide
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional reel blueprints shot at home with your smartphone
          </p>
        </div>

        {/* Equipment Needed */}
        <Card className="p-8 mb-8 shadow-soft bg-gradient-to-br from-primary/5 to-accent/5">
          <h3 className="text-2xl font-serif font-bold mb-4">What You Need</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Equipment:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-primary" />
                  Your smartphone (that's it!)
                </li>
                <li className="flex items-center gap-2">
                  <Camera className="w-4 h-4 text-primary" />
                  Natural light source (window or outdoor)
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Aesthetic locations (home, Indore cafés, streets)
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Software (Free):</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• CapCut (editing)</li>
                <li>• Instagram Reels (built-in)</li>
                <li>• Descript (voiceovers optional)</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Reels */}
        <Accordion type="single" collapsible className="space-y-4">
          {reels.map((reel) => (
            <AccordionItem key={reel.number} value={`reel-${reel.number}`} className="border-0">
              <Card className="shadow-soft hover:shadow-glow transition-all">
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center gap-4 text-left w-full">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                      #{reel.number}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-serif font-bold text-foreground mb-1">{reel.title}</h3>
                      <div className="flex flex-wrap gap-2 text-sm">
                        <Badge variant="outline" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          {reel.duration}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          <MapPin className="w-3 h-3 mr-1" />
                          {reel.location}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-6 mt-4">
                    {/* Hook */}
                    <div className="p-4 rounded-lg bg-accent/10 border-l-4 border-accent">
                      <p className="font-semibold text-foreground mb-1">Hook:</p>
                      <p className="text-lg italic text-foreground">"{reel.hook}"</p>
                    </div>

                    {/* Shot List */}
                    <div className="space-y-4">
                      <h4 className="font-serif font-bold text-lg text-foreground">Shot List:</h4>
                      {reel.shots.map((shot, idx) => (
                        <Card key={idx} className="p-4 bg-secondary/30">
                          <div className="space-y-2">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <Badge className="mb-2">{shot.time}</Badge>
                                <h5 className="font-bold text-foreground">{shot.name}</h5>
                              </div>
                              {shot.text && (
                                <Badge variant="outline" className="text-xs">
                                  <MessageSquare className="w-3 h-3 mr-1" />
                                  On-screen text
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{shot.description}</p>
                            {shot.text && (
                              <p className="text-sm italic text-foreground p-2 rounded bg-card">"{shot.text}"</p>
                            )}
                            {shot.voiceover && (
                              <div className="text-sm space-y-1">
                                <p className="font-medium text-foreground">Voiceover:</p>
                                <p className="italic text-muted-foreground">"{shot.voiceover}"</p>
                              </div>
                            )}
                            {shot.howTo && (
                              <div className="text-sm space-y-1">
                                <p className="font-medium text-foreground">How to shoot:</p>
                                <p className="text-muted-foreground">{shot.howTo}</p>
                              </div>
                            )}
                            {shot.emotion && (
                              <p className="text-xs text-accent">Emotion: {shot.emotion}</p>
                            )}
                          </div>
                        </Card>
                      ))}
                    </div>

                    {/* Special Notes */}
                    {reel.cafeNotes && (
                      <div className="p-4 rounded-lg bg-primary/10">
                        <p className="font-semibold text-foreground mb-2">☕ Café Shooting Tips:</p>
                        <p className="text-sm text-muted-foreground">{reel.cafeNotes}</p>
                      </div>
                    )}
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Editing Tips */}
        <Card className="p-8 mt-8 shadow-soft">
          <h3 className="text-2xl font-serif font-bold mb-4">Editing in CapCut (10 Minutes)</h3>
          <ol className="space-y-3 text-muted-foreground">
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</span>
              <span><strong>Open CapCut</strong> → New Project</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</span>
              <span><strong>Import all clips</strong> → Drag them in order</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</span>
              <span><strong>Add text overlays</strong> → Tap "Text" → Write your hooks</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</span>
              <span><strong>Add voiceover</strong> → Tap "Audio" → "Record Voiceover"</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">5</span>
              <span><strong>Add music</strong> → Tap "Music" → Pick emotional background audio</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">6</span>
              <span><strong>Add transitions</strong> → Between clips (gentle fades, not wild effects)</span>
            </li>
            <li className="flex gap-3">
              <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">7</span>
              <span><strong>Export</strong> → High quality (1080p)</span>
            </li>
          </ol>
          <p className="mt-4 text-sm text-accent italic">Pro Tip: Don't over-edit. Simple is better. Let the content speak.</p>
        </Card>

        <div className="text-center mt-12">
          <Button className="px-8 py-6 text-lg bg-primary hover:bg-accent hover:shadow-glow transition-all">
            <Download className="w-5 h-5 mr-2" />
            Download Complete Shot List (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ReelGuide;
