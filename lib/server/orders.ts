import type { CourierPartner, OrderRecord, OrderStatus, PaymentStatus } from '@/lib/types';
import { readJsonStore, writeJsonStore } from '@/lib/server/storage';

const ORDER_INDEX_KEY = 'orders/_index.json';

export interface OrderIndexEntry {
  orderNumber: string;
  createdAt: string;
  userId?: string | null;
  email: string;
  phone: string;
  customerName: string;
  city: string;
  totalPkr: number;
  paymentMethod: OrderRecord['paymentMethod'];
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  courier?: CourierPartner;
  trackingNumber?: string | null;
}

function orderKey(orderNumber: string): string {
  const clean = orderNumber.replace(/[^A-Z0-9-]/gi, '').toUpperCase();
  return `orders/${clean}.json`;
}

function toIndexEntry(order: OrderRecord): OrderIndexEntry {
  return {
    orderNumber: order.orderNumber,
    createdAt: order.createdAt,
    userId: order.userId ?? null,
    email: order.customer.email.toLowerCase(),
    phone: order.customer.phone,
    customerName: `${order.customer.firstName} ${order.customer.lastName}`.trim(),
    city: order.customer.city,
    totalPkr: order.totalPkr,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
    orderStatus: order.orderStatus,
    courier: order.courier,
    trackingNumber: order.trackingNumber ?? null,
  };
}

export async function saveOrder(order: OrderRecord): Promise<void> {
  await writeJsonStore(orderKey(order.orderNumber), order);
  const index = (await readJsonStore<OrderIndexEntry[]>(ORDER_INDEX_KEY)) || [];
  const next = [
    toIndexEntry(order),
    ...index.filter((item) => item.orderNumber !== order.orderNumber),
  ].slice(0, 500);
  await writeJsonStore(ORDER_INDEX_KEY, next);
}

export async function getOrderByNumber(orderNumber: string): Promise<OrderRecord | null> {
  return readJsonStore<OrderRecord>(orderKey(orderNumber));
}

export async function listOrderIndex(): Promise<OrderIndexEntry[]> {
  return (await readJsonStore<OrderIndexEntry[]>(ORDER_INDEX_KEY)) || [];
}

export async function listAllOrders(): Promise<OrderRecord[]> {
  const index = await listOrderIndex();
  const loaded = await Promise.all(index.map((entry) => getOrderByNumber(entry.orderNumber)));
  return loaded.filter((o): o is OrderRecord => Boolean(o));
}

export async function listOrdersForUser(userId: string, email: string): Promise<OrderRecord[]> {
  const normalized = email.trim().toLowerCase();
  const index = await listOrderIndex();
  const mine = index.filter(
    (entry) => (userId && entry.userId === userId) || entry.email.toLowerCase() === normalized
  );
  const loaded = await Promise.all(mine.map((entry) => getOrderByNumber(entry.orderNumber)));
  return loaded.filter((o): o is OrderRecord => Boolean(o));
}

/**
 * Optional real-time notification hook (Resend email or Webhook / WhatsApp automation).
 * Silently no-ops when credentials are not yet configured in Vercel environment variables.
 */
export async function dispatchOrderNotifications(order: OrderRecord): Promise<void> {
  const resendKey = process.env.RESEND_API_KEY;
  const ownerEmail = process.env.ORDER_NOTIFICATION_EMAIL || process.env.ADMIN_EMAIL;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'ARG Style Orders <orders@argstyle.com>';

  if (resendKey && ownerEmail) {
    const itemsHtml = order.items
      .map(
        (i) =>
          `<li>${i.title} (Size: ${i.size} × ${i.quantity}) — Rs. ${Math.round(
            i.price * i.quantity
          ).toLocaleString('en-PK')}</li>`
      )
      .join('');

    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [ownerEmail],
        subject: `New ARG Style Order ${order.orderNumber} — Rs. ${order.totalPkr.toLocaleString('en-PK')}`,
        html: `
          <h2>New Order Received: ${order.orderNumber}</h2>
          <p><strong>Customer:</strong> ${order.customer.firstName} ${order.customer.lastName} (${order.customer.phone})</p>
          <p><strong>Address:</strong> ${order.customer.address}, ${order.customer.city}, ${order.customer.province}</p>
          <p><strong>Payment:</strong> ${order.paymentMethod.toUpperCase()} (${order.paymentStatus})</p>
          <ul>${itemsHtml}</ul>
          <p><strong>Total:</strong> Rs. ${order.totalPkr.toLocaleString('en-PK')}</p>
        `,
      }),
    }).catch(() => {});
  }

  const webhookUrl = process.env.ORDER_NOTIFICATION_WEBHOOK_URL;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'order.created', order }),
    }).catch(() => {});
  }
}
