import Link from 'next/link';
import { categories } from '@/lib/data';

export default function CategorySection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Shop by Category</h2>
          <p className="text-gray-500 max-w-md mx-auto">Browse our wide selection of categories and find exactly what you need.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories`}
              className="group bg-white rounded-2xl p-6 text-center hover:shadow-lg hover:shadow-gray-200/50 transition-all duration-300 border border-gray-100 hover:border-primary-200"
            >
              <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">{category.icon}</span>
              <h3 className="font-semibold text-gray-900 text-sm mb-1">{category.name}</h3>
              <p className="text-gray-400 text-xs">{category.count} items</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
