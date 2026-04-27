import Link from 'next/link'

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-[#f5f0e8] flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-8">

        {/* Icon */}
        <div className="w-16 h-16 bg-stone-900 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <p className="text-xs tracking-[0.4em] uppercase text-stone-400">Order Confirmed</p>
          <h1 className="font-serif text-4xl text-stone-900">Thank You.</h1>
          <p className="text-stone-500 leading-relaxed">
            Your order has been placed successfully. You&apos;ll receive a confirmation
            email shortly with your order details and tracking information.
          </p>
        </div>

        {/* Divider */}
        <div className="border-t border-stone-300" />

        {/* Message */}
        <div className="space-y-2 text-sm text-stone-500">
          <p>Your CARRÉ bag is being prepared with care.</p>
          <p className="italic font-serif text-stone-400">
            &ldquo;Crafted for those who carry everything with intent.&rdquo;
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/"
          className="inline-block bg-stone-900 text-white px-8 py-4 text-sm tracking-widest uppercase hover:bg-stone-700 transition-colors"
        >
          Back to Home
        </Link>

      </div>
    </div>
  )
}
