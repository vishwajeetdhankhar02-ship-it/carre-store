import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

// ─── POST /api/checkout ───────────────────────────────────────────
// Receives cart items, creates a Stripe Checkout session,
// and returns the hosted checkout URL.
// Stripe is initialized inside the handler so it only runs
// at request time (not at build time).
// ──────────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  try {
    // Initialize Stripe here (not at module level) so build doesn't fail
    // when STRIPE_SECRET_KEY isn't set in the build environment
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2026-04-22.dahlia',
    })

    const { items } = await req.json()

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 })
    }

    // Build Stripe line items from cart
    const lineItems = items.map((item: {
      name: string
      color: string
      size: string
      price: number
      quantity: number
      image: string
    }) => ({
      price_data: {
        currency: 'usd',
        product_data: {
          name: `${item.name} — ${item.color} / ${item.size}`,
          images: [item.image],
        },
        unit_amount: Math.round(item.price * 100), // Stripe expects cents
      },
      quantity: item.quantity,
    }))

    const baseUrl = process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/product`,
      shipping_address_collection: {
        allowed_countries: ['US', 'CA', 'GB', 'IN', 'AU'],
      },
    })

    return NextResponse.json({ url: session.url })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected error'
    console.error('[Checkout Error]', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
