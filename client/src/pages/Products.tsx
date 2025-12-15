import { useState } from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/button";

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("All");
  
  const categories = ["All", "Silk", "Woolen", "Cotton"];
  
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="container px-4 py-12 pb-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-primary mb-4">Our Collection</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore our wide range of traditional and modern weaves. From the luxury of Silk to the comfort of Cotton.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            onClick={() => setActiveCategory(category)}
            className="rounded-full min-w-[100px]"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
         <div className="text-center py-20 text-muted-foreground">
           No products found in this category.
         </div>
      )}
    </div>
  );
}
