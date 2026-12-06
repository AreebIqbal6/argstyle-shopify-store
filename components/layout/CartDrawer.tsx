'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import NumberFlow from '@number-flow/react';
import { X, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { checkoutAction } from '@/app/actions';

const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    currency,
    formatPrice,
  } = useStore();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isCartOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOrderRef(null);
        closeCart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const freeShippingThreshold = 150;
  const remainingEur = Math.max(0, freeShippingThreshold - cartSubtotal);
  const convertedSubtotal = Number((cartSubtotal * currency.rate).toFixed(currency.code === 'PKR' ? 0 : 2));
  const convertedRemaining = Number((remainingEur * currency.rate).toFixed(currency.code === 'PKR' ? 0 : 2));
  const numberFormat = {
    minimumFractionDigits: currency.code === 'PKR' ? 0 : 2,
    maximumFractionDigits: currency.code === 'PKR' ? 0 : 2,
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const lines = cart.map((item) => ({
        merchandiseId: item.variantId,
        quantity: item.quantity,
      }));
      const res = await checkoutAction(lines);
      if (res.checkoutUrl) {
        if (res.checkoutUrl.startsWith('/')) {
          closeCart();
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
      setCheckoutError(res.error || 'Could not initiate checkout.');
    } catch {
      setCheckoutError('Connection error while starting checkout.');
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
            onClick={() => {
              setOrderRef(null);
              closeCart();
            }}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.36, ease: EASE_DRAWER }}
            className="relative z-10 w-full max-w-[420px] h-full bg-white text-[#141413] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E8E1]">
              <h2 className="text-[14px] font-medium uppercase tracking-[0.2em]">Shopping Bag</h2>
              <button
                type="button"
                onClick={() => {
                  setOrderRef(null);
                  closeCart();
                }}
                aria-label="Close bag"
                className="btn-tactile p-1.5 rounded-full text-black hover:bg-[#FAF9F7] cursor-pointer"
              >
                <X size={19} strokeWidth={1.5} />
              </button>
            </div>

            {/* Free shipping progress with NumberFlow rolling amount */}
            {cart.length > 0 && (
              <div className="px-6 py-3.5 bg-[#FAF9F7] border-b border-[#E8E8E1] text-[12px] text-center">
                {remainingEur === 0 ? (
                  <span className="text-[#2E7D4B] font-medium">
                    You have unlocked complimentary worldwide shipping
                  </span>
                ) : (
                  <span className="tabular-nums">
                    Add{' '}
                    <strong className="font-semibold">
                      {currency.symbol}
                      <NumberFlow
                        value={convertedRemaining}
                        locales={currency.format === 'eu' ? 'de-DE' : 'en-US'}
                        format={numberFormat}
                      />
                    </strong>{' '}
                    more for free shipping
                  </span>
                )}
                <div className="w-full h-1 bg-[#E8E8E1] rounded-full mt-2.5 overflow-hidden">
                  <div
                    className="h-full transition-[width] duration-300 ease-out rounded-full"
                    style={{
                      width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%`,
                      backgroundColor: remainingEur === 0 ? '#2E7D4B' : '#7C94B4',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderRef ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 size={44} className="mx-auto text-[#2E7D4B]" strokeWidth={1.5} />
                  <h3 className="text-[18px] font-semibold uppercase tracking-[0.12em]">
                    Order Reserved
                  </h3>
                  <p className="text-[13px] text-neutral-600 leading-relaxed">
                    Thank you for ordering with ARG Style. Reservation{' '}
                    <strong>{orderRef}</strong> is confirmed — our team will follow up with
                    payment and dispatch details shortly, or reach us anytime at{' '}
                    <span className="text-[#141413]">support@argstyle.com</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderRef(null);
                      closeCart();
                    }}
                    className="btn-tactile mt-2 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px] cursor-pointer"
                    style={{ backgroundColor: '#7C94B4' }}
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-4">
                  <ShoppingBag size={36} strokeWidth={1.2} className="mx-auto text-neutral-400" />
                  <p className="text-[14px] font-light text-neutral-700">
                    Your shopping bag is currently empty.
                  </p>
                  <Link
                    href="/collections/autumn-winter-26"
                    onClick={closeCart}
                    className="btn-tactile inline-block px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px]"
                    style={{ backgroundColor: '#7C94B4' }}
                  >
                    Explore Autumn/Winter ’26
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#E8E8E1]">
                  {cart.map((item) => (
                    <li key={item.key} className="py-4 flex gap-4">
                      <Link
                        href={`/products/${item.handle}`}
                        onClick={closeCart}
                        className="w-20 h-24 rounded-[4px] bg-[#FAF9F7] shrink-0 overflow-hidden block"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          width={160}
                          height={192}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/products/${item.handle}`}
                              onClick={closeCart}
                              className="text-[13px] font-normal leading-snug hover:text-[#7C94B4] transition-colors line-clamp-2"
                            >
                              {item.title}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeItem(item.key)}
                              aria-label={`Remove ${item.title}`}
                              className="btn-tactile text-neutral-400 hover:text-black p-1 cursor-pointer"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <p className="text-[11px] text-neutral-500 mt-1">
                            Size: {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E8E8E1] rounded-[3px]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="btn-tactile px-2.5 py-1.5 hover:bg-[#FAF9F7] cursor-pointer"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="tabular-nums px-3 text-[12px] font-normal">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="btn-tactile px-2.5 py-1.5 hover:bg-[#FAF9F7] cursor-pointer"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <span className="tabular-nums text-[13px] font-normal text-[#1C1D1D]">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer with NumberFlow rolling Subtotal */}
            {cart.length > 0 && (
              <div className="border-t border-[#E8E8E1] px-6 py-5 bg-white space-y-3">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="uppercase tracking-[0.18em] font-medium">Subtotal</span>
                  <span className="tabular-nums text-[16px] font-medium text-[#141413]">
                    {currency.symbol}
                    <NumberFlow
                      value={convertedSubtotal}
                      locales={currency.format === 'eu' ? 'de-DE' : 'en-US'}
                      format={numberFormat}
                    />
                  </span>
                </div>
                <p className="text-[11px] text-neutral-500">
                  Tax included. Shipping and discount codes calculated at checkout.
                </p>
                {checkoutError && (
                  <p className="text-[12px] text-[#C20000]">{checkoutError}</p>
                )}
                <button
                  type="button"
                  disabled={checkingOut}
                  onClick={handleCheckout}
                  className="btn-tactile w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px] hover:opacity-92 disabled:opacity-60 cursor-pointer"
                  style={{ backgroundColor: '#7C94B4' }}
                >
                  {checkingOut ? 'Redirecting to Checkout...' : 'Check Out'}
                </button>
                <Link
                  href="/cart"
                  onClick={closeCart}
                  className="block text-center text-[12px] underline underline-offset-4 text-neutral-600 hover:text-black pt-1"
                >
                  View full bag
                </Link>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
