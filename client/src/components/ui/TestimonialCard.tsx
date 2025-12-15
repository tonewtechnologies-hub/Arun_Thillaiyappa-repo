import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="bg-white/60 border-none shadow-sm hover:shadow-md transition-all p-6 h-full flex flex-col">
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`h-4 w-4 ${i < testimonial.rating ? "fill-primary text-primary" : "text-muted"}`} 
          />
        ))}
      </div>
      <blockquote className="text-muted-foreground italic mb-6 flex-grow">
        "{testimonial.quote}"
      </blockquote>
      <div className="mt-auto">
        <div className="font-semibold text-foreground">{testimonial.name}</div>
        <div className="text-xs text-muted-foreground uppercase tracking-wider">{testimonial.role}</div>
      </div>
    </Card>
  );
}
