import { NextResponse } from 'next/server';
import { getOrderByNumber, saveOrder } from '@/lib/server/orders';
import { verifySafepayWebhookSignature } from '@/lib/server/payments';

/**
 * Live Safepay Pakistan webhook handler.
 * Verifies HMAC-SHA256 X-SFPY-SIGNATURE before marking orders as paid.
 */
export async function POST(req: Request) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get('x-sfpy-signature') || '';

    if (!verifySafepayWebhookSignature(rawBody, signature)) {
      return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 });
    }

    const event = JSON.parse(rawBody) as {
      type?: string;
      data?: {
        notification?: {
          metadata?: { order_id?: string };
          state?: string;
          reference?: string;
        };
      };
    };

    const orderId = event.data?.notification?.metadata?.order_id;
    const state = event.data?.notification?.state;

    if (orderId && (event.type === 'payment.succeeded' || state === 'PAID')) {
      const order = await getOrderByNumber(orderId);
      if (order) {
        order.paymentStatus = 'paid';
        order.orderStatus = order.orderStatus === 'pending' ? 'confirmed' : order.orderStatus;
        order.paymentReference = event.data?.notification?.reference || order.paymentReference;
        order.updatedAt = new Date().toISOString();
        await saveOrder(order);
      }
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ error: 'Webhook processing failed.' }, { status: 400 });
  }
}
