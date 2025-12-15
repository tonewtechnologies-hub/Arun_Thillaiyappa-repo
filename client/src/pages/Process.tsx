import { processSteps } from "@/lib/data";
import { motion } from "framer-motion";

export default function Process() {
  return (
    <div className="pb-24">
       <section className="bg-muted/30 py-20 mb-16">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Manufacturing Process</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how raw fibers are transformed into masterpieces through time-honored techniques.
          </p>
        </div>
      </section>

      <div className="container px-4 max-w-4xl mx-auto">
        <div className="space-y-24">
          {processSteps.map((step, index) => (
            <div 
              key={step.id} 
              className={`flex flex-col md:flex-row gap-10 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground font-bold text-xl shadow-lg mb-2">
                  {step.id}
                </div>
                <h2 className="text-3xl font-bold text-foreground">{step.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {step.description} 
                  {/* Adding a bit more text for visual balance since data is short */}
                  <span className="block mt-2 text-sm opacity-80">
                     Our artisans pay close attention to detail at this stage to ensure the highest quality standards are met.
                  </span>
                </p>
              </div>
              
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex-1 w-full"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
