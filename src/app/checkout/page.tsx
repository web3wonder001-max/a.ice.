"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/use-cart";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
  });
  const [agreed, setAgreed] = useState(false);

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p>Your cart is empty.</p>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    // Demo only — no real payment. In production this will initiate Paystack.
    const orderId = "DEMO-" + Date.now().toString(36).toUpperCase();
    clear();
    router.push(`/order-confirmation?order=${orderId}`);
  };

  const formattedTotal = new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(total);

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <h1 className="font-serif text-3xl mb-8">Checkout</h1>
      <p className="text-sm text-muted mb-8">Guest checkout — no account required.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <input
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border border-neutral-300 px-4 py-3 text-sm"
          />
          <input
            required
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="border border-neutral-300 px-4 py-3 text-sm"
          />
          <input
            required
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="border border-neutral-300 px-4 py-3 text-sm"
          />
          <input
            required
            placeholder="City"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className="border border-neutral-300 px-4 py-3 text-sm"
          />
        </div>
        <input
          required
          placeholder="Delivery address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full border border-neutral-300 px-4 py-3 text-sm"
        />
        <input
          required
          placeholder="State"
          value={form.state}
          onChange={(e) => setForm({ ...form, state: e.target.value })}
          className="w-full border border-neutral-300 px-4 py-3 text-sm"
        />

        <div className="border border-neutral-200 p-6 text-sm leading-relaxed">
          <p className="font-medium mb-2">Delivery & Cancellation Policy</p>
          <p>
            Delivery is available within Nigeria only. Unpaid orders may be cancelled within 5 hours of placement. Once payment is confirmed, orders cannot be cancelled.
          </p>
        </div>

        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1"
          />
          <span>I have read and agree to the delivery and cancellation policy.</span>
        </label>

        <div className="flex items-center justify-between pt-4">
          <p className="text-xl">Total: {formattedTotal}</p>
          <button
            type="submit"
            disabled={!agreed}
            className="bg-charcoal text-ivory px-10 py-4 text-sm tracking-widest disabled:opacity-50"
          >
            Place Order (Demo)
          </button>
        </div>
        <p className="text-xs text-muted">
          Payment processing with Paystack will be added in a later phase. This is a demonstration checkout.
        </p>
      </form>
    </div>
  );
}
