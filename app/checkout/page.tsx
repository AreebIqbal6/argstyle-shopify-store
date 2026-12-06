'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import NumberFlow from '@number-flow/react';
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  Printer,
  ShoppingBag,
  Tag,
  Truck,
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '@/lib/context/store-context';
import { PAKISTAN_CITIES, PAKISTAN_PROVINCES } from '@/lib/data/navigation';
import type { OrderRecord, PakistanPaymentMethod } from '@/lib/types';

const FREE_SHIPPING_PKR = 5000;
const STANDARD_SHIPPING_PKR = 250;
const EXPRESS_SHIPPING_PKR = 450;

const BANK_DETAILS = {
  bankName: process.env.NEXT_PUBLIC_BANK_NAME || 'Meezan Bank / HBL (Configured by Client)',
  accountTitle: process.env.NEXT_PUBLIC_BANK_ACCOUNT_TITLE || 'ARG Style Pakistan',
  iban: process.env.NEXT_PUBLIC_BANK_IBAN || 'Will be confirmed on WhatsApp / Order Email',
  walletNumber: process.env.NEXT_PUBLIC_WALLET_NUMBER || '+92 314 591 0161',
};

const PAYMENT_LABELS: Record<PakistanPaymentMethod, string> = {
  cod: 'Cash on Delivery (COD)',
  jazzcash: 'JazzCash Mobile Wallet',
  easypaisa: 'Easypaisa Mobile Wallet',
  'bank-transfer': 'Raast / Direct Bank Transfer (IBAN)',
  card: 'Debit / Credit Card (Visa & Mastercard)',
};

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, formatPrice, user } = useStore();

  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [city, setCity] = useState<string>('Lahore');
  const [province, setProvince] = useState<string>('Punjab');
  const [postalCode, setPostalCode] = useState('');
  const [orderNote, setOrderNote] = useState('');

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PakistanPaymentMethod>('cod');
  const [paymentReference, setPaymentReference] = useState('');

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  // Auto-fill signed-in customer profile
  useEffect(() => {
    if (!user) return;
    if (!email) setEmail(user.email);
    if (!firstName && user.name) {
      const parts = user.name.split(' ');
      setFirstName(parts[0] || '');
      setLastName(parts.slice(1).join(' ') || '');
    }
    if (!phone && user.phone) setPhone(user.phone);
    if (!address && user.address) setAddress(user.address);
    if (user.city && PAKISTAN_CITIES.includes(user.city as (typeof PAKISTAN_CITIES)[number])) {
      setCity(user.city);
    }
  }, [user, email, firstName, phone, address]);

  const standardShippingPkr = cartSubtotal >= FREE_SHIPPING_PKR ? 0 : STANDARD_SHIPPING_PKR;
  const shippingPkr = shippingMethod === 'express' ? EXPRESS_SHIPPING_PKR : standardShippingPkr;
  const discountPkr = appliedPromo === 'WELCOME10' ? Math.round(cartSubtotal * 0.1) : 0;
  const totalPkr = Math.max(0, Math.round(cartSubtotal - discountPkr + shippingPkr));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'WELCOME10') {
      setAppliedPromo('WELCOME10');
      setPromoError(null);
      toast.success('WELCOME10 applied — 10% off your order');
    } else {
      setPromoError('Discount code not recognized. Try WELCOME10 for 10% off.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          firstName,
          lastName,
          phone,
          address,
          apartment,
          city,
          province,
          postalCode,
          shippingMethod,
          paymentMethod,
          paymentReference: paymentReference.trim() || undefined,
          promoCode: appliedPromo || undefined,
          orderNote,
          items: cart.map((item) => ({
            title: item.title,
            handle: item.handle,
            size: item.size,
            quantity: item.quantity,
            price: item.price,
            image: item.image,
            variantId: item.variantId,
          })),
        }),
      });

      const data = (await res.json()) as {
        order?: OrderRecord;
        paymentRedirectUrl?: string | null;
        error?: string;
      };

      if (!res.ok || !data.order) {
        setFormError(data.error || 'Please review your delivery details and try again.');
        return;
      }

      clearCart();

      if (data.paymentRedirectUrl) {
        window.location.href = data.paymentRedirectUrl;
        return;
      }

      setConfirmedOrder(data.order);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast.success(`Order ${data.order.orderNumber} placed successfully`);
    } catch {
      setFormError('Connection error while placing your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // 1. Confirmed Order Receipt View
  if (confirmedOrder) {
    const formattedDate = new Date(confirmedOrder.createdAt).toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

    return (
      <div className="w-full bg-white py-14 sm:py-20">
        <div className="max-w-[780px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border border-[#E8E8E1] rounded-[6px] p-7 sm:p-10 bg-[#FAF9F7] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E8E1]">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  size={36}
                  strokeWidth={1.5}
                  className="text-[#2E7D4B] shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500">
                    Order Received · {formattedDate}
                  </p>
                  <h1 className="text-[24px] sm:text-[28px] font-semibold uppercase tracking-[0.06em] text-[#141413] mt-1">
                    Thank you, {confirmedOrder.customer.firstName} {confirmedOrder.customer.lastName}
                  </h1>
                  <p className="text-[13px] text-neutral-600 mt-1">
                    Order reference{' '}
                    <strong className="font-semibold text-[#141413]">
                      {confirmedOrder.orderNumber}
                    </strong>{' '}
                    is saved in our Pakistan dispatch system for{' '}
                    <span className="text-[#141413]">{confirmedOrder.customer.phone}</span>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-tactile inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#E8E8E1] bg-white text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141413] rounded-[3px] hover:border-black cursor-pointer self-start"
              >
                <Printer size={14} />
                <span>Print Receipt</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-[13px]">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Delivery Address (Pakistan)
                </p>
                <p className="text-[#141413] leading-relaxed">
                  {[
                    confirmedOrder.customer.address,
                    confirmedOrder.customer.apartment,
                    confirmedOrder.customer.city,
                    confirmedOrder.customer.province,
                    'Pakistan',
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>
                <p className="text-neutral-500 text-[12px]">
                  Courier: {confirmedOrder.courier || 'TCS / PostEx'} · Est.{' '}
                  {confirmedOrder.shippingMethod === 'express' ? '1–2 working days' : '2–4 working days'}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Payment Method
                </p>
                <p className="text-[#141413]">{PAYMENT_LABELS[confirmedOrder.paymentMethod]}</p>
                {confirmedOrder.paymentReference && (
                  <p className="text-[12px] text-neutral-600">
                    Reference / TID: <strong>{confirmedOrder.paymentReference}</strong>
                  </p>
                )}
                <p className="text-neutral-500 text-[12px]">
                  Need help? WhatsApp +92 314 591 0161 with reference {confirmedOrder.orderNumber}.
                </p>
              </div>
            </div>

            <div className="border-t border-[#E8E8E1] pt-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                Items Ordered
              </p>
              <ul className="divide-y divide-[#E8E8E1]">
                {confirmedOrder.items.map((item, idx) => (
                  <li key={`${item.title}-${idx}`} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          width={64}
                          height={76}
                          className="w-14 h-16 object-cover object-top rounded-[3px] bg-white border border-[#E8E8E1]"
                        />
                      )}
                      <div>
                        <p className="text-[13px] font-normal text-[#141413]">{item.title}</p>
                        <p className="text-[11px] text-neutral-500 mt-0.5">
                          Size: {item.size} · Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="tabular-nums text-[13px] text-[#141413]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[#E8E8E1] pt-4 space-y-2 text-[13px]">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{formatPrice(confirmedOrder.subtotalPkr)}</span>
                </div>
                {confirmedOrder.discountPkr > 0 && (
                  <div className="flex justify-between text-[#2E7D4B]">
                    <span>Discount ({confirmedOrder.promoCode})</span>
                    <span className="tabular-nums">-{formatPrice(confirmedOrder.discountPkr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Delivery (Pakistan)</span>
                  <span className="tabular-nums">
                    {confirmedOrder.shippingPkr === 0
                      ? 'Free'
                      : formatPrice(confirmedOrder.shippingPkr)}
                  </span>
                </div>
                <div className="flex justify-between text-[16px] font-semibold text-[#141413] pt-2 border-t border-[#E8E8E1]">
                  <span>Total (PKR)</span>
                  <span className="tabular-nums">{formatPrice(confirmedOrder.totalPkr)}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/track-order?orderNumber=${encodeURIComponent(confirmedOrder.orderNumber)}`}
                className="btn-tactile inline-flex items-center justify-center px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px]"
                style={{ backgroundColor: '#7C94B4' }}
              >
                Track Your Order
              </Link>
              <Link
                href="/collections/new-in"
                className="btn-tactile inline-flex items-center justify-center px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#141413] border border-[#E8E8E1] bg-white rounded-[3px] hover:border-black"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Empty Bag Guard
  if (cart.length === 0) {
    return (
      <div className="w-full bg-white py-20">
        <div className="max-w-[520px] mx-auto px-4 text-center space-y-5">
          <ShoppingBag size={40} strokeWidth={1.2} className="mx-auto text-neutral-400" />
          <h1 className="text-[24px] font-semibold uppercase tracking-[0.12em] text-[#141413]">
            Your Bag Is Empty
          </h1>
          <p className="text-[14px] font-light text-neutral-600">
            Browse our latest men’s, women’s, and youth arrivals priced in Pakistani Rupees.
          </p>
          <Link
            href="/collections/new-in"
            className="btn-tactile inline-block px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px]"
            style={{ backgroundColor: '#7C94B4' }}
          >
            Shop New Arrivals
          </Link>
        </div>
      </div>
    );
  }

  // 3. Full Pakistan-Only PKR Checkout
  return (
    <div className="w-full bg-white pb-20">
      <div className="border-b border-[#E8E8E1] bg-[#FAF9F7]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          <nav aria-label="Checkout steps" className="flex items-center gap-2">
            <Link href="/cart" className="hover:text-black transition-colors">
              Bag
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#141413] font-semibold">Checkout (Pakistan)</span>
            <ChevronRight size={13} />
            <span>Confirmation</span>
          </nav>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#141413]">
            <Lock size={12} />
            <span>PKR Checkout</span>
          </span>
        </div>
      </div>

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        <h1 className="text-[26px] sm:text-[30px] font-semibold uppercase tracking-[0.08em] text-[#141413] mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-9">
            {/* Contact */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                  1. Contact Details
                </h2>
                {!user && (
                  <Link
                    href="/account"
                    className="text-[12px] underline underline-offset-4 text-neutral-600 hover:text-black"
                  >
                    Sign in for faster checkout
                  </Link>
                )}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-email" className="block text-[12px] text-neutral-600 mb-1.5">
                    Email address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-phone" className="block text-[12px] text-neutral-600 mb-1.5">
                    Mobile / WhatsApp (Pakistan) *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
              </div>
            </section>

            {/* Pakistan Delivery Address */}
            <section className="space-y-4 pt-6 border-t border-[#E8E8E1]">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                2. Delivery Address (Pakistan Only)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-first" className="block text-[12px] text-neutral-600 mb-1.5">
                    First name *
                  </label>
                  <input
                    id="checkout-first"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-last" className="block text-[12px] text-neutral-600 mb-1.5">
                    Last name *
                  </label>
                  <input
                    id="checkout-last"
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-[12px] text-neutral-600 mb-1.5">
                  House / Flat, Street &amp; Area / Sector *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. House 14-B, Street 6, DHA Phase 5"
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>

              <div>
                <label htmlFor="checkout-apt" className="block text-[12px] text-neutral-600 mb-1.5">
                  Nearby landmark / Apartment (optional)
                </label>
                <input
                  id="checkout-apt"
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="Nearest landmark for courier"
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="checkout-city" className="block text-[12px] text-neutral-600 mb-1.5">
                    City *
                  </label>
                  <select
                    id="checkout-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full h-[46px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[14px] bg-white focus:outline-none focus:border-[#7C94B4]"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="checkout-province" className="block text-[12px] text-neutral-600 mb-1.5">
                    Province *
                  </label>
                  <select
                    id="checkout-province"
                    value={province}
                    onChange={(e) => setProvince(e.target.value)}
                    className="w-full h-[46px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[14px] bg-white focus:outline-none focus:border-[#7C94B4]"
                  >
                    {PAKISTAN_PROVINCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="checkout-zip" className="block text-[12px] text-neutral-600 mb-1.5">
                    Postal Code (optional)
                  </label>
                  <input
                    id="checkout-zip"
                    type="text"
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="e.g. 54000"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
              </div>
            </section>

            {/* Pakistan Delivery Speed */}
            <section className="space-y-3.5 pt-6 border-t border-[#E8E8E1]">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                3. Courier Delivery (Pakistan)
              </h2>

              <div className="space-y-2.5">
                <label
                  className={`flex items-center justify-between gap-4 p-4 border rounded-[4px] cursor-pointer transition-colors ${
                    shippingMethod === 'standard'
                      ? 'border-[#7C94B4] bg-[#FAF9F7]'
                      : 'border-[#E8E8E1] bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                      className="accent-[#7C94B4]"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#141413]">
                        Standard Tracked Courier (PostEx / Leopards)
                      </p>
                      <p className="text-[12px] text-neutral-500">
                        2–4 working days across Pakistan · FREE over Rs. 5,000
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-[13px] font-medium text-[#141413]">
                    {standardShippingPkr === 0 ? 'Free' : formatPrice(standardShippingPkr)}
                  </span>
                </label>

                <label
                  className={`flex items-center justify-between gap-4 p-4 border rounded-[4px] cursor-pointer transition-colors ${
                    shippingMethod === 'express'
                      ? 'border-[#7C94B4] bg-[#FAF9F7]'
                      : 'border-[#E8E8E1] bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                      className="accent-[#7C94B4]"
                    />
                    <div>
                      <p className="text-[13px] font-medium text-[#141413]">
                        Express Overnight Courier (TCS Express)
                      </p>
                      <p className="text-[12px] text-neutral-500">
                        1–2 working days across major Pakistani cities
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-[13px] font-medium text-[#141413]">
                    {formatPrice(EXPRESS_SHIPPING_PKR)}
                  </span>
                </label>
              </div>
            </section>

            {/* Pakistan-Only Payment Methods */}
            <section className="space-y-3.5 pt-6 border-t border-[#E8E8E1]">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                4. Payment Method (PKR)
              </h2>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'cod' as const,
                    title: 'Cash on Delivery (COD)',
                    desc: 'Pay in cash directly to the TCS / Leopards / PostEx rider upon delivery.',
                  },
                  {
                    id: 'jazzcash' as const,
                    title: 'JazzCash Mobile Wallet',
                    desc: `Send Rs. ${totalPkr.toLocaleString('en-PK')} to ARG Style JazzCash (${BANK_DETAILS.walletNumber}) and enter your TID below.`,
                  },
                  {
                    id: 'easypaisa' as const,
                    title: 'Easypaisa Mobile Wallet',
                    desc: `Send Rs. ${totalPkr.toLocaleString('en-PK')} to ARG Style Easypaisa (${BANK_DETAILS.walletNumber}) and enter your TID below.`,
                  },
                  {
                    id: 'bank-transfer' as const,
                    title: 'Raast / Direct Bank Transfer (IBAN)',
                    desc: `${BANK_DETAILS.bankName} · Title: ${BANK_DETAILS.accountTitle} · IBAN: ${BANK_DETAILS.iban}`,
                  },
                  {
                    id: 'card' as const,
                    title: 'Debit / Credit Card (Visa & Mastercard — Safepay Pakistan)',
                    desc: 'Pay securely in PKR with any Pakistani Visa or Mastercard via Safepay.',
                  },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className={`flex items-start gap-3 p-4 border rounded-[4px] cursor-pointer transition-colors ${
                      paymentMethod === opt.id
                        ? 'border-[#7C94B4] bg-[#FAF9F7]'
                        : 'border-[#E8E8E1] bg-white hover:border-neutral-400'
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === opt.id}
                      onChange={() => setPaymentMethod(opt.id)}
                      className="accent-[#7C94B4] mt-1"
                    />
                    <div className="space-y-1 flex-1">
                      <p className="text-[13px] font-medium text-[#141413]">{opt.title}</p>
                      <p className="text-[12px] text-neutral-500">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>

              {(paymentMethod === 'jazzcash' ||
                paymentMethod === 'easypaisa' ||
                paymentMethod === 'bank-transfer') && (
                <div className="p-4 rounded-[4px] bg-[#FAF9F7] border border-[#E8E8E1] space-y-2">
                  <label
                    htmlFor="payment-ref"
                    className="block text-[12px] font-medium text-[#141413]"
                  >
                    Transaction Reference / TID (optional — or share via WhatsApp after ordering)
                  </label>
                  <input
                    id="payment-ref"
                    type="text"
                    value={paymentReference}
                    onChange={(e) => setPaymentReference(e.target.value)}
                    placeholder="e.g. TID 1048293482"
                    className="w-full h-[42px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
              )}
            </section>

            {/* Optional Note */}
            <section className="space-y-2 pt-2">
              <label htmlFor="checkout-note" className="block text-[12px] text-neutral-600">
                Delivery note / special instructions (optional)
              </label>
              <textarea
                id="checkout-note"
                rows={2}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="e.g. Call 15 minutes before arrival..."
                className="w-full p-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
              />
            </section>

            {formError && (
              <div
                role="alert"
                className="p-3.5 rounded-[3px] bg-red-50 border border-red-200 text-[13px] text-[#C20000]"
              >
                {formError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-tactile w-full h-[52px] text-[12px] font-semibold uppercase tracking-[0.26em] text-white rounded-[3px] hover:opacity-92 disabled:opacity-60 cursor-pointer"
              style={{ backgroundColor: '#7C94B4' }}
            >
              {submitting
                ? 'Placing Your Order...'
                : `Complete Order · ${formatPrice(totalPkr)}`}
            </button>
          </form>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-28 border border-[#E8E8E1] rounded-[6px] bg-[#FAF9F7] p-6 sm:p-7 space-y-6">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
              Order Summary ({cart.reduce((sum, i) => sum + i.quantity, 0)})
            </h2>

            <ul className="divide-y divide-[#E8E8E1] max-h-[340px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.key} className="py-3.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="relative w-16 h-20 rounded-[4px] bg-white border border-[#E8E8E1] shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={64}
                        height={80}
                        className="w-full h-full object-cover object-top"
                      />
                      <span className="tabular-nums absolute top-1 right-1 w-5 h-5 rounded-full bg-[#141413] text-white text-[10px] font-semibold flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-normal text-[#141413] line-clamp-2 leading-snug">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-neutral-500 mt-1">Size: {item.size}</p>
                    </div>
                  </div>
                  <span className="tabular-nums text-[13px] font-normal text-[#141413] shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <form onSubmit={handleApplyPromo} className="pt-4 border-t border-[#E8E8E1] space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try WELCOME10)"
                  aria-label="Discount code"
                  className="flex-1 h-[42px] px-3.5 border border-[#E8E8E1] bg-white rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                />
                <button
                  type="submit"
                  className="btn-tactile px-4 h-[42px] border border-[#141413] bg-[#141413] text-white text-[11px] font-semibold uppercase tracking-[0.18em] rounded-[3px] cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {appliedPromo && (
                <p className="flex items-center gap-1.5 text-[12px] text-[#2E7D4B]">
                  <Tag size={13} />
                  <span>{appliedPromo} active (10% off)</span>
                </p>
              )}
              {promoError && <p className="text-[12px] text-[#C20000]">{promoError}</p>}
            </form>

            <div className="pt-4 border-t border-[#E8E8E1] space-y-2.5 text-[13px]">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountPkr > 0 && (
                <div className="flex justify-between text-[#2E7D4B]">
                  <span>Discount (WELCOME10)</span>
                  <span className="tabular-nums">-{formatPrice(discountPkr)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>Courier Delivery</span>
                <span className="tabular-nums">
                  {shippingPkr === 0 ? 'Free' : formatPrice(shippingPkr)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#E8E8E1]">
                <div>
                  <span className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    Total
                  </span>
                  <span className="block text-[11px] text-neutral-500">PKR · All taxes included</span>
                </div>
                <span className="tabular-nums text-[20px] font-semibold text-[#141413]">
                  Rs.{' '}
                  <NumberFlow
                    value={totalPkr}
                    locales="en-PK"
                    format={{ minimumFractionDigits: 0, maximumFractionDigits: 0 }}
                  />
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E8E1] flex items-center gap-2 text-[11px] text-neutral-600">
              <Truck size={15} className="text-[#7C94B4] shrink-0" />
              <span>Dispatched nationwide via TCS, Leopards &amp; PostEx · 14-day easy exchange</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
