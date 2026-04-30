import type { Metadata } from 'next';
import './globals.css';
import CartProvider from '@/components/CartProvider';
import HeaderWrapper from '@/components/HeaderWrapper';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Hamza Store — Premium Products You\'ll Love',
  description: 'Discover curated collections of premium products with free shipping on orders over $50. Electronics, clothing, home & garden, and more.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-gray-900 antialiased">
        <CartProvider>
          <HeaderWrapper />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
