import { NextResponse } from 'next/server';
import {
  getUserByEmail,
  normalizeEmail,
  setSessionCookie,
  toPublicUser,
  verifyEnvAdminCredentials,
  verifyPassword,
} from '@/lib/server/auth';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = normalizeEmail(body.email || '');
    const password = body.password || '';

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Please enter both your email and password.' },
        { status: 400 }
      );
    }

    // 1. Check store owner admin credentials
    const adminUser = verifyEnvAdminCredentials(email, password);
    if (adminUser) {
      await setSessionCookie(adminUser);
      return NextResponse.json({ user: adminUser });
    }

    // 2. Check registered customer account
    const stored = await getUserByEmail(email);
    if (!stored || !verifyPassword(password, stored.passwordHash)) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const publicUser = toPublicUser(stored);
    await setSessionCookie(publicUser);
    return NextResponse.json({ user: publicUser });
  } catch {
    return NextResponse.json({ error: 'Unable to sign in right now.' }, { status: 500 });
  }
}
