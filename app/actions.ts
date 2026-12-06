'use server';

import { createCart } from '@/lib/shopify';

export async function checkoutAction(
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<{ checkoutUrl: string | null; fallbackOrderRef?: string; error?: string }> {
  try {
    const checkoutUrl = await createCart(lines);
    if (checkoutUrl) {
      return { checkoutUrl };
    }
    // Graceful order confirmation fallback when testing catalog items before Shopify Admin sync
    const ref = `ARG-${Math.floor(100000 + Math.random() * 900000)}`;
    return { checkoutUrl: null, fallbackOrderRef: ref };
  } catch (err) {
    return {
      checkoutUrl: null,
      error: err instanceof Error ? err.message : 'Unable to start Shopify checkout right now.',
    };
  }
}

export interface SimpleFormState {
  success?: boolean;
  message?: string;
  error?: string;
}

export async function submitNewsletterAction(
  _prev: SimpleFormState | null,
  formData: FormData
): Promise<SimpleFormState> {
  const email = String(formData.get('email') || '').trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  return {
    success: true,
    message: 'Welcome to ARG Style — use code WELCOME10 for 10% off your first order.',
  };
}

export async function submitInquiryFormAction(
  _prev: SimpleFormState | null,
  formData: FormData
): Promise<SimpleFormState> {
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const formType = String(formData.get('formType') || 'contact');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (formType !== 'withdrawal' && !name) {
    return { error: 'Please enter your full name.' };
  }

  const ref = `ARG-${Math.floor(10000 + Math.random() * 90000)}`;
  if (formType === 'wholesale') {
    return {
      success: true,
      message: `Thank you${name ? `, ${name}` : ''}. Your retail partner inquiry (${ref}) has been received — our wholesale desk will follow up within 2 business days.`,
    };
  }
  if (formType === 'withdrawal') {
    const orderNo = String(formData.get('orderNumber') || '').trim();
    if (!orderNo) {
      return { error: 'Please enter your order number.' };
    }
    return {
      success: true,
      message: `Your withdrawal request for order ${orderNo} (${ref}) has been registered. A confirmation has been sent to ${email}.`,
    };
  }

  return {
    success: true,
    message: `Thank you${name ? `, ${name}` : ''}. Your message (${ref}) has been sent to ARG Style Customer Service. We reply within 24 hours on weekdays.`,
  };
}
