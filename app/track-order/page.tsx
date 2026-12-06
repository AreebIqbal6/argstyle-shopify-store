'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Package, Search, Truck } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';

interface TrackingData {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  customerName: string;
  city: string;
  province: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  courier: string;
  trackingNumber?: string | null;
  totalPkr: number;
  items: Array<{ title: string; size: string; quantity: number; price: number }>;
}

const STEPS = ['pending', 'confirmed', 'packed', 'dispatched', 'delivered'] as const;

function TrackOrderInner() {
  const params = useSearchParams();
  const { formatPrice } = useStore();
  const [orderNumber, setOrderNumber] = useState(params.get('orderNumber') || '');
  const [contact, setContact] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TrackingData | null>(null);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        `/api/orders/track?orderNumber=${encodeURIComponent(
          orderNumber.trim()
        )}&contact=${encodeURIComponent(contact.trim())}`,
        { cache: 'no-store' }
      );
      const data = (await res.json()) as { tracking?: TrackingData; error?: string };
      if (!res.ok || !data.tracking) {
        setError(data.error || 'Could not find that order.');
        return;
      }
      setResult(data.tracking);
    } catch {
      setError('Connection error while checking order status.');
    } finally {
      setLoading(false);
    }
  };

  const activeIdx = result ? STEPS.indexOf(result.orderStatus as (typeof STEPS)[number]) : -1;

  return (
    <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-16 space-y-10 bg-white">
      <div className="text-center space-y-2">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#7C94B4]">
          ARG Style Pakistan Delivery
        </p>
        <h1 className="text-[28px] sm:text-[32px] font-semibold uppercase tracking-[0.08em] text-[#141413]">
          Track Your Order
        </h1>
        <p className="text-[13px] font-light text-neutral-600">
          Enter your order number (e.g. ARG-123456) and the phone number or email used at checkout.
        </p>
      </div>

      <form
        onSubmit={handleTrack}
        className="border border-[#E8E8E1] rounded-[6px] p-6 sm:p-8 bg-[#FAF9F7] space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="track-order-id" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
              Order Number *
            </label>
            <input
              id="track-order-id"
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="ARG-123456"
              className="w-full h-[44px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
            />
          </div>
          <div>
            <label htmlFor="track-contact" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
              Phone Number or Email *
            </label>
            <input
              id="track-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="0300-1234567 or email"
              className="w-full h-[44px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
            />
          </div>
        </div>

        {error && (
          <p role="alert" className="text-[12px] text-[#C20000]">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="btn-tactile w-full h-[46px] inline-flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px] cursor-pointer"
          style={{ backgroundColor: '#7C94B4' }}
        >
          <Search size={15} />
          <span>{loading ? 'Checking Status...' : 'Track Order'}</span>
        </button>
      </form>

      {result && (
        <div className="border border-[#E8E8E1] rounded-[6px] p-6 sm:p-8 bg-white space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E8E8E1]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                Order Reference
              </p>
              <h2 className="text-[20px] font-semibold text-[#141413] mt-0.5">
                {result.orderNumber}
              </h2>
              <p className="text-[12px] text-neutral-600 mt-1">
                {result.customerName} · {result.city}, {result.province}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">Total</p>
              <p className="tabular-nums text-[18px] font-semibold text-[#141413]">
                {formatPrice(result.totalPkr)}
              </p>
              <p className="text-[11px] text-neutral-500 uppercase mt-0.5">
                {result.paymentMethod} · {result.paymentStatus}
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="grid grid-cols-5 gap-2 text-center">
            {STEPS.map((step, idx) => {
              const reached = activeIdx >= idx;
              return (
                <div key={step} className="space-y-1.5">
                  <div
                    className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center text-[11px] font-semibold ${
                      reached ? 'bg-[#2E7D4B] text-white' : 'bg-[#FAF9F7] text-neutral-400 border border-[#E8E8E1]'
                    }`}
                  >
                    {reached ? <CheckCircle2 size={14} /> : idx + 1}
                  </div>
                  <p
                    className={`text-[10px] uppercase tracking-[0.12em] ${
                      reached ? 'text-[#141413] font-semibold' : 'text-neutral-400'
                    }`}
                  >
                    {step}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-[4px] bg-[#FAF9F7] border border-[#E8E8E1] flex flex-wrap items-center justify-between gap-3 text-[13px]">
            <div className="flex items-center gap-2 text-[#141413]">
              <Truck size={16} className="text-[#7C94B4]" />
              <span>
                Courier: <strong>{result.courier}</strong>
              </span>
            </div>
            <div className="flex items-center gap-2 text-neutral-700">
              <Package size={15} className="text-[#7C94B4]" />
              <span>
                Tracking #:{' '}
                <strong>{result.trackingNumber || 'Assigned upon courier handover'}</strong>
              </span>
            </div>
          </div>

          <ul className="divide-y divide-[#E8E8E1] text-[13px]">
            {result.items.map((item, idx) => (
              <li key={idx} className="py-2.5 flex justify-between">
                <span>
                  {item.title} (Size {item.size} × {item.quantity})
                </span>
                <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[760px] mx-auto px-6 py-20 text-center text-[13px] text-neutral-500">
          Loading tracker...
        </div>
      }
    >
      <TrackOrderInner />
    </Suspense>
  );
}
