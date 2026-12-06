import { NextResponse } from 'next/server';
import type { CourierPartner, OrderStatus, PaymentStatus } from '@/lib/types';
import { getAuthenticatedUser } from '@/lib/server/auth';
import { getOrderByNumber, listAllOrders, saveOrder } from '@/lib/server/orders';

export const dynamic = 'force-dynamic';

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  const orders = await listAllOrders();
  return NextResponse.json({ orders });
}

export async function PATCH(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: 'Admin authorization required.' }, { status: 403 });
  }

  try {
    const body = (await req.json()) as {
      orderNumber?: string;
      orderStatus?: OrderStatus;
      paymentStatus?: PaymentStatus;
      courier?: CourierPartner;
      trackingNumber?: string;
    };

    const orderNumber = (body.orderNumber || '').trim().toUpperCase();
    if (!orderNumber) {
      return NextResponse.json({ error: 'Order number is required.' }, { status: 400 });
    }

    const order = await getOrderByNumber(orderNumber);
    if (!order) {
      return NextResponse.json({ error: 'Order not found.' }, { status: 404 });
    }

    const updated = {
      ...order,
      orderStatus: body.orderStatus ?? order.orderStatus,
      paymentStatus: body.paymentStatus ?? order.paymentStatus,
      courier: body.courier ?? order.courier,
      trackingNumber:
        body.trackingNumber !== undefined ? body.trackingNumber.trim() || null : order.trackingNumber,
      updatedAt: new Date().toISOString(),
    };

    await saveOrder(updated);
    return NextResponse.json({ order: updated });
  } catch {
    return NextResponse.json({ error: 'Could not update order.' }, { status: 500 });
  }
}
