import { NextResponse } from 'next/server';
import {
  getAuthenticatedUser,
  getUserByEmail,
  saveUser,
  toPublicUser,
} from '@/lib/server/auth';

export async function GET() {
  const user = await getAuthenticatedUser();
  return NextResponse.json({ user });
}

export async function PATCH(req: Request) {
  const user = await getAuthenticatedUser();
  if (!user) {
    return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  }
  if (user.role === 'admin' && user.id === 'argstyle-admin-owner') {
    return NextResponse.json({ user });
  }

  try {
    const body = (await req.json()) as {
      name?: string;
      phone?: string;
      city?: string;
      address?: string;
    };
    const stored = await getUserByEmail(user.email);
    if (!stored) {
      return NextResponse.json({ error: 'Account not found.' }, { status: 404 });
    }

    const updated = {
      ...stored,
      name: body.name?.trim() || stored.name,
      phone: body.phone !== undefined ? body.phone.trim() : stored.phone,
      city: body.city !== undefined ? body.city.trim() : stored.city,
      address: body.address !== undefined ? body.address.trim() : stored.address,
    };

    await saveUser(updated);
    return NextResponse.json({ user: toPublicUser(updated) });
  } catch {
    return NextResponse.json({ error: 'Could not update profile.' }, { status: 500 });
  }
}
