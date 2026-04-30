import { Users, Award, Globe, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">About Hamza Store</h1>
          <p className="text-primary-200 text-lg max-w-2xl mx-auto">
            We&apos;re on a mission to bring you the best products at unbeatable prices, with a shopping experience you&apos;ll love.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Founded in 2024, Hamza Store started with a simple idea: make quality products accessible to everyone. We carefully curate every item in our catalog, ensuring that each product meets our high standards for quality, value, and customer satisfaction.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Today, we serve thousands of happy customers worldwide, offering a diverse range of products across electronics, clothing, home goods, sports equipment, books, and more. Our commitment to excellence drives everything we do.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">50K+</p>
              <p className="text-gray-500 text-sm mt-1">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">1,000+</p>
              <p className="text-gray-500 text-sm mt-1">Products</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Globe className="w-8 h-8 text-orange-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">30+</p>
              <p className="text-gray-500 text-sm mt-1">Countries Served</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900">4.9</p>
              <p className="text-gray-500 text-sm mt-1">Average Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8">
            <span className="text-5xl block mb-4">🌟</span>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Quality First</h3>
            <p className="text-gray-600">Every product is carefully vetted to ensure it meets our rigorous standards for quality and durability.</p>
          </div>
          <div className="text-center p-8">
            <span className="text-5xl block mb-4">💰</span>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Fair Pricing</h3>
            <p className="text-gray-600">We believe great products shouldn&apos;t break the bank. We negotiate the best deals and pass the savings to you.</p>
          </div>
          <div className="text-center p-8">
            <span className="text-5xl block mb-4">🤝</span>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Love</h3>
            <p className="text-gray-600">Your satisfaction is our priority. Our support team is always ready to help with anything you need.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
