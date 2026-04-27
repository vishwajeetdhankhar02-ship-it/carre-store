'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

// ─── FAQ DATA ─────────────────────────────────────────────────────
const faqs = [
  {
    category: 'The Craft',
    items: [
      {
        q: 'What materials are used in CARRÉ bags?',
        a: 'Every CARRÉ bag is crafted from full-grain vegetable-tanned leather — the highest grade of leather available. Unlike corrected-grain or bonded leather, full-grain leather retains the natural surface of the hide, developing a rich patina over time that makes every bag uniquely yours. Hardware is solid brass, and linings are organic cotton canvas.',
      },
      {
        q: 'Where are CARRÉ bags made?',
        a: 'Our bags are handmade in small batches by skilled artisans. We believe in slow fashion — each piece takes between 6 to 12 hours to complete. We never mass produce. Every stitch is intentional.',
      },
      {
        q: 'Will the leather change over time?',
        a: 'Yes — and that\'s the beauty of it. Vegetable-tanned leather develops a patina, deepening in colour and character with use. Scratches, over time, blend into the surface. A CARRÉ bag does not age — it matures.',
      },
      {
        q: 'How do I care for my CARRÉ bag?',
        a: 'Keep it away from prolonged moisture and direct sunlight. Condition with a natural leather balm every 3–6 months. Store in the dust bag provided. Avoid overloading beyond the bag\'s natural structure. Treated well, a CARRÉ bag will outlast trends by decades.',
      },
    ],
  },
  {
    category: 'Orders & Shipping',
    items: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping takes 5–7 business days within India, and 10–14 business days internationally. Express shipping (2–3 business days) is available at checkout. All orders are shipped with tracking.',
      },
      {
        q: 'Do you ship internationally?',
        a: 'Yes. We ship to the United States, United Kingdom, Canada, Australia, UAE, and most of Europe. Duties and taxes for international orders are the responsibility of the recipient and vary by country.',
      },
      {
        q: 'Is shipping free?',
        a: 'Yes — we offer complimentary shipping on all orders, no minimum required. Because a purchase of this calibre should arrive at your door without an afterthought.',
      },
      {
        q: 'Can I track my order?',
        a: 'Absolutely. Once your order ships, you will receive a tracking number via email. You can monitor your shipment in real time through our shipping partner\'s portal.',
      },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      {
        q: 'What is your return policy?',
        a: 'We offer a 30-day no-questions-asked return policy. If for any reason you are not completely satisfied, return the bag in its original condition and packaging for a full refund. We trust our customers.',
      },
      {
        q: 'How do I initiate a return?',
        a: 'Email us at returns@carre.in with your order number and we will arrange a pickup within 48 hours. Refunds are processed within 5–7 business days of receiving the item.',
      },
      {
        q: 'Can I exchange for a different colour or size?',
        a: 'Yes. Exchanges are handled the same way as returns — reach out to us and we will make it right. Subject to availability.',
      },
    ],
  },
  {
    category: 'Product & Customisation',
    items: [
      {
        q: 'Do you offer personalisation or monogramming?',
        a: 'Yes — we offer discreet monogramming (up to 3 initials) debossed in gold or blind (no foil) on select styles. Please contact us at hello@carre.in before placing your order to arrange this. Personalised items are non-returnable.',
      },
      {
        q: 'Are your bags ethically made?',
        a: 'Deeply so. We pay fair wages, work in small batches to avoid overproduction, and use vegetable tanning — a natural, chemical-light process that is gentler on the environment than chrome tanning. Sustainability, to us, is not a marketing point. It is a practice.',
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept all major credit and debit cards (Visa, Mastercard, Amex), UPI, net banking, and select buy-now-pay-later services. All transactions are secured via Stripe — one of the world\'s most trusted payment platforms.',
      },
    ],
  },
]

// ─── ACCORDION ITEM ───────────────────────────────────────────────
function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-stone-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-stone-800 text-sm md:text-base pr-4 group-hover:text-stone-600 transition-colors">
          {q}
        </span>
        <span className={`text-stone-400 text-xl flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
          +
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? 'max-h-96 pb-5' : 'max-h-0'}`}>
        <p className="text-stone-500 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  )
}

