import { NextResponse } from 'next/server';
import { getOrderByNumber } from '@/lib/server/orders';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const orderNumber = (searchParams.get('orderNumber') || '').trim().toUpperCase();
  const contact = (searchParams.get('contact') || '').trim().toLowerCase();

  if (!orderNumber) {
    return NextResponse.json(
      { error: 'Please enter your order number (e.g. ARG-123456).' },
      { status: 400 }
    );
  }

  const order = await getOrderByNumber(orderNumber);
  if (!order) {
    return NextResponse.json(
      { error: 'Order not found. Please check your order reference and try again.' },
      { status: 404 }
    );
  }

  // Require matching phone suffix or email so strangers cannot enumerate addresses
  const cleanContactDigits = contact.replace(/\D/g, '');
  const cleanOrderDigits = order.customer.phone.replace(/\D/g, '');
  const emailMatch = contact && order.customer.email.toLowerCase() === contact;
  const phoneMatch =
    cleanContactDigits.length >= 6 &&
    cleanOrderDigits.endsWith(cleanContactDigits.slice(-7));

  if (!emailMatch && !phoneMatch) {
    return NextResponse.json(
      { error: 'Order number found, but email or phone number does not match our records.' },
      { status: 403 }
    );
  }

  return NextResponse.json({
    tracking: {
      orderNumber: order.orderNumber,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
      customerName: `${order.customer.firstName} ${order.customer.lastName}`,
      city: order.customer.city,
      province: order.customer.province,
      orderStatus: order.orderStatus,
      paymentMethod: order.paymentMethod,
      paymentStatus: order.paymentStatus,
      courier: order.courier || 'TCS',
      trackingNumber: order.trackingNumber,
      totalPkr: order.totalPkr,
      items: order.items.map((i) => ({
        title: i.title,
        size: i.size,
        quantity: i.quantity,
        price: i.price,
      })),
    },
  });
}
