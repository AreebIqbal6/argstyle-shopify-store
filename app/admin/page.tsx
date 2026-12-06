'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { LogOut, MessageCircle, RefreshCw, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { useStore } from '@/lib/context/store-context';
import type {
  CourierPartner,
  OrderRecord,
  OrderStatus,
  PaymentStatus,
  PublicUser,
} from '@/lib/types';

const ORDER_STATUSES: OrderStatus[] = [
  'pending',
  'confirmed',
  'packed',
  'dispatched',
  'delivered',
  'cancelled',
];

const PAYMENT_STATUSES: PaymentStatus[] = ['cod-due', 'pending-verification', 'paid', 'failed'];

const COURIERS: CourierPartner[] = ['TCS', 'Leopards', 'PostEx', 'Trax', 'Self-Dispatch'];

function formatPakistanWhatsApp(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('92')) return digits;
  if (digits.startsWith('0')) return `92${digits.slice(1)}`;
  return `92${digits}`;
}

export default function AdminDashboardPage() {
  const { user, authLoading, setUser, formatPrice } = useStore();

  const [email, setEmail] = useState('admin@argstyle.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | OrderStatus>('all');
  const [savingOrder, setSavingOrder] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('/api/admin/orders', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { orders?: OrderRecord[] };
        setOrders(data.orders || []);
      }
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (user?.role === 'admin') {
      loadOrders();
    }
  }, [user, loadOrders]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError(null);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json()) as { user?: PublicUser; error?: string };
      if (!res.ok || !data.user) {
        setLoginError(data.error || 'Invalid credentials.');
        return;
      }
      if (data.user.role !== 'admin') {
        setLoginError('This account does not have store admin permissions.');
        return;
      }
      setUser(data.user);
      setPassword('');
      toast.success('Signed in to ARG Style Admin');
    } catch {
      setLoginError('Connection error. Please try again.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleUpdateOrder = async (
    orderNumber: string,
    patch: {
      orderStatus: OrderStatus;
      paymentStatus: PaymentStatus;
      courier: CourierPartner;
      trackingNumber: string;
    }
  ) => {
    setSavingOrder(orderNumber);
    try {
      const res = await fetch('/api/admin/orders', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber, ...patch }),
      });
      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (!res.ok || !data.order) {
        toast.error(data.error || 'Update failed');
        return;
      }
      setOrders((prev) =>
        prev.map((o) => (o.orderNumber === orderNumber ? data.order! : o))
      );
      toast.success(`Order ${orderNumber} updated`);
    } finally {
      setSavingOrder(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setUser(null);
    setOrders([]);
  };

  if (authLoading) {
    return (
      <div className="max-w-[540px] mx-auto px-6 py-24 text-center text-[13px] text-neutral-500">
        Checking admin authorization...
      </div>
    );
  }

  // Admin Login Gate
  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-[440px] mx-auto px-6 py-20 bg-white">
        <div className="text-center mb-8 space-y-2">
          <ShieldCheck size={34} className="mx-auto text-[#7C94B4]" strokeWidth={1.5} />
          <h1 className="text-[24px] font-semibold uppercase tracking-[0.1em] text-[#141413]">
            Store Owner Admin
          </h1>
          <p className="text-[13px] font-light text-neutral-600">
            Sign in with your ARG Style Pakistan admin credentials to manage incoming orders,
            payments, and TCS / Leopards / PostEx dispatch tracking.
          </p>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
              Admin Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-[44px] px-3.5 border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
            />
          </div>

          {loginError && (
            <div role="alert" className="p-3 rounded-[3px] bg-red-50 border border-red-200 text-[12px] text-[#C20000]">
              {loginError}
            </div>
          )}

          <button
            type="submit"
            disabled={loggingIn}
            className="btn-tactile w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px] cursor-pointer"
            style={{ backgroundColor: '#7C94B4' }}
          >
            {loggingIn ? 'Signing In...' : 'Sign In to Admin'}
          </button>
        </form>
      </div>
    );
  }

  const totalRevenuePkr = orders
    .filter((o) => o.orderStatus !== 'cancelled')
    .reduce((sum, o) => sum + o.totalPkr, 0);
  const pendingCount = orders.filter((o) => o.orderStatus === 'pending').length;
  const dispatchedCount = orders.filter(
    (o) => o.orderStatus === 'dispatched' || o.orderStatus === 'delivered'
  ).length;
  const visibleOrders =
    filterStatus === 'all' ? orders : orders.filter((o) => o.orderStatus === filterStatus);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 py-12 space-y-8 bg-white">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8E8E1]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7C94B4]">
            ARG Style Pakistan · Dispatch &amp; Payments Console
          </p>
          <h1 className="text-[26px] font-semibold uppercase tracking-[0.06em] text-[#141413] mt-1">
            Order Management Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadOrders}
            disabled={loadingOrders}
            className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 border border-[#E8E8E1] rounded-[3px] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141413] hover:border-black cursor-pointer"
          >
            <RefreshCw size={14} className={loadingOrders ? 'animate-spin' : ''} />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-tactile inline-flex items-center gap-2 px-4 py-2.5 border border-[#E8E8E1] rounded-[3px] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#141413] hover:border-black cursor-pointer"
          >
            <LogOut size={14} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 border border-[#E8E8E1] rounded-[6px] bg-[#FAF9F7]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">Total Orders</p>
          <p className="tabular-nums text-[26px] font-semibold text-[#141413] mt-1">
            {orders.length}
          </p>
        </div>
        <div className="p-5 border border-[#E8E8E1] rounded-[6px] bg-[#FAF9F7]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">Order Volume</p>
          <p className="tabular-nums text-[26px] font-semibold text-[#141413] mt-1">
            {formatPrice(totalRevenuePkr)}
          </p>
        </div>
        <div className="p-5 border border-[#E8E8E1] rounded-[6px] bg-[#FAF9F7]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">Needs Action</p>
          <p className="tabular-nums text-[26px] font-semibold text-[#7C94B4] mt-1">
            {pendingCount}
          </p>
        </div>
        <div className="p-5 border border-[#E8E8E1] rounded-[6px] bg-[#FAF9F7]">
          <p className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
            Dispatched / Delivered
          </p>
          <p className="tabular-nums text-[26px] font-semibold text-[#2E7D4B] mt-1">
            {dispatchedCount}
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {(['all', ...ORDER_STATUSES] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilterStatus(status)}
            className={`px-3.5 py-2 rounded-[3px] text-[11px] font-semibold uppercase tracking-[0.16em] border cursor-pointer ${
              filterStatus === status
                ? 'bg-[#141413] text-white border-[#141413]'
                : 'bg-white text-neutral-600 border-[#E8E8E1] hover:border-black'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {visibleOrders.length === 0 ? (
        <div className="border border-[#E8E8E1] rounded-[6px] p-12 text-center bg-[#FAF9F7] text-[14px] text-neutral-600">
          No orders in this filter yet. Place a test order at /checkout to see it appear live here.
        </div>
      ) : (
        <div className="space-y-5">
          {visibleOrders.map((order) => (
            <AdminOrderCard
              key={order.orderNumber}
              order={order}
              saving={savingOrder === order.orderNumber}
              formatPrice={formatPrice}
              onSave={handleUpdateOrder}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function AdminOrderCard({
  order,
  saving,
  formatPrice,
  onSave,
}: {
  order: OrderRecord;
  saving: boolean;
  formatPrice: (n: number) => string;
  onSave: (
    orderNumber: string,
    patch: {
      orderStatus: OrderStatus;
      paymentStatus: PaymentStatus;
      courier: CourierPartner;
      trackingNumber: string;
    }
  ) => Promise<void>;
}) {
  const [orderStatus, setOrderStatus] = useState<OrderStatus>(order.orderStatus);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatus>(order.paymentStatus);
  const [courier, setCourier] = useState<CourierPartner>(order.courier || 'TCS');
  const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || '');

  const waDigits = formatPakistanWhatsApp(order.customer.phone);
  const waText = encodeURIComponent(
    `Assalam-o-Alaikum ${order.customer.firstName}, thank you for your ARG Style order ${order.orderNumber} (Total: Rs. ${order.totalPkr.toLocaleString(
      'en-PK'
    )}). Please confirm your delivery address in ${order.customer.city} so we can dispatch your parcel.`
  );

  return (
    <div className="border border-[#E8E8E1] rounded-[6px] p-5 sm:p-6 bg-white space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-[#E8E8E1]">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-[16px] font-semibold text-[#141413]">{order.orderNumber}</h2>
            <span className="px-2 py-0.5 rounded-[3px] bg-[#FAF9F7] border border-[#E8E8E1] text-[10px] font-semibold uppercase tracking-[0.14em]">
              {order.paymentMethod}
            </span>
          </div>
          <p className="text-[12px] text-neutral-500 mt-1">
            {new Date(order.createdAt).toLocaleString('en-PK')} · {order.customer.firstName}{' '}
            {order.customer.lastName} ({order.customer.phone}) · {order.customer.email}
          </p>
          <p className="text-[12px] text-neutral-700 mt-1">
            <strong>Ship to:</strong> {order.customer.address}
            {order.customer.apartment ? `, ${order.customer.apartment}` : ''}, {order.customer.city},{' '}
            {order.customer.province}
          </p>
          {order.paymentReference && (
            <p className="text-[12px] text-[#2E7D4B] mt-1">
              <strong>Payment TID / Reference:</strong> {order.paymentReference}
            </p>
          )}
        </div>

        <div className="flex flex-col items-end gap-2">
          <p className="tabular-nums text-[18px] font-semibold text-[#141413]">
            {formatPrice(order.totalPkr)}
          </p>
          <a
            href={`https://wa.me/${waDigits}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#25D366]/15 text-[#14532D] text-[11px] font-semibold hover:bg-[#25D366]/25"
          >
            <MessageCircle size={13} />
            <span>WhatsApp Customer</span>
          </a>
        </div>
      </div>

      {/* Items */}
      <ul className="space-y-1.5 text-[13px]">
        {order.items.map((item, idx) => (
          <li key={idx} className="flex justify-between text-neutral-700">
            <span>
              {item.title} — Size <strong>{item.size}</strong> × {item.quantity}
            </span>
            <span className="tabular-nums">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>

      {/* Fulfillment & Payment Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 border-t border-[#E8E8E1] items-end">
        <div>
          <label className="block text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1">
            Order Status
          </label>
          <select
            value={orderStatus}
            onChange={(e) => setOrderStatus(e.target.value as OrderStatus)}
            className="w-full h-[38px] px-2.5 bg-[#FAF9F7] border border-[#E8E8E1] rounded-[3px] text-[12px]"
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1">
            Payment Status
          </label>
          <select
            value={paymentStatus}
            onChange={(e) => setPaymentStatus(e.target.value as PaymentStatus)}
            className="w-full h-[38px] px-2.5 bg-[#FAF9F7] border border-[#E8E8E1] rounded-[3px] text-[12px]"
          >
            {PAYMENT_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1">
            Courier (Pakistan)
          </label>
          <select
            value={courier}
            onChange={(e) => setCourier(e.target.value as CourierPartner)}
            className="w-full h-[38px] px-2.5 bg-[#FAF9F7] border border-[#E8E8E1] rounded-[3px] text-[12px]"
          >
            {COURIERS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[10px] uppercase tracking-[0.16em] text-neutral-500 mb-1">
            Tracking CN #
          </label>
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="e.g. TCS-7829104"
            className="w-full h-[38px] px-2.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[12px]"
          />
        </div>

        <button
          type="button"
          disabled={saving}
          onClick={() =>
            onSave(order.orderNumber, {
              orderStatus,
              paymentStatus,
              courier,
              trackingNumber,
            })
          }
          className="btn-tactile h-[38px] px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white rounded-[3px] cursor-pointer disabled:opacity-60"
          style={{ backgroundColor: '#7C94B4' }}
        >
          {saving ? 'Saving...' : 'Save Status'}
        </button>
      </div>
    </div>
  );
}
