import { Shield, Award, Star, Zap } from "lucide-react";

export function AwardsStrip() {
  const awards = [
    { icon: Award, title: "Top B2B Company 2024", desc: "Clutch Leaders Matrix" },
    { icon: Star, title: "5.0/5 Average Rating", desc: "Based on 150+ Reviews" },
    { icon: Zap, title: "Fastest Growing Tech", desc: "Fast 500 Selection" },
    { icon: Shield, title: "ISO 27001 Certified", desc: "Enterprise Security" }
  ];

  return (
    <section className="py-16 bg-muted/30 border-y">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {awards.map((award, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center">
              <award.icon className="w-8 h-8 text-primary mb-4 opacity-80" />
              <div className="font-bold text-foreground mb-1">{award.title}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{award.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
