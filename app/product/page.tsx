'use client'

import { useState } from 'react'
import Image from 'next/image'
import { product } from '@/lib/product'
import { useCart } from '@/context/CartContext'

export default function ProductPage() {
  const { addItem } = useCart()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [selectedSize, setSelectedSize] = useState(product.sizes[1]) // default: Medium
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedColor}-${selectedSize}`,
      name: product.name,
      price: product.price,
      color: selectedColor,
      size: selectedSize,
      quantity: 1,
      image: product.images[0],
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Breadcrumb */}
        <p className="text-xs tracking-widest uppercase text-stone-400 mb-8">
          Home &nbsp;/&nbsp; Shop &nbsp;/&nbsp; {product.name}
        </p>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">

          {/* ── IMAGE GALLERY ── */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative aspect-[4/5] bg-stone-100 overflow-hidden">
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover transition-opacity duration-300"
                priority
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative aspect-square bg-stone-100 overflow-hidden border-2 transition-colors ${
                    selectedImage === i ? 'border-stone-900' : 'border-transparent hover:border-stone-300'
                  }`}
                >
                  <Image src={src} alt={`View ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* ── PRODUCT DETAILS ── */}
          <div className="space-y-8">

            {/* Title & Price */}
            <div className="space-y-2">
              <p className="text-xs tracking-[0.4em] uppercase text-stone-400">CARRÉ Collection</p>
              <h1 className="font-serif text-4xl text-stone-900">{product.name}</h1>
              <p className="text-2xl text-stone-700 font-light">${product.price}.00</p>
            </div>

            {/* Description */}
            <p className="text-stone-500 leading-relaxed">{product.description}</p>

            {/* Color Selector */}
            <div className="space-y-3">
              <p className="text-sm tracking-widest uppercase text-stone-700">
                Color: <span className="font-medium">{selectedColor}</span>
              </p>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 text-sm border transition-colors ${
                      selectedColor === color
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-300 text-stone-600 hover:border-stone-600'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-3">
              <p className="text-sm tracking-widest uppercase text-stone-700">
                Size: <span className="font-medium">{selectedSize}</span>
              </p>
              <div className="flex gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-16 py-2 text-sm border transition-colors ${
                      selectedSize === size
                        ? 'border-stone-900 bg-stone-900 text-white'
                        : 'border-stone-300 text-stone-600 hover:border-stone-600'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 text-sm tracking-widest uppercase transition-all duration-200 ${
                added
                  ? 'bg-green-700 text-white'
                  : 'bg-stone-900 text-white hover:bg-stone-700'
              }`}
            >
              {added ? '✓ Added to Bag' : 'Add to Bag'}
            </button>

            {/* Product Details */}
            <div className="border-t border-stone-100 pt-6 space-y-3">
              <p className="text-xs tracking-widest uppercase text-stone-500 mb-4">Product Details</p>
              <ul className="space-y-2">
                {product.details.map(detail => (
                  <li key={detail} className="text-sm text-stone-500 flex gap-2">
                    <span className="text-stone-300">—</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
