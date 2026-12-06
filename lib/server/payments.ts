import crypto from 'crypto';
import type { OrderRecord } from '@/lib/types';

export interface GatewayPaymentResult {
  mode: 'redirect' | 'manual';
  redirectUrl?: string;
  gatewayName?: string;
}

/**
 * Initiates a live Pakistani PKR card/wallet checkout session via Safepay Pakistan
 * whenever SAFEPAY_API_KEY and SAFEPAY_SECRET_KEY are set in Vercel Environment Variables.
 */
export async function initiateSafepayCheckout(
  order: OrderRecord,
  origin: string
): Promise<GatewayPaymentResult> {
  const apiKey = process.env.SAFEPAY_API_KEY;
  const env = process.env.SAFEPAY_ENV === 'production' ? 'production' : 'sandbox';
  if (!apiKey) {
    return { mode: 'manual', gatewayName: 'Safepay Pakistan' };
  }

  const baseApi =
    env === 'production'
      ? 'https://api.getsafepay.com'
      : 'https://sandbox.api.getsafepay.com';

  try {
    const res = await fetch(`${baseApi}/order/v1/init`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: apiKey,
        amount: order.totalPkr,
        currency: 'PKR',
        environment: env,
      }),
    });

    if (!res.ok) {
      return { mode: 'manual', gatewayName: 'Safepay Pakistan' };
    }

    const data = (await res.json()) as { data?: { token?: string } };
    const tracker = data.data?.token;
    if (!tracker) {
      return { mode: 'manual', gatewayName: 'Safepay Pakistan' };
    }

    const checkoutBase =
      env === 'production'
        ? 'https://www.getsafepay.com/checkout/pay'
        : 'https://sandbox.api.getsafepay.com/checkout/pay';

    const params = new URLSearchParams({
      env,
      beacon: tracker,
      source: 'custom',
      order_id: order.orderNumber,
      redirect_url: `${origin}/track-order?orderNumber=${encodeURIComponent(order.orderNumber)}&paid=1`,
      cancel_url: `${origin}/checkout?cancelled=${encodeURIComponent(order.orderNumber)}`,
    });

    return {
      mode: 'redirect',
      gatewayName: 'Safepay Pakistan',
      redirectUrl: `${checkoutBase}?${params.toString()}`,
    };
  } catch {
    return { mode: 'manual', gatewayName: 'Safepay Pakistan' };
  }
}

/**
 * Verifies Safepay webhook HMAC-SHA256 signature using constant-time comparison.
 */
export function verifySafepayWebhookSignature(rawBody: string, signatureHeader: string): boolean {
  const webhookSecret = process.env.SAFEPAY_WEBHOOK_SECRET;
  if (!webhookSecret || !signatureHeader) return false;
  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody, 'utf8')
    .digest('hex');
  const bufA = Buffer.from(signatureHeader, 'utf8');
  const bufB = Buffer.from(expected, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Generates signed JazzCash Pakistan MPGS/MWallet secure hash payload when merchant credentials exist.
 */
export function buildJazzCashSignedParams(order: OrderRecord, returnUrl: string) {
  const merchantId = process.env.JAZZCASH_MERCHANT_ID;
  const password = process.env.JAZZCASH_PASSWORD;
  const salt = process.env.JAZZCASH_INTEGRITY_SALT;
  if (!merchantId || !password || !salt) return null;

  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const fmtDate = (d: Date) =>
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(
      d.getMinutes()
    )}${pad(d.getSeconds())}`;
  const expiry = new Date(now.getTime() + 60 * 60 * 1000);

  const fields: Record<string, string> = {
    pp_Version: '1.1',
    pp_TxnType: 'MWALLET',
    pp_Language: 'EN',
    pp_MerchantID: merchantId,
    pp_Password: password,
    pp_TxnRefNo: `T${Date.now()}`,
    pp_Amount: String(Math.round(order.totalPkr * 100)), // Paisas
    pp_TxnCurrency: 'PKR',
    pp_TxnDateTime: fmtDate(now),
    pp_BillReference: order.orderNumber,
    pp_Description: `ARG Style Order ${order.orderNumber}`,
    pp_TxnExpiryDateTime: fmtDate(expiry),
    pp_ReturnURL: returnUrl,
  };

  const sortedKeys = Object.keys(fields).sort();
  const hashString = `${salt}&${sortedKeys.map((k) => fields[k]).join('&')}`;
  const pp_SecureHash = crypto
    .createHmac('sha256', salt)
    .update(hashString, 'utf8')
    .digest('hex')
    .toUpperCase();

  return {
    endpoint:
      process.env.JAZZCASH_ENV === 'production'
        ? 'https://payments.jazzcash.com.pk/CustomerPortal/transactionmanagement/merchantform/'
        : 'https://sandbox.jazzcash.com.pk/CustomerPortal/transactionmanagement/merchantform/',
    fields: { ...fields, pp_SecureHash },
  };
}
