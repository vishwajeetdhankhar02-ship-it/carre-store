'use client'

import Link from 'next/link'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const { openCart, itemCount } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm border-b border-stone-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.2em] text-stone-900 hover:text-stone-600 transition-colors"
        >
          CARRÉ
        </Link>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-widest text-stone-500">
          <Link href="/" className="hover:text-stone-900 transition-colors uppercase">
            Home
          </Link>
          <Link href="/product" className="hover:text-stone-900 transition-colors uppercase">
            Shop
          </Link>
          <Link href="/faq" className="hover:text-stone-900 transition-colors uppercase">
            Our Story
          </Link>
        </nav>

        {/* Cart button */}
        <button
          onClick={openCart}
          className="relative flex items-center gap-2 text-sm tracking-widest text-stone-700 hover:text-stone-900 transition-colors uppercase"
          aria-label="Open cart"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
            />
          </svg>
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>

      </div>
    </header>
  )
}
