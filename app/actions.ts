'use server';

export async function checkoutAction(
  _lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<{ checkoutUrl: string | null; fallbackOrderRef?: string; error?: string }> {
  return { checkoutUrl: '/checkout' };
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
    message: 'Welcome to ARG Style Pakistan — use code WELCOME10 for 10% off your first order.',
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
  if (!name) {
    return { error: 'Please enter your full name.' };
  }

  const ref = `ARG-${Math.floor(10000 + Math.random() * 90000)}`;
  if (formType === 'wholesale') {
    return {
      success: true,
      message: `Thank you, ${name}. Your retail partner inquiry (${ref}) has been received — our Pakistan wholesale desk will respond within 2 business days.`,
    };
  }

  return {
    success: true,
    message: `Thank you, ${name}. Your message (${ref}) has been received by ARG Style Pakistan Customer Care. We reply within 24 hours.`,
  };
}
