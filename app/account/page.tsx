'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LogOut, Package, ShieldCheck, User as UserIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '@/lib/context/store-context';
import { PAKISTAN_CITIES } from '@/lib/data/navigation';
import type { OrderRecord, PublicUser } from '@/lib/types';

export default function AccountPage() {
  const { user, authLoading, setUser, formatPrice } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // Auth form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState<string>('Lahore');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Authenticated customer orders & profile state
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [profilePhone, setProfilePhone] = useState('');
  const [profileCity, setProfileCity] = useState('Lahore');
  const [profileAddress, setProfileAddress] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!user) {
      setOrders([]);
      return;
    }
    setProfilePhone(user.phone || '');
    setProfileCity(user.city || 'Lahore');
    setProfileAddress(user.address || '');

    setLoadingOrders(true);
    fetch('/api/orders', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : { orders: [] }))
      .then((d: { orders?: OrderRecord[] }) => setOrders(d.orders || []))
      .catch(() => setOrders([]))
      .finally(() => setLoadingOrders(false));
  }, [user]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const endpoint = mode === 'register' ? '/api/auth/register' : '/api/auth/login';
      const payload =
        mode === 'register' ? { name, email, password, phone, city } : { email, password };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as { user?: PublicUser; error?: string };
      if (!res.ok || !data.user) {
        setError(data.error || 'Authentication failed.');
        return;
      }

      setUser(data.user);
      setPassword('');
      toast.success(
        mode === 'register'
          ? `Welcome to ARG Style, ${data.user.name}`
          : `Signed in as ${data.user.name}`
      );
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const res = await fetch('/api/auth/me', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: profilePhone,
          city: profileCity,
          address: profileAddress,
        }),
      });
      const data = (await res.json()) as { user?: PublicUser; error?: string };
      if (!res.ok || !data.user) {
        toast.error(data.error || 'Could not save address');
        return;
      }
      setUser(data.user);
      toast.success('Delivery profile updated');
    } finally {
      setSavingProfile(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setOrders([]);
    toast.success('You have been signed out');
  };

  if (authLoading) {
    return (
      <div className="max-w-[540px] mx-auto px-6 py-24 text-center text-[13px] text-neutral-500">
        Verifying session...
      </div>
    );
  }

  // Signed-In Customer Dashboard
  if (user) {
    return (
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-10 bg-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E8E1]">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7C94B4]">
              {user.role === 'admin' ? 'Store Owner Account' : 'ARG Style Member'}
            </p>
            <h1 className="text-[26px] font-semibold uppercase tracking-[0.06em] text-[#141413] mt-1">
              Welcome, {user.name}
            </h1>
            <p className="text-[13px] text-neutral-600 mt-0.5">{user.email}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {user.role === 'admin' && (
              <Link
                href="/admin"
                className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px]"
                style={{ backgroundColor: '#7C94B4' }}
              >
                <ShieldCheck size={15} />
                <span>Open Store Admin</span>
              </Link>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 border border-[#E8E8E1] rounded-[3px] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#141413] hover:border-black cursor-pointer"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Live Persisted Order History */}
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-[14px] font-semibold uppercase tracking-[0.18em] text-[#141413] flex items-center gap-2">
                <Package size={16} className="text-[#7C94B4]" />
                <span>Your Orders ({orders.length})</span>
              </h2>
              <Link
                href="/track-order"
                className="text-[12px] underline underline-offset-4 text-neutral-600 hover:text-black"
              >
                Track any order
              </Link>
            </div>

            {loadingOrders ? (
              <p className="text-[13px] text-neutral-500 py-8">Loading your orders...</p>
            ) : orders.length === 0 ? (
              <div className="border border-[#E8E8E1] rounded-[6px] p-8 text-center bg-[#FAF9F7] space-y-4">
                <p className="text-[14px] text-neutral-600">
                  You have not placed an order yet with this account.
                </p>
                <Link
                  href="/collections/new-in"
                  className="btn-tactile inline-block px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px]"
                  style={{ backgroundColor: '#7C94B4' }}
                >
                  Shop New Arrivals
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="border border-[#E8E8E1] rounded-[6px] p-5 sm:p-6 bg-white space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E8E8E1]">
                      <div>
                        <p className="text-[14px] font-semibold text-[#141413]">
                          {order.orderNumber}
                        </p>
                        <p className="text-[11px] text-neutral-500">
                          {new Date(order.createdAt).toLocaleDateString('en-PK', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                          · {order.customer.city}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-[3px] bg-[#FAF9F7] border border-[#E8E8E1] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141413]">
                          {order.orderStatus}
                        </span>
                        <span className="tabular-nums text-[14px] font-semibold text-[#141413]">
                          {formatPrice(order.totalPkr)}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2 text-[13px]">
                      {order.items.map((item, i) => (
                        <li key={i} className="flex justify-between text-neutral-700">
                          <span>
                            {item.title} (Size {item.size} × {item.quantity})
                          </span>
                          <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
                        </li>
                      ))}
                    </ul>

                    {order.trackingNumber && (
                      <p className="text-[12px] text-[#2E7D4B] pt-2 border-t border-[#E8E8E1]">
                        Courier: <strong>{order.courier}</strong> · Tracking #:{' '}
                        <strong>{order.trackingNumber}</strong>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Saved Pakistan Delivery Profile */}
          <div className="lg:col-span-4 border border-[#E8E8E1] rounded-[6px] bg-[#FAF9F7] p-6 space-y-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#141413] flex items-center gap-2">
              <UserIcon size={15} className="text-[#7C94B4]" />
              <span>Saved Pakistan Address</span>
            </h2>

            <form onSubmit={handleSaveProfile} className="space-y-3.5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-neutral-600 mb-1">
                  Mobile / WhatsApp
                </label>
                <input
                  type="tel"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full h-[42px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-neutral-600 mb-1">
                  City (Pakistan)
                </label>
                <select
                  value={profileCity}
                  onChange={(e) => setProfileCity(e.target.value)}
                  className="w-full h-[42px] px-3 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-neutral-600 mb-1">
                  Default Street Address
                </label>
                <textarea
                  rows={2}
                  value={profileAddress}
                  onChange={(e) => setProfileAddress(e.target.value)}
                  placeholder="House, Street, Area"
                  className="w-full p-3 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>
              <button
                type="submit"
                disabled={savingProfile}
                className="btn-tactile w-full h-[42px] text-[11px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px] cursor-pointer"
                style={{ backgroundColor: '#7C94B4' }}
              >
                {savingProfile ? 'Saving...' : 'Save Address'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Signed-Out Real Login / Register Screen
  return (
    <div className="max-w-[460px] mx-auto px-6 py-16 bg-white">
      <div className="text-center mb-8">
        <h1 className="text-[26px] font-semibold uppercase tracking-[0.12em] text-black">
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </h1>
        <p className="text-[13px] font-light text-neutral-600 mt-2">
          {mode === 'login'
            ? 'Sign in to view your ARG Style Pakistan orders and saved delivery address.'
            : 'Create your ARG Style Pakistan account for faster checkout and live order tracking.'}
        </p>
      </div>

      <form onSubmit={handleAuthSubmit} className="space-y-4">
        {mode === 'register' && (
          <>
            <div>
              <label htmlFor="auth-name" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                Full Name *
              </label>
              <input
                id="auth-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="auth-phone" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                  Mobile (Pakistan)
                </label>
                <input
                  id="auth-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                />
              </div>
              <div>
                <label htmlFor="auth-city" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                  City
                </label>
                <select
                  id="auth-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-[44px] px-3 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </>
        )}

        <div>
          <label htmlFor="auth-email" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
            Email *
          </label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
          />
        </div>

        <div>
          <label htmlFor="auth-password" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
            Password *
          </label>
          <input
            id="auth-password"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
          />
        </div>

        {error && (
          <div role="alert" className="p-3 rounded-[3px] bg-red-50 border border-red-200 text-[12px] text-[#C20000]">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="btn-tactile w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.26em] text-white rounded-[3px] hover:opacity-92 disabled:opacity-60 cursor-pointer mt-2"
          style={{ backgroundColor: '#7C94B4' }}
        >
          {submitting ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>

        <div className="pt-4 text-center text-[13px] font-light text-neutral-600">
          {mode === 'login' ? (
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className="underline underline-offset-4 hover:text-black cursor-pointer"
            >
              New to ARG Style? Create an account
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className="underline underline-offset-4 hover:text-black cursor-pointer"
            >
              Already have an account? Sign in
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
