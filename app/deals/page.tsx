'use client';

import { useState, useCallback } from 'react';
import ProductCard from '@/components/ProductCard';
import Toast from '@/components/Toast';
import { useCart } from '@/components/CartProvider';
import { featuredProducts } from '@/lib/data';
import { Product } from '@/types';
import { Timer, Percent } from 'lucide-react';

export default function DealsPage() {
  const { addToCart } = useCart();
  const [toast, setToast] = useState({ show: false, message: '' });

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
    setToast({ show: true, message: `${product.name} added to cart!` });
  }, [addToCart]);

  const dealProducts = featuredProducts.filter((p) => p.inStock);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Deals banner */}
      <div className="bg-gradient-to-r from-red-600 to-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Percent className="w-8 h-8 text-white" />
            <h1 className="text-4xl font-bold text-white">Hot Deals</h1>
            <span className="text-4xl">🔥</span>
          </div>
          <p className="text-orange-100 text-lg mb-6">Limited time offers on our best products. Don&apos;t miss out!</p>
          <div className="flex items-center justify-center gap-2 text-white">
            <Timer className="w-5 h-5" />
            <span className="font-semibold">Sale ends in: 2d 14h 32m 15s</span>
          </div>
        </div>
      </div>

      {/* Coupon banner */}
      <div className="bg-yellow-50 border-b border-yellow-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center">
          <p className="text-yellow-800 font-medium">
            🎟️ Use code <span className="bg-yellow-200 px-2 py-0.5 rounded font-bold">HAMZA50</span> for an extra 10% off your entire order!
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dealProducts.map((product) => (
            <div key={product.id} className="relative">
              <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                -20% OFF
              </div>
              <ProductCard product={product} onAddToCart={handleAddToCart} />
            </div>
          ))}
        </div>
      </div>

      <Toast
        message={toast.message}
        show={toast.show}
        onClose={() => setToast({ show: false, message: '' })}
      />
    </div>
  );
}
