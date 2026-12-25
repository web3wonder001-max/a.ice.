export type ProductVariation = {
  id: string;
  name: string;
  value: string;
  inStock: boolean;
  priceAdjustment?: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  description: string;
  category: string;
  images: string[];
  variations: ProductVariation[];
  inStock: boolean;
  featured?: boolean;
};

export type CartItem = {
  productId: string;
  variationId?: string;
  quantity: number;
  name: string;
  price: number;
  image: string;
};

export type Cart = {
  items: CartItem[];
};
