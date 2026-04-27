import Image from 'next/image'
import Link from 'next/link'
import { product } from '@/lib/product'

export default function HomePage() {
  return (
    <div className="min-h-screen">

      {/* ── HERO ── */}
      <section className="relative min-h-[90vh] flex items-center bg-[#f5f0e8]">
        <div className="max-w-6xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center py-20">

          {/* Text */}
          <div className="space-y-6 order-2 md:order-1">
            <p className="text-xs tracking-[0.4em] uppercase text-stone-400">
              New Collection — 2026
            </p>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-stone-900 leading-tight">
              Carry Less.<br />
              <em>Live More.</em>
            </h1>
            <p className="text-stone-500 text-lg leading-relaxed max-w-md">
              {product.tagline}
            </p>
            <div className="flex items-center gap-6 pt-2">
              <Link
                href="/product"
                className="bg-stone-900 text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-stone-700 transition-colors"
              >
                Shop Now
              </Link>
              <span className="text-stone-400 text-sm">From ${product.price}</span>
            </div>
          </div>

          {/* Image */}
          <div className="relative aspect-[3/4] order-1 md:order-2 rounded overflow-hidden">
            <Image
              src={product.images[0]}
              alt="CARRÉ Tote bag"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── PRODUCT HIGHLIGHT ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16 space-y-3">
            <p className="text-xs tracking-[0.4em] uppercase text-stone-400">The Signature Piece</p>
            <h2 className="font-serif text-4xl text-stone-900">{product.name}</h2>
          </div>

          {/* Image grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {product.images.map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden bg-stone-100">
                <Image
                  src={src}
                  alt={`${product.name} view ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>

          {/* Details */}
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <p className="text-stone-500 leading-relaxed text-lg">{product.description}</p>
            <Link
              href="/product"
              className="inline-block border border-stone-900 text-stone-900 px-8 py-4 text-sm tracking-widest uppercase hover:bg-stone-900 hover:text-white transition-colors"
            >
              View Product — ${product.price}
            </Link>
          </div>
        </div>
      </section>

      {/* ── VALUES STRIP ── */}
      <section className="py-16 bg-stone-900 text-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { icon: '✦', label: 'Handcrafted', sub: 'Small batch production' },
            { icon: '◈', label: 'Full-Grain Leather', sub: 'Ages beautifully' },
            { icon: '⊕', label: 'Free Shipping', sub: 'On all orders' },
            { icon: '↺', label: '30-Day Returns', sub: 'No questions asked' },
          ].map(item => (
            <div key={item.label} className="space-y-2">
              <p className="text-2xl text-stone-400">{item.icon}</p>
              <p className="text-sm tracking-widest uppercase font-medium">{item.label}</p>
              <p className="text-xs text-stone-400">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 bg-[#f5f0e8] text-center">
        <p className="font-serif text-2xl tracking-[0.3em] text-stone-900 mb-2">CARRÉ</p>
        <p className="text-xs text-stone-400 tracking-widest">© 2026 CARRÉ. All rights reserved.</p>
      </footer>

    </div>
  )
}
