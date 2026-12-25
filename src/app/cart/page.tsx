"use client";

import Link from "next/link";
import { useCart } from "@/lib/use-cart";

export default function CartPage() {
  const { items, updateQuantity, removeItem, total } = useCart();

  const formattedTotal = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(total);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <h1 className="font-serif text-3xl mb-4">Your Cart</h1>
        <p className="text-muted mb-8">Your cart is empty.</p>
        <Link href="/shop" className="border border-charcoal px-8 py-3 text-sm">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-serif text-3xl mb-8">Your Cart</h1>

      <div className="space-y-6">
        {items.map((item) => (
          <div key={`${item.productId}-${item.variationId || ""}`} className="flex gap-4 border-b border-neutral-200 pb-6">
            <img src={item.image} alt="" className="w-24 h-32 object-cover" />
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-muted mt-1">
                {new Intl.NumberFormat("en-NG", {
                  style: "currency",
                  currency: "NGN",
                  maximumFractionDigits: 0,
                }).format(item.price)}
              </p>
              <div className="flex items-center gap-3 mt-3">
                <button
                  onClick={() => updateQuantity(item.productId, item.variationId, item.quantity - 1)}
                  className="w-8 h-8 border"
                >
                  −
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.productId, item.variationId, item.quantity + 1)}
                  className="w-8 h-8 border"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(item.productId, item.variationId)}
                  className="text-xs text-muted ml-4 underline"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <p className="text-xl">Total: {formattedTotal}</p>
        <Link
          href="/checkout"
          className="bg-charcoal text-ivory px-10 py-4 text-sm tracking-widest text-center"
        >
          Proceed to Checkout
        </Link>
      </div>

      <p className="text-xs text-muted mt-8">
        Unpaid orders may be cancelled within 5 hours. No cancellation after payment. Delivery within Nigeria only.
      </p>
    </div>
  );
}
