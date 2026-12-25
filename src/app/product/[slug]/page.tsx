"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { demoProducts } from "@/lib/demo-products";
import { useCart } from "@/lib/use-cart";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = demoProducts.find((p) => p.slug === slug);
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedVariation, setSelectedVariation] = useState(
    product?.variations.find((v) => v.inStock)?.id || ""
  );
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p>Product not found.</p>
      </div>
    );
  }

  const variation = product.variations.find((v) => v.id === selectedVariation);
  const available = product.inStock && (!variation || variation.inStock);

  const handleAdd = () => {
    if (!available) return;
    addItem({
      productId: product.id,
      variationId: variation?.id,
      quantity,
      name: product.name + (variation ? ` — ${variation.value}` : ""),
      price: product.price + (variation?.priceAdjustment || 0),
      image: product.images[0],
    });
    router.push("/cart");
  };

  const formattedPrice = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      <div>
        <div className="aspect-[3/4] bg-neutral-100 mb-4">
          <img
            src={product.images[imageIndex]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>
        {product.images.length > 1 && (
          <div className="flex gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setImageIndex(i)}
                className={`w-16 h-20 border ${i === imageIndex ? "border-charcoal" : "border-transparent"}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="text-sm text-muted uppercase tracking-widest mb-2">{product.category}</p>
        <h1 className="font-serif text-4xl mb-4">{product.name}</h1>
        <p className="text-2xl mb-6">{formattedPrice}</p>
        <p className="text-muted leading-relaxed mb-8">{product.description}</p>

        {product.variations.length > 0 && (
          <div className="mb-6">
            <p className="text-sm mb-2">Select {product.variations[0].name}</p>
            <div className="flex flex-wrap gap-2">
              {product.variations.map((v) => (
                <button
                  key={v.id}
                  disabled={!v.inStock}
                  onClick={() => setSelectedVariation(v.id)}
                  className={`px-4 py-2 text-sm border ${
                    selectedVariation === v.id
                      ? "border-charcoal bg-charcoal text-ivory"
                      : "border-neutral-300"
                  } ${!v.inStock ? "opacity-40 cursor-not-allowed" : ""}`}
                >
                  {v.value}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-4 mb-8">
          <label className="text-sm">Quantity</label>
          <input
            type="number"
            min={1}
            max={10}
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            className="w-20 border border-neutral-300 px-3 py-2 text-sm"
          />
        </div>

        <button
          onClick={handleAdd}
          disabled={!available}
          className="w-full md:w-auto bg-charcoal text-ivory px-10 py-4 text-sm tracking-widest disabled:opacity-50"
        >
          {available ? "Add to Cart" : "Out of Stock"}
        </button>

        <p className="text-xs text-muted mt-6">
          Availability: {available ? "In stock" : "Currently unavailable"}
        </p>
      </div>
    </div>
  );
}
