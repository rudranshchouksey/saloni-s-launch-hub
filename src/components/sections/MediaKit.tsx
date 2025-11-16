import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, BookOpen, Heart, Users, Target } from "lucide-react";

const MediaKit = () => {
  return (
    <section id="media-kit" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Media Kit
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete brand information, demographics, and partnership opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* About Saloni */}
          <Card className="p-8 shadow-soft hover:shadow-glow transition-all">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-accent" />
              <h3 className="text-2xl font-serif font-bold">About Saloni</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Saloni Hassaan is an author, creator, and advocate for emotional healing and resilience. 
              Through her authentic storytelling and vulnerable sharing, she connects with thousands 
              seeking hope and understanding in their healing journeys.
            </p>
          </Card>

          {/* About the Book */}
          <Card className="p-8 shadow-soft hover:shadow-glow transition-all">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-accent" />
              <h3 className="text-2xl font-serif font-bold">About Before The Bruises</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              A powerful memoir exploring healing, resilience, and the journey to self-discovery. 
              This book offers raw, honest reflections on overcoming trauma and finding strength 
              in vulnerability.
            </p>
          </Card>

          {/* Brand Voice */}
          <Card className="p-8 shadow-soft hover:shadow-glow transition-all">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6 text-accent" />
              <h3 className="text-2xl font-serif font-bold">Brand Voice & Aesthetic</h3>
            </div>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Authentic, vulnerable, and emotionally resonant</li>
              <li>• Soft, minimalist aesthetic with teal and cream tones</li>
              <li>• Cinematic, film-inspired visual storytelling</li>
              <li>• Focus on healing, hope, and human connection</li>
            </ul>
          </Card>

          {/* Audience Demographics */}
          <Card className="p-8 shadow-soft hover:shadow-glow transition-all">
            <div className="flex items-center gap-3 mb-4">
              <Users className="w-6 h-6 text-accent" />
              <h3 className="text-2xl font-serif font-bold">Audience Demographics</h3>
            </div>
            <ul className="space-y-2 text-muted-foreground">
              <li>• <strong>Age:</strong> 18-35 years old</li>
              <li>• <strong>Interests:</strong> Mental health, self-care, personal growth</li>
              <li>• <strong>Platform:</strong> Instagram-focused with cross-platform presence</li>
              <li>• <strong>Engagement:</strong> High (10.22% engagement rate)</li>
            </ul>
          </Card>
        </div>

        {/* Content Pillars */}
        <Card className="p-8 mt-8 shadow-soft">
          <h3 className="text-2xl font-serif font-bold mb-6">Content Pillars</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg bg-secondary/50">
              <p className="font-semibold text-foreground mb-2">Healing Journey</p>
              <p className="text-sm text-muted-foreground">Personal stories of recovery and growth</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary/50">
              <p className="font-semibold text-foreground mb-2">Book Insights</p>
              <p className="text-sm text-muted-foreground">Behind-the-scenes and excerpts</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-secondary/50">
              <p className="font-semibold text-foreground mb-2">Community Connection</p>
              <p className="text-sm text-muted-foreground">Reader stories and engagement</p>
            </div>
          </div>
        </Card>

        {/* Partnership Rates */}
        <Card className="p-8 mt-8 shadow-soft bg-gradient-to-br from-primary/5 to-accent/5">
          <h3 className="text-2xl font-serif font-bold mb-6">Partnership Opportunities</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 rounded-lg bg-card">
              <span className="font-medium">Sponsored Post</span>
              <span className="text-primary font-bold">Available</span>
            </div>
            <div className="flex justify-between items-center p-4 rounded-lg bg-card">
              <span className="font-medium">Book Features & Reviews</span>
              <span className="text-primary font-bold">Available</span>
            </div>
            <div className="flex justify-between items-center p-4 rounded-lg bg-card">
              <span className="font-medium">Collaborative Content</span>
              <span className="text-primary font-bold">Available</span>
            </div>
          </div>
        </Card>

        {/* Download Button */}
        <div className="text-center mt-12">
          <Button className="px-8 py-6 text-lg bg-primary hover:bg-accent hover:shadow-glow transition-all">
            <Download className="w-5 h-5 mr-2" />
            Download Media Kit (PDF)
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MediaKit;
