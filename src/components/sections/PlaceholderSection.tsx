import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface PlaceholderSectionProps {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

const PlaceholderSection = ({ id, title, description, icon: Icon }: PlaceholderSectionProps) => {
  return (
    <section id={id} className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Card className="p-12 shadow-soft text-center">
          <Icon className="w-16 h-16 text-accent mx-auto mb-6" />
          <h2 className="text-4xl font-serif font-bold text-foreground mb-4">{title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">{description}</p>
          <p className="text-sm text-muted-foreground italic">
            This section is ready to be populated with your content
          </p>
        </Card>
      </div>
    </section>
  );
};

export default PlaceholderSection;
