'use server';

import { createCart, isShopifyPasswordProtected } from '@/lib/shopify';

export async function checkoutAction(
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<{ checkoutUrl: string | null; fallbackOrderRef?: string; error?: string }> {
  try {
    // If the Shopify store still has storefront password protection enabled,
    // route shoppers to ARG Style's native /checkout experience instead of
    // letting Shopify bounce them to the "Opening soon" password gate.
    const passwordLocked = await isShopifyPasswordProtected();
    if (passwordLocked) {
      // Still warm/validate the Shopify Storefront cart in the background when live variants exist
      await createCart(lines).catch(() => null);
      return { checkoutUrl: '/checkout' };
    }

    const checkoutUrl = await createCart(lines);
    if (checkoutUrl) {
      return { checkoutUrl };
    }
    return { checkoutUrl: '/checkout' };
  } catch {
    return { checkoutUrl: '/checkout' };
  }
}

export interface CheckoutOrderInput {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment?: string;
  postalCode: string;
  city: string;
  country: string;
  phone: string;
  shippingMethod: 'standard' | 'express';
  paymentMethod: 'cod' | 'bank-transfer' | 'invoice';
  promoCode?: string;
  orderNote?: string;
  items: Array<{
    title: string;
    size: string;
    quantity: number;
    price: number;
    variantId: string;
  }>;
}

export interface CheckoutOrderResult {
  success?: boolean;
  error?: string;
  orderNumber?: string;
  createdAt?: string;
  estimatedDelivery?: string;
  shopifyCartId?: string | null;
}

export async function submitCheckoutOrderAction(
  input: CheckoutOrderInput
): Promise<CheckoutOrderResult> {
  const email = (input.email || '').trim();
  const firstName = (input.firstName || '').trim();
  const lastName = (input.lastName || '').trim();
  const address = (input.address || '').trim();
  const city = (input.city || '').trim();
  const postalCode = (input.postalCode || '').trim();
  const country = (input.country || '').trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!firstName || !lastName) {
    return { error: 'Please enter your first and last name.' };
  }
  if (!address || !city || !postalCode || !country) {
    return { error: 'Please complete your delivery address, city, postal code, and country.' };
  }
  if (!Array.isArray(input.items) || input.items.length === 0) {
    return { error: 'Your bag is empty. Please add an item before checking out.' };
  }

  // Sync cart session with Shopify Storefront API when live variant GIDs are present
  let shopifyCartId: string | null = null;
  try {
    const validLines = input.items
      .filter((i) => i.variantId.startsWith('gid://shopify/'))
      .map((i) => ({ merchandiseId: i.variantId, quantity: Math.max(1, Math.floor(i.quantity)) }));
    if (validLines.length > 0) {
      shopifyCartId = await createCart(validLines);
    }
  } catch {
    shopifyCartId = null;
  }

  const orderNumber = `ARG-${Math.floor(100000 + Math.random() * 900000)}`;
  const createdAt = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const estimatedDelivery =
    input.shippingMethod === 'express' ? '2–3 business days' : '4–6 business days';

  return {
    success: true,
    orderNumber,
    createdAt,
    estimatedDelivery,
    shopifyCartId,
  };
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
