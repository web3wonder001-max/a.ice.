import type { Product } from "@/types";

// DEMO DATA ONLY — clearly separated from production Supabase data.
// These products will be replaced when the database is connected.
export const demoProducts: Product[] = [
  {
    id: "demo-1",
    name: "Silk Evening Wrap",
    slug: "silk-evening-wrap",
    price: 185000,
    currency: "NGN",
    description: "Hand-finished pure silk wrap with subtle metallic edging. Designed for evening elegance.",
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&q=80",
    ],
    variations: [
      { id: "v1", name: "Colour", value: "Ivory", inStock: true },
      { id: "v2", name: "Colour", value: "Deep Forest", inStock: true },
    ],
    inStock: true,
    featured: true,
  },
  {
    id: "demo-2",
    name: "Tailored Linen Blazer",
    slug: "tailored-linen-blazer",
    price: 245000,
    currency: "NGN",
    description: "Lightweight linen blazer with structured shoulders. Perfect for warm Nigerian evenings.",
    category: "Clothing",
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    ],
    variations: [
      { id: "v3", name: "Size", value: "S", inStock: true },
      { id: "v4", name: "Size", value: "M", inStock: true },
      { id: "v5", name: "Size", value: "L", inStock: false },
    ],
    inStock: true,
    featured: true,
  },
  {
    id: "demo-3",
    name: "Leather Crossbody Bag",
    slug: "leather-crossbody-bag",
    price: 320000,
    currency: "NGN",
    description: "Full-grain leather crossbody with refined hardware. Compact yet spacious.",
    category: "Bags",
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    ],
    variations: [
      { id: "v6", name: "Colour", value: "Champagne", inStock: true },
      { id: "v7", name: "Colour", value: "Black", inStock: true },
    ],
    inStock: true,
  },
  {
    id: "demo-4",
    name: "Cashmere Scarf",
    slug: "cashmere-scarf",
    price: 98000,
    currency: "NGN",
    description: "Ultra-soft cashmere in a refined neutral tone. Lightweight and luxurious.",
    category: "Accessories",
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80",
    ],
    variations: [],
    inStock: true,
  },
  {
    id: "demo-5",
    name: "Minimal Leather Loafers",
    slug: "minimal-leather-loafers",
    price: 275000,
    currency: "NGN",
    description: "Hand-stitched leather loafers with a clean silhouette. Everyday luxury.",
    category: "Footwear",
    images: [
      "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80",
    ],
    variations: [
      { id: "v8", name: "Size", value: "40", inStock: true },
      { id: "v9", name: "Size", value: "41", inStock: true },
      { id: "v10", name: "Size", value: "42", inStock: true },
    ],
    inStock: true,
  },
];

export const categories = ["All", "Clothing", "Bags", "Accessories", "Footwear"];
