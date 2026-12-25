import Link from "next/link";
import type { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="aspect-[3/4] bg-neutral-100 overflow-hidden mb-4">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>
      <h3 className="font-serif text-lg">{product.name}</h3>
      <p className="text-sm text-muted mt-1">{formattedPrice}</p>
      {!product.inStock && (
        <p className="text-xs text-red-600 mt-1">Out of stock</p>
      )}
    </Link>
  );
}
