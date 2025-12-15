import { products } from "@/lib/data";

export default function Gallery() {
  // Combine all images from products + some extra ones for the gallery
  const galleryImages = [
    ...products.map(p => ({ src: p.image, alt: p.name, category: p.category })),
    { src: "/assets/generated_images/traditional_handloom_weaving_setup_close_up.png", alt: "Weaving Process", category: "Process" },
    { src: "/assets/generated_images/hand_dyeing_yarn_bundles.png", alt: "Dyeing Process", category: "Process" },
    { src: "/assets/generated_images/weaving_on_a_handloom.png", alt: "Loom Detail", category: "Process" },
  ];

  return (
    <div className="container px-4 py-16 pb-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-primary mb-4">Our Gallery</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
           A visual journey through our creations and the craftsmanship behind them.
        </p>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {galleryImages.map((img, idx) => (
          <div key={idx} className="break-inside-avoid relative group rounded-xl overflow-hidden shadow-md">
            <img 
              src={img.src} 
              alt={img.alt} 
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="text-white font-medium bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm">
                {img.alt}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
