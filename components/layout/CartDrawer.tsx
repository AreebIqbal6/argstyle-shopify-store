'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { checkoutAction } from '@/app/actions';

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    formatPrice,
  } = useStore();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  if (!isCartOpen) return null;

  const freeShippingThreshold = 150;
  const remaining = Math.max(0, freeShippingThreshold - cartSubtotal);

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
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/55 transition-opacity"
        onClick={closeCart}
      />

      <aside
        role="dialog"
        aria-label="Shopping Cart"
        className="relative z-10 w-full max-w-[420px] h-full bg-white text-black flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#E8E8E1]">
          <h2 className="text-[16px] font-medium uppercase tracking-[0.2em]">Cart</h2>
          <button
            type="button"
            onClick={() => {
              setOrderRef(null);
              closeCart();
            }}
            aria-label="Close cart"
            className="p-1.5 text-black hover:opacity-60 cursor-pointer"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        {/* Free shipping progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#FAFAFA] border-b border-[#E8E8E1] text-[12px] text-center">
            {remaining === 0 ? (
              <span className="text-[#2E7D4B] font-medium">
                You have unlocked FREE shipping!
              </span>
            ) : (
              <span>
                Add <strong>{formatPrice(remaining)}</strong> more for free shipping
              </span>
            )}
            <div className="w-full h-1 bg-[#E8E8E1] rounded-full mt-2 overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${Math.min(100, (cartSubtotal / freeShippingThreshold) * 100)}%`,
                  backgroundColor: '#7C94B4',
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
                Reference <strong>{orderRef}</strong> has been created. Once live Shopify
                Admin products are synced, checkout automatically routes directly to Shopify
                Payments.
              </p>
              <button
                type="button"
                onClick={() => {
                  setOrderRef(null);
                  closeCart();
                }}
                className="mt-2 px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px] cursor-pointer"
                style={{ backgroundColor: '#7C94B4' }}
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <ShoppingBag size={36} strokeWidth={1.2} className="mx-auto text-neutral-400" />
              <p className="text-[14px] font-light text-neutral-700">
                Your cart is currently empty.
              </p>
              <Link
                href="/collections/autumn-winter-26"
                onClick={closeCart}
                className="inline-block px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px]"
                style={{ backgroundColor: '#7C94B4' }}
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E8E8E1]">
              {cart.map((item) => (
                <li key={item.key} className="py-4 flex gap-4">
                  <Link
                    href={`/products/${item.handle}`}
                    onClick={closeCart}
                    className="w-20 h-24 bg-[#FAFAFA] shrink-0 overflow-hidden block"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.handle}`}
                          onClick={closeCart}
                          className="text-[13px] font-normal leading-snug hover:underline line-clamp-2"
                        >
                          {item.title}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.title}`}
                          className="text-neutral-400 hover:text-black p-0.5 cursor-pointer"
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
                          className="px-2.5 py-1 hover:bg-[#F5F5F5] cursor-pointer"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-[12px] font-normal">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 hover:bg-[#F5F5F5] cursor-pointer"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-[13px] font-normal text-[#1C1D1D]">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#E8E8E1] px-6 py-5 bg-white space-y-3">
            <div className="flex items-center justify-between text-[13px]">
              <span className="uppercase tracking-[0.18em] font-medium">Subtotal</span>
              <span className="text-[15px] font-medium">{formatPrice(cartSubtotal)}</span>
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
              className="w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.25em] text-white rounded-[3px] hover:opacity-90 transition-opacity disabled:opacity-60 cursor-pointer"
              style={{ backgroundColor: '#7C94B4' }}
            >
              {checkingOut ? 'Redirecting to Checkout...' : 'Check Out'}
            </button>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block text-center text-[12px] underline underline-offset-4 text-neutral-600 hover:text-black pt-1"
            >
              View full cart
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
