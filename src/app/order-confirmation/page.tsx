"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function OrderConfirmationPage() {
  const params = useSearchParams();
  const order = params.get("order") || "DEMO";

  return (
    <div className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="font-serif text-4xl mb-6">Thank You</h1>
      <p className="text-lg mb-4">Your order has been received.</p>
      <p className="text-sm text-muted mb-8">Reference: {order}</p>
      <p className="text-sm text-muted mb-10 leading-relaxed">
        This is a demonstration confirmation. Real payment confirmation and order tracking will be available after Paystack integration.
      </p>
      <Link href="/shop" className="border border-charcoal px-8 py-3 text-sm">
        Continue Shopping
      </Link>
    </div>
  );
}
