import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Star } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { products, testimonials, processSteps } from "@/lib/data";

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const featuredTestimonials = testimonials.slice(0, 2);

  return (
    <div className="flex flex-col gap-16 md:gap-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/30 z-10" />
          <img 
            src="/assets/generated_images/traditional_handloom_weaving_setup_close_up.png" 
            alt="Handloom Weaving" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="container relative z-20 px-4 text-center text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-6"
          >
            <span className="inline-block px-4 py-1.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-sm font-medium tracking-wider uppercase">
              Est. 1924
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
              Weaving Heritage Into <br /> Every Thread
            </h1>
            <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
              Discover the finest handcrafted Silk, Woolen, and Cotton Jamakkalams from the master weavers of Thillaiyappa.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full h-12 px-8 text-base" asChild>
                <Link href="/products">View Collection</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 rounded-full h-12 px-8 text-base" asChild>
                <Link href="/about">Our Story</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-primary">Signature Collections</h2>
            <p className="text-muted-foreground">Handpicked favorites from our master weavers.</p>
          </div>
          <Button variant="ghost" className="text-primary hover:bg-primary/5" asChild>
            <Link href="/products">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Process Preview */}
      <section className="bg-muted/30 py-20">
        <div className="container px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-primary mb-4">The Art of Jamakkalam</h2>
            <p className="text-muted-foreground">
              From dyeing the yarn to the final knot, our manufacturing process is a labor of love passed down through generations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div 
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center space-y-4"
              >
                <div className="w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center text-primary text-2xl font-bold border-4 border-primary/10">
                  {index + 1}
                </div>
                <h3 className="font-semibold text-xl">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" className="rounded-full" asChild>
              <Link href="/process">Learn More About Our Craft</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary mb-4">Trusted by Generations</h2>
          <p className="text-muted-foreground">What our clients say about Thillaiyappa quality.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {testimonials.map((testimonial) => (
             <TestimonialCard key={testimonial.id} testimonial={testimonial} />
           ))}
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="container px-4 mb-10">
        <div className="bg-primary rounded-3xl p-10 md:p-16 text-center text-primary-foreground relative overflow-hidden">
           <div className="absolute inset-0 opacity-10 bg-[url('/assets/pattern.png')]"></div>
           <div className="relative z-10 max-w-2xl mx-auto space-y-6">
             <h2 className="text-3xl md:text-4xl font-bold">Ready to Order?</h2>
             <p className="text-primary-foreground/80 text-lg">
               We accept bulk orders, custom designs, and export requirements. Contact us today for a quote.
             </p>
             <Button size="lg" className="bg-background text-foreground hover:bg-background/90 rounded-full h-12 px-8" asChild>
               <Link href="/contact">Contact Us</Link>
             </Button>
           </div>
        </div>
      </section>
    </div>
  );
}
