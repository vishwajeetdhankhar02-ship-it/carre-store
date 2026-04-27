import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/context/CartContext'
import Header from '@/components/Header'
import CartDrawer from '@/components/CartDrawer'

export const metadata: Metadata = {
  title: 'CARRÉ — Premium Leather Bags',
  description:
    'Handcrafted full-grain leather bags designed for those who carry everything with intent.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <CartProvider>
          <Header />
          <CartDrawer />
          <main className="pt-16">{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
