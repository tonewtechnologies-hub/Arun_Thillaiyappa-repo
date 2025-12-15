import { testimonials } from "@/lib/data";
import { TestimonialCard } from "@/components/ui/TestimonialCard";

export default function Testimonials() {
  return (
    <div className="container px-4 py-16 pb-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-primary mb-4">Client Testimonials</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          We take pride in our long-standing relationships with retailers, exporters, and families.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.id} testimonial={testimonial} />
        ))}
        {/* Repeating them to fill the page for demo purposes */}
        {testimonials.map((testimonial) => (
          <TestimonialCard key={`dup-${testimonial.id}`} testimonial={{...testimonial, id: parseInt(`99${testimonial.id}`)}} />
        ))}
      </div>
    </div>
  );
}
