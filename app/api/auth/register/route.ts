import crypto from 'crypto';
import { NextResponse } from 'next/server';
import {
  getUserByEmail,
  hashPassword,
  normalizeEmail,
  saveUser,
  setSessionCookie,
  toPublicUser,
  type StoredUser,
} from '@/lib/server/auth';

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string;
      email?: string;
      password?: string;
      phone?: string;
      city?: string;
      address?: string;
    };

    const name = (body.name || '').trim();
    const email = normalizeEmail(body.email || '');
    const password = body.password || '';
    const phone = (body.phone || '').trim();
    const city = (body.city || 'Lahore').trim();
    const address = (body.address || '').trim();

    if (name.length < 2 || name.length > 80) {
      return NextResponse.json({ error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long.' },
        { status: 400 }
      );
    }

    const adminEmail = normalizeEmail(process.env.ADMIN_EMAIL || 'admin@argstyle.com');
    if (email === adminEmail) {
      return NextResponse.json(
        { error: 'This email is reserved for store administration. Please sign in instead.' },
        { status: 409 }
      );
    }

    const existing = await getUserByEmail(email);
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists. Please sign in.' },
        { status: 409 }
      );
    }

    const newUser: StoredUser = {
      id: `usr_${crypto.randomBytes(8).toString('hex')}`,
      name,
      email,
      phone,
      city,
      address,
      role: 'customer',
      createdAt: new Date().toISOString(),
      passwordHash: hashPassword(password),
    };

    await saveUser(newUser);
    const publicUser = toPublicUser(newUser);
    await setSessionCookie(publicUser);

    return NextResponse.json({ user: publicUser }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Unable to create account right now.' }, { status: 500 });
  }
}
