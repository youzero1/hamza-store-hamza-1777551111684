'use client';

import { useState, useCallback } from 'react';
import { categories } from '@/lib/data';
import { featuredProducts, newArrivals } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import Toast from '@/components/Toast';
import { useCart } from '@/components/CartProvider';
import { Product } from '@/types';

const allProducts = [...featuredProducts, ...newArrivals];

export default function CategoriesPage() {
  const { addToCart } = useCart();
  const [toast, setToast] = useState({ show: false, message: '' });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleAddToCart = useCallback((product: Product) => {
    addToCart(product);
    setToast({ show: true, message: `${product.name} added to cart!` });
  }, [addToCart]);

  const filteredProducts = selectedCategory
    ? allProducts.filter((p) => p.category === selectedCategory)
    : [];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Categories</h1>
          <p className="text-gray-500">Explore our product categories and find what you need.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(selectedCategory === category.name ? null : category.name)}
              className={`p-6 rounded-2xl text-center transition-all duration-300 border ${
                selectedCategory === category.name
                  ? 'bg-primary-600 text-white border-primary-600 shadow-lg shadow-primary-200'
                  : 'bg-white text-gray-900 border-gray-100 hover:shadow-lg hover:border-primary-200'
              }`}
            >
              <span className="text-4xl block mb-3">{category.icon}</span>
              <h3 className="font-semibold text-sm mb-1">{category.name}</h3>
              <p className={`text-xs ${selectedCategory === category.name ? 'text-primary-200' : 'text-gray-400'}`}>{category.count} items</p>
            </button>
          ))}
        </div>

        {selectedCategory && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{selectedCategory}</h2>
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <span className="text-5xl mb-4 block">🔍</span>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No products yet</h3>
                <p className="text-gray-500">Products for this category are coming soon.</p>
              </div>
            )}
          </div>
        )}

        {!selectedCategory && (
          <div className="text-center py-16">
            <span className="text-5xl mb-4 block">👆</span>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Select a category</h3>
            <p className="text-gray-500">Click on a category above to browse products.</p>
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
