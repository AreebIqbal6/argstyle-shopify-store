'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import NumberFlow from '@number-flow/react';
import {
  CheckCircle2,
  ChevronRight,
  Lock,
  Printer,
  ShieldCheck,
  ShoppingBag,
  Tag,
  Truck,
} from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '@/lib/context/store-context';
import { submitCheckoutOrderAction } from '@/app/actions';
import type { CartItem } from '@/lib/types';

interface ConfirmedOrder {
  orderNumber: string;
  createdAt: string;
  estimatedDelivery: string;
  email: string;
  customerName: string;
  fullAddress: string;
  shippingLabel: string;
  paymentLabel: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
}

const COUNTRIES = [
  'Denmark',
  'Pakistan',
  'United Kingdom',
  'Germany',
  'Sweden',
  'Norway',
  'Netherlands',
  'France',
  'United States',
  'United Arab Emirates',
  'Saudi Arabia',
] as const;

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, currency, formatPrice } = useStore();

  const [email, setEmail] = useState('');
  const [newsletterOptIn, setNewsletterOptIn] = useState(true);
  const [country, setCountry] = useState<string>('Denmark');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [orderNote, setOrderNote] = useState('');

  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank-transfer' | 'invoice'>('cod');

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const freeShippingThreshold = 150;
  const standardShippingEur = cartSubtotal >= freeShippingThreshold ? 0 : 9.9;
  const expressShippingEur = 19.9;
  const shippingEur = shippingMethod === 'express' ? expressShippingEur : standardShippingEur;
  const discountEur = appliedPromo === 'WELCOME10' ? cartSubtotal * 0.1 : 0;
  const totalEur = Math.max(0, cartSubtotal - discountEur + shippingEur);

  const convertedTotal = Number(
    (totalEur * currency.rate).toFixed(currency.code === 'PKR' ? 0 : 2)
  );
  const numberFormat = {
    minimumFractionDigits: currency.code === 'PKR' ? 0 : 2,
    maximumFractionDigits: currency.code === 'PKR' ? 0 : 2,
  };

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
      const res = await submitCheckoutOrderAction({
        email,
        firstName,
        lastName,
        address,
        apartment,
        postalCode,
        city,
        country,
        phone,
        shippingMethod,
        paymentMethod,
        promoCode: appliedPromo || undefined,
        orderNote,
        items: cart.map((item) => ({
          title: item.title,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
          variantId: item.variantId,
        })),
      });

      if (!res.success || !res.orderNumber) {
        setFormError(res.error || 'Please review your checkout details and try again.');
        return;
      }

      const paymentLabels: Record<typeof paymentMethod, string> = {
        cod: 'Cash on Delivery (Pay upon arrival)',
        'bank-transfer': 'Direct Bank Transfer (IBAN / Wire)',
        invoice: 'ARG Style Client Invoice (Net 14)',
      };

      setConfirmed({
        orderNumber: res.orderNumber,
        createdAt: res.createdAt || '',
        estimatedDelivery: res.estimatedDelivery || '4–6 business days',
        email: email.trim(),
        customerName: `${firstName.trim()} ${lastName.trim()}`,
        fullAddress: [address.trim(), apartment.trim(), `${postalCode.trim()} ${city.trim()}`, country]
          .filter(Boolean)
          .join(', '),
        shippingLabel:
          shippingMethod === 'express'
            ? 'Express Tracked Courier (2–3 business days)'
            : 'Standard Tracked Delivery (4–6 business days)',
        paymentLabel: paymentLabels[paymentMethod],
        items: [...cart],
        subtotal: cartSubtotal,
        discount: discountEur,
        shippingCost: shippingEur,
        total: totalEur,
      });

      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      toast.success(`Order ${res.orderNumber} confirmed`);
    } catch {
      setFormError('Connection error while placing your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // 1. Confirmed Order Receipt View
  if (confirmed) {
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
                    Order Confirmed • {confirmed.createdAt}
                  </p>
                  <h1 className="text-[24px] sm:text-[28px] font-semibold uppercase tracking-[0.06em] text-[#141413] mt-1">
                    Thank you, {confirmed.customerName}
                  </h1>
                  <p className="text-[13px] text-neutral-600 mt-1">
                    Order reference{' '}
                    <strong className="font-semibold text-[#141413]">
                      {confirmed.orderNumber}
                    </strong>{' '}
                    has been confirmed for <span className="text-[#141413]">{confirmed.email}</span>.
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
                  Shipping Address
                </p>
                <p className="text-[#141413] leading-relaxed">{confirmed.fullAddress}</p>
                <p className="text-neutral-500 text-[12px]">
                  {confirmed.shippingLabel} · Est. {confirmed.estimatedDelivery}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                  Payment Method
                </p>
                <p className="text-[#141413]">{confirmed.paymentLabel}</p>
                <p className="text-neutral-500 text-[12px]">
                  Questions? Contact support@argstyle.com with reference {confirmed.orderNumber}.
                </p>
              </div>
            </div>

            <div className="border-t border-[#E8E8E1] pt-6 space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                Items Ordered
              </p>
              <ul className="divide-y divide-[#E8E8E1]">
                {confirmed.items.map((item) => (
                  <li key={item.key} className="py-3.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        width={64}
                        height={76}
                        className="w-14 h-16 object-cover rounded-[3px] bg-white border border-[#E8E8E1]"
                      />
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
                  <span className="tabular-nums">{formatPrice(confirmed.subtotal)}</span>
                </div>
                {confirmed.discount > 0 && (
                  <div className="flex justify-between text-[#2E7D4B]">
                    <span>Discount (WELCOME10)</span>
                    <span className="tabular-nums">-{formatPrice(confirmed.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span className="tabular-nums">
                    {confirmed.shippingCost === 0 ? 'Complimentary' : formatPrice(confirmed.shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between text-[16px] font-semibold text-[#141413] pt-2 border-t border-[#E8E8E1]">
                  <span>Total (VAT included)</span>
                  <span className="tabular-nums">{formatPrice(confirmed.total)}</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/collections/autumn-winter-26"
                className="btn-tactile inline-flex items-center justify-center px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px]"
                style={{ backgroundColor: '#7C94B4' }}
              >
                Continue Shopping
              </Link>
              <Link
                href="/"
                className="btn-tactile inline-flex items-center justify-center px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#141413] border border-[#E8E8E1] bg-white rounded-[3px] hover:border-black"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 2. Empty Cart Guard
  if (cart.length === 0) {
    return (
      <div className="w-full bg-white py-20">
        <div className="max-w-[520px] mx-auto px-4 text-center space-y-5">
          <ShoppingBag size={40} strokeWidth={1.2} className="mx-auto text-neutral-400" />
          <h1 className="text-[24px] font-semibold uppercase tracking-[0.12em] text-[#141413]">
            Your Bag Is Empty
          </h1>
          <p className="text-[14px] font-light text-neutral-600">
            Add items from our organic childrenswear and lifestyle collections before checking out.
          </p>
          <Link
            href="/collections/autumn-winter-26"
            className="btn-tactile inline-block px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px]"
            style={{ backgroundColor: '#7C94B4' }}
          >
            Explore Autumn/Winter ’26
          </Link>
        </div>
      </div>
    );
  }

  // 3. Full Two-Column Scandinavian Checkout Experience
  return (
    <div className="w-full bg-white pb-20">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#E8E8E1] bg-[#FAF9F7]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10 py-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-neutral-500">
          <nav aria-label="Checkout steps" className="flex items-center gap-2">
            <Link href="/cart" className="hover:text-black transition-colors">
              Bag
            </Link>
            <ChevronRight size={13} />
            <span className="text-[#141413] font-semibold">Checkout</span>
            <ChevronRight size={13} />
            <span>Confirmation</span>
          </nav>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#141413]">
            <Lock size={12} />
            <span>Encrypted Checkout</span>
          </span>
        </div>
      </div>

      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-10 pt-10">
        <h1 className="text-[26px] sm:text-[30px] font-semibold uppercase tracking-[0.08em] text-[#141413] mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Customer, Delivery, Shipping & Payment Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-9">
            {/* Contact */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                  1. Contact Information
                </h2>
                <Link
                  href="/account"
                  className="text-[12px] underline underline-offset-4 text-neutral-600 hover:text-black"
                >
                  Have an account?
                </Link>
              </div>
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
                  placeholder="you@example.com"
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] text-[#141413] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>
              <label className="flex items-center gap-2.5 text-[12px] text-neutral-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newsletterOptIn}
                  onChange={(e) => setNewsletterOptIn(e.target.checked)}
                  className="accent-[#7C94B4] w-4 h-4"
                />
                <span>Email me order updates and seasonal collection previews</span>
              </label>
            </section>

            {/* Delivery Address */}
            <section className="space-y-4 pt-6 border-t border-[#E8E8E1]">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                2. Delivery Address
              </h2>

              <div>
                <label htmlFor="checkout-country" className="block text-[12px] text-neutral-600 mb-1.5">
                  Country / Region *
                </label>
                <select
                  id="checkout-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] bg-white text-[#141413] focus:outline-none focus:border-[#7C94B4]"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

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
                  Street address *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number and street name"
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>

              <div>
                <label htmlFor="checkout-apt" className="block text-[12px] text-neutral-600 mb-1.5">
                  Apartment, suite, etc. (optional)
                </label>
                <input
                  id="checkout-apt"
                  type="text"
                  value={apartment}
                  onChange={(e) => setApartment(e.target.value)}
                  placeholder="Apartment, floor, building"
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="checkout-zip" className="block text-[12px] text-neutral-600 mb-1.5">
                    Postal code *
                  </label>
                  <input
                    id="checkout-zip"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="Postal code"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-city" className="block text-[12px] text-neutral-600 mb-1.5">
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-[12px] text-neutral-600 mb-1.5">
                  Phone number (for courier updates)
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+45 / +92 ..."
                  className="w-full h-[46px] px-4 border border-[#E8E8E1] rounded-[3px] text-[14px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>
            </section>

            {/* Shipping Method */}
            <section className="space-y-3.5 pt-6 border-t border-[#E8E8E1]">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                3. Shipping Method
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
                        Standard Tracked Delivery
                      </p>
                      <p className="text-[12px] text-neutral-500">
                        4–6 business days · Complimentary over €150
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-[13px] font-medium text-[#141413]">
                    {standardShippingEur === 0 ? 'Free' : formatPrice(standardShippingEur)}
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
                        Express Tracked Courier
                      </p>
                      <p className="text-[12px] text-neutral-500">
                        Priority dispatch · 2–3 business days worldwide
                      </p>
                    </div>
                  </div>
                  <span className="tabular-nums text-[13px] font-medium text-[#141413]">
                    {formatPrice(expressShippingEur)}
                  </span>
                </label>
              </div>
            </section>

            {/* Payment Method */}
            <section className="space-y-3.5 pt-6 border-t border-[#E8E8E1]">
              <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] text-[#141413]">
                4. Payment Method
              </h2>

              <div className="space-y-2.5">
                {[
                  {
                    id: 'cod' as const,
                    title: 'Cash on Delivery (COD)',
                    desc: 'Pay in cash or via mobile terminal directly upon parcel arrival.',
                  },
                  {
                    id: 'bank-transfer' as const,
                    title: 'Direct Bank Transfer (IBAN / Wire)',
                    desc: 'Receive ARG Style banking details in your confirmation email.',
                  },
                  {
                    id: 'invoice' as const,
                    title: 'Client Invoice (Net 14)',
                    desc: 'Receive an itemized invoice with secure payment link upon dispatch.',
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
                    <div>
                      <p className="text-[13px] font-medium text-[#141413]">{opt.title}</p>
                      <p className="text-[12px] text-neutral-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </section>

            {/* Optional Note */}
            <section className="space-y-2 pt-2">
              <label htmlFor="checkout-note" className="block text-[12px] text-neutral-600">
                Gift message or delivery instructions (optional)
              </label>
              <textarea
                id="checkout-note"
                rows={2}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Include gift wrapping note or gate instructions..."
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
              {submitting ? 'Confirming Your Order...' : 'Complete Order'}
            </button>
          </form>

          {/* Right Column: Sticky Itemized Order Summary */}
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
                        className="w-full h-full object-cover"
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

            {/* Promo Code Box */}
            <form onSubmit={handleApplyPromo} className="pt-4 border-t border-[#E8E8E1] space-y-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Discount code (try WELCOME10)"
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

            {/* Totals Breakdown */}
            <div className="pt-4 border-t border-[#E8E8E1] space-y-2.5 text-[13px]">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountEur > 0 && (
                <div className="flex justify-between text-[#2E7D4B]">
                  <span>Discount (WELCOME10)</span>
                  <span className="tabular-nums">-{formatPrice(discountEur)}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-600">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shippingEur === 0 ? 'Complimentary' : formatPrice(shippingEur)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#E8E8E1]">
                <div>
                  <span className="text-[14px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                    Total
                  </span>
                  <span className="block text-[11px] text-neutral-500">Including VAT</span>
                </div>
                <span className="tabular-nums text-[20px] font-semibold text-[#141413]">
                  {currency.symbol}
                  <NumberFlow
                    value={convertedTotal}
                    locales={currency.format === 'eu' ? 'de-DE' : 'en-US'}
                    format={numberFormat}
                  />
                </span>
              </div>
            </div>

            {/* Trust Assurances */}
            <div className="pt-4 border-t border-[#E8E8E1] grid grid-cols-2 gap-3 text-[11px] text-neutral-600">
              <div className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#7C94B4] shrink-0" />
                <span>GOTS Certified Organic</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={15} className="text-[#7C94B4] shrink-0" />
                <span>30-Day Easy Returns</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
