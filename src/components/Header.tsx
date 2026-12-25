"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="border-b border-neutral-200 bg-ivory/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl tracking-tight">
          A.ice
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm tracking-wide">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-accent-dark transition ${
                pathname === link.href ? "text-accent-dark" : "text-charcoal"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/cart" className="text-sm tracking-wide hover:text-accent-dark">
            Cart
          </Link>
          <button
            className="md:hidden text-sm"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-neutral-200 bg-ivory px-6 py-4 space-y-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
