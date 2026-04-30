'use client';

import { useState, useCallback } from 'react';
import HeroSection from '@/components/HeroSection';
import CategorySection from '@/components/CategorySection';
import ProductCard from '@/components/ProductCard';
import Newsletter from '@/components/Newsletter';
import Toast from '@/components/Toast';
import { useCart } from '@/components/CartProvider';
import { featuredProducts, newArrivals } from '@/lib/data';
import { Product } from '@/types';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { addToCart } = useCart();
  const [toast, setToast] = useState({ show: false, message: '' });

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
    setToast({ show: true, message: `${product.name} added to cart!` });
  }, [addToCart]);

  return (
    <>
      <HeroSection />
      <CategorySection />

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-5 h-5 text-primary-600" />
                <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Trending</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
          <div className="mt-8 text-center sm:hidden">
            <Link href="/products" className="inline-flex items-center gap-2 text-primary-600 font-medium">
              View All Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12 bg-gradient-to-r from-orange-500 to-red-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">🔥 Summer Sale — Up to 50% Off</h2>
          <p className="text-orange-100 text-lg mb-6">Limited time offer on selected items. Don&apos;t miss out!</p>
          <Link
            href="/deals"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
          >
            Shop the Sale
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-primary-600" />
                <span className="text-primary-600 font-semibold text-sm uppercase tracking-wide">Just In</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900">New Arrivals</h2>
            </div>
            <Link href="/products" className="hidden sm:flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium transition-colors">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <Newsletter />

      <Toast
        message={toast.message}
        show={toast.show}
        onClose={() => setToast({ show: false, message: '' })}
      />
    </>
  );
}
