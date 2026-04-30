import Link from 'next/link';
import { User } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-10 h-10 text-gray-400" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">My Account</h1>
        <p className="text-gray-500 mb-8 max-w-md">Sign in to view your orders, manage your profile, and access exclusive member benefits.</p>
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <button className="px-8 py-4 bg-primary-600 text-white rounded-xl font-semibold hover:bg-primary-700 transition-colors">
            Sign In
          </button>
          <button className="px-8 py-4 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
            Create Account
          </button>
        </div>
        <Link href="/" className="inline-block mt-6 text-primary-600 hover:text-primary-700 font-medium text-sm">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
