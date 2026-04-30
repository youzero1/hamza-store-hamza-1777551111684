'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart, Search, Menu, X, User, Heart } from 'lucide-react';

export default function Header({ cartCount }: { cartCount: number }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top banner */}
      <div className="bg-primary-900 text-white text-center py-2 text-sm font-medium">
        🎉 Free shipping on orders over $50 — Use code <span className="font-bold">HAMZA50</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            <span className="text-xl font-bold text-gray-900">Hamza Store</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Home</Link>
            <Link href="/products" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Products</Link>
            <Link href="/categories" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">Categories</Link>
            <Link href="/deals" className="text-red-600 hover:text-red-700 font-semibold transition-colors">Deals 🔥</Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-600 font-medium transition-colors">About</Link>
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-3">
            <button
              className="p-2 rounded-full text-gray-600 hover:text-primary-600 hover:bg-gray-100 transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/wishlist"
              className="hidden sm:flex p-2 rounded-full text-gray-600 hover:text-primary-600 hover:bg-gray-100 transition-colors"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
            </Link>
            <Link
              href="/account"
              className="hidden sm:flex p-2 rounded-full text-gray-600 hover:text-primary-600 hover:bg-gray-100 transition-colors"
              aria-label="Account"
            >
              <User className="w-5 h-5" />
            </Link>
            <Link href="/cart" className="relative p-2 rounded-full text-gray-600 hover:text-primary-600 hover:bg-gray-100 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search products, categories, brands..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-gray-700"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white">
          <nav className="px-4 py-4 space-y-2">
            <Link href="/" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 font-medium" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            <Link href="/products" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 font-medium" onClick={() => setMobileMenuOpen(false)}>Products</Link>
            <Link href="/categories" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 font-medium" onClick={() => setMobileMenuOpen(false)}>Categories</Link>
            <Link href="/deals" className="block px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-semibold" onClick={() => setMobileMenuOpen(false)}>Deals 🔥</Link>
            <Link href="/about" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 font-medium" onClick={() => setMobileMenuOpen(false)}>About</Link>
            <div className="border-t border-gray-100 pt-2 mt-2">
              <Link href="/wishlist" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 font-medium" onClick={() => setMobileMenuOpen(false)}>Wishlist</Link>
              <Link href="/account" className="block px-4 py-3 rounded-lg text-gray-700 hover:bg-gray-50 font-medium" onClick={() => setMobileMenuOpen(false)}>Account</Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
