import crypto from 'crypto';
import { NextResponse } from 'next/server';
import type { OrderRecord, PakistanPaymentMethod } from '@/lib/types';
import { getAuthenticatedUser } from '@/lib/server/auth';
import {
  dispatchOrderNotifications,
  listOrdersForUser,
  saveOrder,
} from '@/lib/server/orders';
import { initiateSafepayCheckout } from '@/lib/server/payments';

const FREE_SHIPPING_PKR = 5000;
const STANDARD_SHIPPING_PKR = 250;
const EXPRESS_SHIPPING_PKR = 450;

export async function GET() {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Please sign in to view your orders.' }, { status: 401 });
  }

  const orders = await listOrdersForUser(user.id, user.email);
  return NextResponse.json({ orders });
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      email?: string;
      firstName?: string;
      lastName?: string;
      phone?: string;
      address?: string;
      apartment?: string;
      city?: string;
      province?: string;
      postalCode?: string;
      shippingMethod?: 'standard' | 'express';
      paymentMethod?: PakistanPaymentMethod;
      paymentReference?: string;
      promoCode?: string;
      orderNote?: string;
      items?: Array<{
        title: string;
        handle?: string;
        size: string;
        quantity: number;
        price: number;
        image?: string;
        variantId: string;
      }>;
    };

    const email = (body.email || '').trim().toLowerCase();
    const firstName = (body.firstName || '').trim();
    const lastName = (body.lastName || '').trim();
    const phone = (body.phone || '').trim();
    const address = (body.address || '').trim();
    const apartment = (body.apartment || '').trim();
    const city = (body.city || '').trim();
    const province = (body.province || 'Punjab').trim();
    const postalCode = (body.postalCode || '').trim();
    const shippingMethod = body.shippingMethod === 'express' ? 'express' : 'standard';
    const allowedPayments: PakistanPaymentMethod[] = [
      'cod',
      'jazzcash',
      'easypaisa',
      'card',
      'bank-transfer',
    ];
    const paymentMethod: PakistanPaymentMethod = allowedPayments.includes(
      body.paymentMethod as PakistanPaymentMethod
    )
      ? (body.paymentMethod as PakistanPaymentMethod)
      : 'cod';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!firstName || !lastName) {
      return NextResponse.json(
        { error: 'Please enter your first and last name.' },
        { status: 400 }
      );
    }
    if (!phone || phone.replace(/\D/g, '').length < 10) {
      return NextResponse.json(
        { error: 'Please enter a valid Pakistani mobile number (e.g. 0300-1234567).' },
        { status: 400 }
      );
    }
    if (!address || !city) {
      return NextResponse.json(
        { error: 'Please enter your full street address and city in Pakistan.' },
        { status: 400 }
      );
    }
    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json({ error: 'Your shopping bag is empty.' }, { status: 400 });
    }

    const sanitizedItems = body.items.slice(0, 40).map((item) => ({
      title: String(item.title || 'ARG Style Item').slice(0, 140),
      handle: item.handle ? String(item.handle).slice(0, 120) : undefined,
      size: String(item.size || 'Standard').slice(0, 24),
      quantity: Math.max(1, Math.min(20, Math.floor(Number(item.quantity) || 1))),
      price: Math.max(100, Math.round(Number(item.price) || 0)),
      image: item.image ? String(item.image).slice(0, 260) : undefined,
      variantId: String(item.variantId || 'standard').slice(0, 140),
    }));

    const subtotalPkr = sanitizedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const promoCode = (body.promoCode || '').trim().toUpperCase();
    const discountPkr = promoCode === 'WELCOME10' ? Math.round(subtotalPkr * 0.1) : 0;
    const shippingPkr =
      shippingMethod === 'express'
        ? EXPRESS_SHIPPING_PKR
        : subtotalPkr >= FREE_SHIPPING_PKR
        ? 0
        : STANDARD_SHIPPING_PKR;
    const totalPkr = Math.max(0, subtotalPkr - discountPkr + shippingPkr);

    const sessionUser = await getAuthenticatedUser();
    const nowIso = new Date().toISOString();
    const randomCode = crypto.randomInt(100000, 999999);
    const orderNumber = `ARG-${randomCode}`;

    const order: OrderRecord = {
      orderNumber,
      createdAt: nowIso,
      updatedAt: nowIso,
      userId: sessionUser?.id ?? null,
      customer: {
        email,
        firstName,
        lastName,
        phone,
        address,
        apartment,
        city,
        province,
        postalCode,
      },
      items: sanitizedItems,
      subtotalPkr,
      discountPkr,
      shippingPkr,
      totalPkr,
      promoCode: promoCode === 'WELCOME10' ? 'WELCOME10' : null,
      shippingMethod,
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'cod-due' : 'pending-verification',
      paymentReference: body.paymentReference?.trim() || null,
      orderStatus: 'pending',
      courier: shippingMethod === 'express' ? 'TCS' : 'PostEx',
      trackingNumber: null,
      orderNote: body.orderNote?.trim() || null,
    };

    await saveOrder(order);
    await dispatchOrderNotifications(order);

    // If customer chose Card payment & Safepay Pakistan keys are configured, initiate live gateway redirect
    let paymentRedirectUrl: string | null = null;
    if (paymentMethod === 'card') {
      const origin = req.headers.get('origin') || 'https://www.argstyle.com';
      const gateway = await initiateSafepayCheckout(order, origin);
      if (gateway.mode === 'redirect' && gateway.redirectUrl) {
        paymentRedirectUrl = gateway.redirectUrl;
      }
    }

    return NextResponse.json({ order, paymentRedirectUrl }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to save your order right now. Please try again.' },
      { status: 500 }
    );
  }
}
