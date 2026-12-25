"use client";

import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-serif text-4xl mb-8">Contact</h1>
      {sent ? (
        <p className="text-muted">Thank you. Your message has been received. We will respond shortly.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <input required placeholder="Name" className="w-full border border-neutral-300 px-4 py-3 text-sm" />
          <input required type="email" placeholder="Email" className="w-full border border-neutral-300 px-4 py-3 text-sm" />
          <textarea required placeholder="Message" rows={5} className="w-full border border-neutral-300 px-4 py-3 text-sm" />
          <button type="submit" className="bg-charcoal text-ivory px-10 py-4 text-sm tracking-widest">
            Send Message
          </button>
        </form>
      )}
      <p className="text-sm text-muted mt-10">
        For order enquiries, please include your order reference.
      </p>
    </div>
  );
}
