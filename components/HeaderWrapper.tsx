'use client';

import Header from '@/components/Header';
import { useCart } from '@/components/CartProvider';

export default function HeaderWrapper() {
  const { totalItems } = useCart();
  return <Header cartCount={totalItems} />;
}