// ─── PAGE ─────────────────────────────────────────────────────────
export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(faqs[0].category)

  return (
    <div className="min-h-screen bg-white">

      {/* ── HERO BANNER ── */}
      <section className="bg-[#f5f0e8] py-24 px-6 text-center">
        <p className="text-xs tracking-[0.4em] uppercase text-stone-400 mb-4">Our Story & Support</p>
        <h1 className="font-serif text-5xl md:text-6xl text-stone-900 mb-4">
          Built on Belief.
        </h1>
        <p className="text-stone-500 max-w-xl mx-auto text-lg leading-relaxed">
          Two friends. One obsession with craft. A brand built to last longer than trends.
        </p>
      </section>

      {/* ── BRAND STORY ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-xs tracking-[0.4em] uppercase text-stone-400">The CARRÉ Story</p>
          <p className="font-serif text-3xl text-stone-900 leading-snug">
            &ldquo;We were tired of buying bags that fell apart in two years. So we built one that wouldn&apos;t.&rdquo;
          </p>
          <p className="text-stone-500 leading-relaxed">
            CARRÉ was born from a simple frustration — the market was flooded with overpriced, underbuilt bags
            wrapped in clever branding. We wanted something different. Something that honoured the buyer&apos;s
            intelligence. So we went back to the fundamentals: the best leather, the oldest tanning methods,
            and craftsmen who still care about the seam you&apos;ll never see.
          </p>
          <p className="text-stone-500 leading-relaxed">
            The name CARRÉ — French for <em>&ldquo;square&rdquo;</em> — is our nod to structure, precision, and
            the idea that great design needs no ornamentation. Every line on our bags is deliberate.
            Every detail earns its place.
          </p>
        </div>
      </section>

      {/* ── FOUNDERS ── */}
      <section className="py-20 px-6 bg-stone-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.4em] uppercase text-stone-400 mb-3">The People Behind CARRÉ</p>
            <h2 className="font-serif text-4xl text-stone-900">Meet the Founders</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">

            {/* Founder 1 — Tushar Sharma */}
            <div className="space-y-5">
              <div className="relative aspect-[4/3] bg-stone-200 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"
                  alt="Tushar Sharma"
                  fill
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-2xl text-stone-900">Tushar Sharma</h3>
                  <span className="text-xs tracking-widest uppercase text-stone-400">Co-Founder</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Tushar brings a background in industrial design and a lifelong fixation on objects built to endure.
                  Before CARRÉ, he spent years studying leather goods manufacturing across workshops, obsessing over
                  what separates a bag that lasts a season from one that lasts a lifetime. He oversees product design,
                  material sourcing, and every detail that the customer never sees — but always feels.
                </p>
                <p className="text-stone-400 text-xs italic mt-2">
                  &ldquo;If it doesn&apos;t need to be there, it isn&apos;t there.&rdquo;
                </p>
              </div>
            </div>

            {/* Founder 2 — Vishwajeet Dhankhar */}
            <div className="space-y-5">
              <div className="relative aspect-[4/3] bg-stone-200 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80"
                  alt="Vishwajeet Dhankhar"
                  fill
                  className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline gap-3">
                  <h3 className="font-serif text-2xl text-stone-900">Vishwajeet Dhankhar</h3>
                  <span className="text-xs tracking-widest uppercase text-stone-400">Co-Founder</span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">
                  Vishwajeet is the strategic mind behind CARRÉ — responsible for brand, customer experience, and the
                  vision that unifies every touchpoint. With a background in business and a sharp eye for culture,
                  he understood early that the modern buyer doesn&apos;t just want a bag — they want a relationship
                  with what they own. He ensures that every interaction with CARRÉ, from the website to the unboxing,
                  feels considered.
                </p>
                <p className="text-stone-400 text-xs italic mt-2">
                  &ldquo;Luxury is not price. Luxury is the feeling that someone cared.&rdquo;
                </p>
              </div>
            </div>

          </div>

          {/* Values strip */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-stone-200 pt-12 text-center">
            {[
              { number: '2024', label: 'Founded' },
              { number: '100%', label: 'Handcrafted' },
              { number: '30', label: 'Day Returns' },
            ].map(item => (
              <div key={item.label} className="space-y-1">
                <p className="font-serif text-4xl text-stone-900">{item.number}</p>
                <p className="text-xs tracking-widest uppercase text-stone-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-[0.4em] uppercase text-stone-400 mb-3">Got Questions?</p>
            <h2 className="font-serif text-4xl text-stone-900">Frequently Asked</h2>
          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-10 justify-center">
            {faqs.map(section => (
              <button
                key={section.category}
                onClick={() => setActiveCategory(section.category)}
                className={`px-5 py-2 text-xs tracking-widest uppercase border transition-colors ${
                  activeCategory === section.category
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'border-stone-300 text-stone-500 hover:border-stone-600 hover:text-stone-700'
                }`}
              >
                {section.category}
              </button>
            ))}
          </div>

          {/* Accordion */}
          {faqs
            .filter(s => s.category === activeCategory)
            .map(section => (
              <div key={section.category}>
                {section.items.map(item => (
                  <AccordionItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            ))}

          {/* Still have questions */}
          <div className="mt-16 bg-[#f5f0e8] p-10 text-center space-y-4">
            <p className="font-serif text-2xl text-stone-900">Still have a question?</p>
            <p className="text-stone-500 text-sm">
              We&apos;re a small team and we read every message personally.
            </p>
            <a
              href="mailto:hello@carre.in"
              className="inline-block bg-stone-900 text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-stone-700 transition-colors"
            >
              Write to Us
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 bg-stone-900 text-center">
        <p className="font-serif text-2xl tracking-[0.3em] text-white mb-2">CARRÉ</p>
        <p className="text-xs text-stone-500 tracking-widest">© 2026 CARRÉ. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-4 text-xs text-stone-500 tracking-widest uppercase">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <Link href="/product" className="hover:text-white transition-colors">Shop</Link>
          <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
        </div>
      </footer>

    </div>
  )
}
