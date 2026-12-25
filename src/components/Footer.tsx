import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 mt-20 py-12 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10 text-sm">
        <div>
          <p className="font-serif text-xl mb-3">A.ice Luxury</p>
          <p className="text-muted">Premium lifestyle and fashion for Nigeria.</p>
        </div>
        <div>
          <p className="font-medium mb-3">Shop</p>
          <div className="space-y-2 text-muted">
            <Link href="/shop" className="block hover:text-charcoal">All Products</Link>
            <Link href="/about" className="block hover:text-charcoal">About</Link>
            <Link href="/contact" className="block hover:text-charcoal">Contact</Link>
          </div>
        </div>
        <div>
          <p className="font-medium mb-3">Policies</p>
          <p className="text-muted text-xs leading-relaxed">
            Unpaid orders may be cancelled within 5 hours of placement. No cancellation after payment. Delivery within Nigeria only.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-10 text-xs text-muted">
        © {new Date().getFullYear()} A.ice Luxury. All rights reserved.
      </div>
    </footer>
  );
}
