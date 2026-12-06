'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Minus, Plus, X, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { ProductGrid } from '@/components/product/ProductGrid';
import { checkoutAction } from '@/app/actions';
import type { Product } from '@/lib/types';

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    cartSubtotal,
    updateQuantity,
    removeItem,
    clearCart,
    formatPrice,
    recentlyViewed,
    allProducts,
  } = useStore();
  const [orderNote, setOrderNote] = useState('');
  const [checkingOut, setCheckingOut] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  const recentProducts = recentlyViewed
    .map((h) => allProducts.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 5);

  const popularPicks = allProducts.slice(0, 5);

  const handleCheckout = async () => {
    setCheckingOut(true);
    setError(null);
    try {
      const res = await checkoutAction(
        cart.map((c) => ({ merchandiseId: c.variantId, quantity: c.quantity }))
      );
      if (res.checkoutUrl) {
        if (res.checkoutUrl.startsWith('/')) {
          router.push(res.checkoutUrl);
          return;
        }
        window.location.href = res.checkoutUrl;
        return;
      }
      if (res.fallbackOrderRef) {
        setOrderRef(res.fallbackOrderRef);
        clearCart();
        return;
      }
      setError(res.error || 'Checkout could not be initiated.');
    } catch {
      setError('Unexpected error while initiating checkout.');
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="w-full bg-white pb-20">
      <section className="max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-10 pt-14 pb-12">
        <div className="text-center mb-10">
          <h1 className="text-[28px] sm:text-[32px] font-semibold uppercase tracking-[0.08em] text-black">
            Cart
          </h1>
          <Link
            href="/collections/new-in"
            className="inline-block mt-2 text-[13px] font-light text-neutral-600 underline underline-offset-4 hover:text-black"
          >
            Continue shopping
          </Link>
        </div>

        {orderRef ? (
          <div className="max-w-[540px] mx-auto text-center py-10 px-6 border border-[#E8E8E1] rounded-[4px] space-y-4">
            <CheckCircle2 size={44} className="mx-auto text-[#2E7D4B]" strokeWidth={1.5} />
            <h2 className="text-[20px] font-semibold uppercase tracking-[0.1em]">
              Order Reserved • {orderRef}
            </h2>
            <p className="text-[13px] font-light text-neutral-600 leading-relaxed">
              Thank you for shopping with ARG Style. Your order reservation has been received and
              our team will confirm dispatch details via email.
            </p>
          </div>
        ) : cart.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[14px] font-light text-neutral-700 mb-6">
              Your cart is currently empty.
            </p>
            <Link
              href="/collections/new-in"
              className="inline-block px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px]"
              style={{ backgroundColor: '#7C94B4' }}
            >
              Continue shopping
            </Link>
          </div>
        ) : (
          <div>
            <div className="divide-y divide-[#E8E8E1] border-t border-b border-[#E8E8E1]">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-5">
                    <Link
                      href={`/products/${item.handle}`}
                      className="w-24 h-28 bg-[#FAFAFA] shrink-0 overflow-hidden block"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </Link>
                    <div>
                      <Link
                        href={`/products/${item.handle}`}
                        className="text-[14px] font-normal text-black hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="text-[12px] font-light text-neutral-500 mt-1">
                        Size: {item.size}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="mt-2 inline-flex items-center gap-1 text-[11px] text-neutral-500 hover:text-black underline cursor-pointer"
                      >
                        <X size={12} /> Remove
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-8">
                    <div className="inline-flex items-center border border-[#E8E8E1] rounded-[3px]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        className="px-3 py-1.5 hover:bg-[#F5F5F5] cursor-pointer"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="px-4 text-[13px]">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                        className="px-3 py-1.5 hover:bg-[#F5F5F5] cursor-pointer"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                    <span className="text-[14px] font-normal text-[#1C1D1D] min-w-[80px] text-right">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-neutral-600 mb-2">
                  Order Note
                </label>
                <textarea
                  rows={3}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Gift note or delivery instructions..."
                  className="w-full p-3 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>

              <div className="md:text-right space-y-3">
                <div className="flex items-center justify-between md:justify-end gap-6">
                  <span className="text-[12px] font-medium uppercase tracking-[0.2em]">
                    Subtotal
                  </span>
                  <span className="text-[18px] font-semibold">{formatPrice(cartSubtotal)}</span>
                </div>
                <p className="text-[12px] font-light text-neutral-500">
                  All taxes included. Free delivery across Pakistan on orders over Rs. 5,000.
                </p>
                {error && <p className="text-[12px] text-[#C20000]">{error}</p>}
                <button
                  type="button"
                  disabled={checkingOut}
                  onClick={handleCheckout}
                  className="w-full md:w-auto min-w-[260px] h-[46px] px-8 text-[12px] font-semibold uppercase tracking-[0.25em] text-white rounded-[3px] hover:opacity-90 transition-opacity cursor-pointer"
                  style={{ backgroundColor: '#7C94B4' }}
                >
                  {checkingOut ? 'Redirecting...' : 'Check Out'}
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 border-t border-[#E8E8E1]">
          <h2 className="text-center text-[18px] font-medium uppercase tracking-[0.16em] text-black mb-8">
            Recently viewed
          </h2>
          <ProductGrid products={recentProducts} columns={5} />
        </section>
      )}

      {/* Popular Picks */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 border-t border-[#E8E8E1]">
        <h2 className="text-center text-[18px] font-medium uppercase tracking-[0.16em] text-black mb-8">
          Popular picks
        </h2>
        <ProductGrid products={popularPicks} columns={5} />
      </section>
    </div>
  );
}
