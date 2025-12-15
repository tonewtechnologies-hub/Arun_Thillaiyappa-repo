import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-muted/30 py-20 mb-16">
        <div className="container px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-6">Our Legacy</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A century of weaving tradition, preserving the art of Jamakkalam making in Bhavani.
          </p>
        </div>
      </section>

      <section className="container px-4 max-w-5xl mx-auto space-y-20">
        {/* Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Since 1924</h2>
            <div className="prose prose-stone text-muted-foreground">
              <p>
                Founded by Sri Thillaiyappa Mudaliar in the historic weaving town of Bhavani, our journey began with a single handloom and a vision to create the most durable and beautiful carpets in the region.
              </p>
              <p>
                For over 100 years, "Thillaiyappa Jamakkalams" has been synonymous with quality. We have weathered changes in technology and fashion by sticking to what matters most: authentic craftsmanship and superior materials.
              </p>
              <p>
                Today, the fourth generation of the family continues this legacy, combining traditional techniques with contemporary designs to serve homes across the globe.
              </p>
            </div>
          </div>
          <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="/assets/generated_images/weaving_on_a_handloom.png" 
              alt="Historical Loom" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Handmade",
              desc: "Every inch of our fabric is hand-woven by skilled artisans, ensuring a unique touch in every piece."
            },
            {
              title: "Durable",
              desc: "Known for their longevity, our Jamakkalams are woven tightly to withstand generations of use."
            },
            {
              title: "Customizable",
              desc: "We believe in making what you need. From size to color, we tailor our weaves to your space."
            }
          ].map((value, i) => (
            <div key={i} className="bg-card p-8 rounded-xl border border-border/50 shadow-sm text-center">
              <h3 className="text-xl font-semibold mb-4 text-foreground">{value.title}</h3>
              <p className="text-muted-foreground">{value.desc}</p>
            </div>
          ))}
        </div>
        
         {/* Team/Artisans */}
         <div className="bg-primary/5 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-primary mb-6">Our Artisans</h2>
            <p className="text-muted-foreground max-w-3xl mx-auto mb-10">
              The soul of Thillaiyappa lies in the hands of our master weavers. Many of our artisans come from families who have been weaving with us for decades. Their expertise is our greatest asset.
            </p>
            <img 
              src="/assets/generated_images/hand_dyeing_yarn_bundles.png" 
              alt="Artisans at work" 
              className="w-full h-64 object-cover rounded-xl shadow-md opacity-90"
            />
         </div>
      </section>
    </div>
  );
}
