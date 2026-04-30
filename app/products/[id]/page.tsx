'use client';

import { useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import Toast from '@/components/Toast';
import { featuredProducts, newArrivals } from '@/lib/data';
import { Product } from '@/types';
import { Star, ShoppingCart, Heart, ArrowLeft, Minus, Plus, Truck, Shield, RotateCcw } from 'lucide-react';

const allProducts = [...featuredProducts, ...newArrivals];

const categoryEmojis: Record<string, string> = {
  Electronics: '💻',
  Clothing: '👕',
  'Home & Garden': '🏡',
  Sports: '⚽',
  Books: '📚',
  Toys: '🧸',
};

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const product = allProducts.find((p) => p.id === id);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState({ show: false, message: '' });

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setToast({ show: true, message: `${quantity}x ${product.name} added to cart!` });
  }, [product, quantity, addToCart]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <span className="text-6xl mb-4">😕</span>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Product Not Found</h1>
        <p className="text-gray-500 mb-6">The product you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-xl font-medium hover:bg-primary-700 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </div>
    );
  }

  const relatedProducts = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary-600 transition-colors">Products</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white rounded-2xl border border-gray-100 aspect-square flex items-center justify-center">
            <span className="text-9xl">{categoryEmojis[product.category] || '📦'}</span>
          </div>

          {/* Product Info */}
          <div>
            <span className="inline-block px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium mb-4">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`}
                  />
                ))}
              </div>
              <span className="text-gray-600 text-sm">{product.rating} ({product.reviews.toLocaleString()} reviews)</span>
            </div>

            {/* Price */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.inStock ? (
                <span className="ml-3 inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">In Stock</span>
              ) : (
                <span className="ml-3 inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">Out of Stock</span>
              )}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Quantity and Add to Cart */}
            {product.inStock && (
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-gray-200 rounded-xl">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-3 text-gray-900 font-semibold min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 text-gray-500 hover:text-gray-700 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 px-8 py-3.5 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart — ${(product.price * quantity).toFixed(2)}
                </button>
                <button
                  className="p-3.5 border border-gray-200 rounded-xl text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors"
                  aria-label="Add to wishlist"
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100">
                <Truck className="w-6 h-6 text-primary-600" />
                <span className="text-xs text-gray-600 text-center">Free Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100">
                <Shield className="w-6 h-6 text-green-600" />
                <span className="text-xs text-gray-600 text-center">1 Year Warranty</span>
              </div>
              <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-gray-100">
                <RotateCcw className="w-6 h-6 text-orange-600" />
                <span className="text-xs text-gray-600 text-center">30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp) => (
                <Link key={rp.id} href={`/products/${rp.id}`} className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all">
                  <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                    <span className="text-5xl group-hover:scale-110 transition-transform">{categoryEmojis[rp.category] || '📦'}</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">{rp.name}</h3>
                    <span className="text-lg font-bold text-gray-900">${rp.price.toFixed(2)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <Toast
        message={toast.message}
        show={toast.show}
        onClose={() => setToast({ show: false, message: '' })}
      />
    </div>
  );
}
