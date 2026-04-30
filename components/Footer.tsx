import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-9 h-9 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">H</span>
              </div>
              <span className="text-xl font-bold text-white">Hamza Store</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Your one-stop destination for quality products at unbeatable prices. We curate the best items so you don&apos;t have to search endlessly.
            </p>
            <div className="flex space-x-4">
              <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer text-sm">𝕏</span>
              <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer text-sm">f</span>
              <span className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors cursor-pointer text-sm">in</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/products" className="text-gray-400 hover:text-white transition-colors text-sm">All Products</Link></li>
              <li><Link href="/categories" className="text-gray-400 hover:text-white transition-colors text-sm">Categories</Link></li>
              <li><Link href="/deals" className="text-gray-400 hover:text-white transition-colors text-sm">Deals & Offers</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About Us</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">Contact Us</span></li>
              <li><span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">Shipping Policy</span></li>
              <li><span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">Returns & Exchanges</span></li>
              <li><span className="text-gray-400 text-sm cursor-pointer hover:text-white transition-colors">FAQ</span></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">Subscribe to our newsletter for exclusive deals and new arrivals.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-l-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <button className="px-4 py-2.5 bg-primary-600 text-white rounded-r-lg text-sm font-medium hover:bg-primary-700 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Hamza Store. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span className="text-gray-500 text-sm cursor-pointer hover:text-gray-300">Privacy Policy</span>
            <span className="text-gray-500 text-sm cursor-pointer hover:text-gray-300">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
