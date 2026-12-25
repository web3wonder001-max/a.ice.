import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { demoProducts } from "@/lib/demo-products";

export default function HomePage() {
  const featured = demoProducts.filter((p) => p.featured);

  return (
    <div>
      <section className="relative h-[70vh] md:h-[85vh] flex items-center justify-center bg-neutral-900 text-ivory">
        <div className="text-center px-6">
          <p className="tracking-[0.3em] text-sm uppercase mb-4 text-accent">Nigerian Luxury</p>
          <h1 className="font-serif text-5xl md:text-7xl mb-6">A.ice Luxury</h1>
          <p className="text-lg md:text-xl max-w-xl mx-auto text-neutral-300 mb-10">
            Refined pieces for the discerning. Lifestyle and fashion, thoughtfully crafted.
          </p>
          <Link
            href="/shop"
            className="inline-block border border-ivory px-10 py-4 text-sm tracking-widest hover:bg-ivory hover:text-charcoal transition"
          >
            Explore Collection
          </Link>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="font-serif text-3xl md:text-4xl text-center mb-12">Featured</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-neutral-100 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl mb-6">Delivery & Policies</h2>
          <p className="text-muted leading-relaxed">
            We currently deliver within Nigeria only. Unpaid orders may be cancelled by the customer within 5 hours of placement. Once payment is confirmed, orders cannot be cancelled. Full details are shown before payment.
          </p>
        </div>
      </section>
    </div>
  );
}
