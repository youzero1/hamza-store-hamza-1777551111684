'use client';

import { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  }

  return (
    <section className="py-16 bg-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          {subscribed ? (
            <div className="flex flex-col items-center gap-4">
              <CheckCircle className="w-16 h-16 text-green-400" />
              <h2 className="text-2xl font-bold text-white">You&apos;re Subscribed!</h2>
              <p className="text-primary-200">Thank you for joining our newsletter. Stay tuned for exclusive deals!</p>
              <button
                onClick={() => setSubscribed(false)}
                className="text-primary-300 underline text-sm mt-2"
              >
                Subscribe another email
              </button>
            </div>
          ) : (
            <>
              <div className="w-16 h-16 bg-primary-800 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Mail className="w-8 h-8 text-primary-300" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3">Get 10% Off Your First Order</h2>
              <p className="text-primary-200 mb-8">Subscribe to our newsletter and never miss out on new arrivals, exclusive deals, and special promotions.</p>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-5 py-3.5 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-primary-500 text-white rounded-xl font-semibold hover:bg-primary-400 transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-primary-400 text-xs mt-4">No spam, unsubscribe anytime.</p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
