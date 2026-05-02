"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="fixed top-4 left-0 w-full z-50 flex justify-center">

      <div className="w-[92%] max-w-7xl flex items-center justify-between px-6 py-3
        bg-surface/70 backdrop-blur-xl border border-border
        rounded-2xl shadow-card">

        {/* Logo */}
        <Link href="/" className="text-text font-bold text-xl">
          <span className="text-accent">TBE</span>.com
        </Link>

        {/* Menu */}
        <nav className="hidden md:flex gap-8 text-sm font-semibold">

          <Link
            href="/"
            className={`transition ${
              isActive("/")
                ? "text-accent"
                : "text-muted hover:text-accent"
            }`}
          >
            Accueil
          </Link>

          <Link
            href="/products"
            className={`transition ${
              isActive("/products")
                ? "text-accent"
                : "text-muted hover:text-accent"
            }`}
          >
            Produits
          </Link>

          <Link
            href="/about"
            className={`transition ${
              isActive("/about")
                ? "text-accent"
                : "text-muted hover:text-accent"
            }`}
          >
            À propos
          </Link>

          <Link
            href="/contact"
            className={`transition ${
              isActive("/contact")
                ? "text-accent"
                : "text-muted hover:text-accent"
            }`}
          >
            Contact
          </Link>

        </nav>

        {/* CTA */}
        <Link
          href="/products"
          className="bg-accent hover:bg-accentHover text-white px-5 py-2 rounded-full text-sm shadow-glow"
        >
          Panier
        </Link>

      </div>
    </header>
  )
}