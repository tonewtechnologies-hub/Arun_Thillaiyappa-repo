import silkImg from "@assets/generated_images/folded_silk_jamakkalam_carpet.png";
import woolenImg from "@assets/generated_images/rolled_woolen_jamakkalam_rug.png";
import cottonImg from "@assets/generated_images/cotton_jamakkalam_spread_out.png";
import dyeImg from "@assets/generated_images/hand_dyeing_yarn_bundles.png";
import loomImg from "@assets/generated_images/weaving_on_a_handloom.png";
import finishImg from "@assets/generated_images/traditional_handloom_weaving_setup_close_up.png"; // Using this for finish/details

export const products = [
  {
    id: "silk-1",
    name: "Royal Wedding Silk Jamakkalam",
    category: "Silk",
    description: "Handwoven with pure mulberry silk, featuring traditional temple borders and intricate geometric motifs. Perfect for auspicious occasions.",
    material: "100% Pure Silk",
    sizes: ["6x4 ft", "7x5 ft", "Custom"],
    image: silkImg,
    customization: "Available in custom colors and family crest integration."
  },
  {
    id: "silk-2",
    name: "Golden Weave Heritage Rug",
    category: "Silk",
    description: "A masterpiece of gold zari and silk blend, creating a shimmering effect that adds luxury to any living space.",
    material: "Silk & Zari Blend",
    sizes: ["5x3 ft", "6x4 ft"],
    image: silkImg,
    customization: "Zari pattern customization available."
  },
  {
    id: "silk-3",
    name: "Contemporary Silk Runner",
    category: "Silk",
    description: "Modern minimalist design meets traditional silk weaving. Ideal for hallways and modern corridors.",
    material: "Raw Silk",
    sizes: ["2x6 ft", "2.5x8 ft"],
    image: silkImg,
    customization: "Length customizable up to 12ft."
  },
  {
    id: "woolen-1",
    name: "Cozy Winter Woolen Jamakkalam",
    category: "Woolen",
    description: "Thick, durable, and warm. Hand-spun wool woven tightly to provide excellent insulation and comfort.",
    material: "100% Sheep Wool",
    sizes: ["6x4 ft", "8x10 ft"],
    image: woolenImg,
    customization: "Pattern density and thickness options."
  },
  {
    id: "woolen-2",
    name: "Tribal Pattern Wool Rug",
    category: "Woolen",
    description: "Featuring ancient tribal motifs passed down through generations. Earthy tones and robust construction.",
    material: "Blended Wool",
    sizes: ["5x7 ft", "Custom"],
    image: woolenImg,
    customization: "Color palette selection from natural dyes."
  },
  {
    id: "woolen-3",
    name: "Heavy Duty Corridor Mat",
    category: "Woolen",
    description: "Designed for high footfall areas, this woolen runner combines durability with classic aesthetics.",
    material: "Coarse Wool",
    sizes: ["3x10 ft", "3x15 ft"],
    image: woolenImg,
    customization: "Rubber backing option available."
  },
  {
    id: "cotton-1",
    name: "Classic Striped Cotton Jamakkalam",
    category: "Cotton",
    description: "The signature product of Thillaiyappa. Vibrant stripes, cool to the touch, and extremely durable.",
    material: "100% Combed Cotton",
    sizes: ["Single", "Double", "Queen", "King"],
    image: cottonImg,
    customization: "Stripe width and color combinations."
  },
  {
    id: "cotton-2",
    name: "Pastel Jacquard Cotton Rug",
    category: "Cotton",
    description: "Intricate floral jacquard patterns in soft pastel shades. Brings elegance to bedrooms and nurseries.",
    material: "Mercerized Cotton",
    sizes: ["4x6 ft", "5x7 ft"],
    image: cottonImg,
    customization: "Monogramming available."
  },
  {
    id: "cotton-3",
    name: "Eco-Friendly Recycled Cotton Mat",
    category: "Cotton",
    description: "Sustainable weaving using high-quality recycled cotton yarns. Eco-conscious choice without compromising style.",
    material: "Recycled Cotton",
    sizes: ["2x3 ft", "3x5 ft"],
    image: cottonImg,
    customization: "None."
  }
];

export const processSteps = [
  {
    id: 1,
    title: "Yarn Preparation",
    description: "Selecting the finest silk, wool, and cotton fibers.",
    icon: "Scroll",
    image: dyeImg
  },
  {
    id: 2,
    title: "Dyeing",
    description: "Hand-dyeing yarns in boiling vats for vibrant, lasting color.",
    icon: "Droplets",
    image: dyeImg
  },
  {
    id: 3,
    title: "Weaving",
    description: "Master artisans rhythmically operate the handloom to create the fabric.",
    icon: "Hammer", 
    image: loomImg
  },
  {
    id: 4,
    title: "Finishing",
    description: "Washing, trimming, and quality checking every inch.",
    icon: "CheckCircle",
    image: finishImg
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rajeswari Textiles",
    role: "Wholesale Distributor",
    quote: "We have been sourcing from Thillaiyappa for over 20 years. The consistency in quality and their commitment to tradition is unmatched.",
    rating: 5
  },
  {
    id: 2,
    name: "Mr. Sarah Jenkins",
    role: "Export Client (UK)",
    quote: "The silk jamakkalams are a hit in our London boutique. Customers love the story and the authenticity of the weave.",
    rating: 5
  },
  {
    id: 3,
    name: "Anand Kumar",
    role: "Retail Customer",
    quote: "Bought a custom size for my home temple. The craftsmanship is divine and it feels so premium.",
    rating: 4
  }
];
