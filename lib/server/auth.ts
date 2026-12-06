import crypto from 'crypto';
import { cookies } from 'next/headers';
import type { PublicUser } from '@/lib/types';
import { readJsonStore, writeJsonStore } from '@/lib/server/storage';

export const SESSION_COOKIE_NAME = 'argstyle_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 14; // 14 days

export interface StoredUser extends PublicUser {
  passwordHash: string;
}

export interface SessionPayload {
  sub: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  exp: number;
}

function getAuthSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) return secret;
  // Deterministic fallback ONLY for local dev if env missing
  return 'argstyle-local-dev-secret-change-in-vercel-env';
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function userKeyFromEmail(email: string): string {
  const hash = crypto.createHash('sha256').update(normalizeEmail(email)).digest('hex');
  return `users/${hash}.json`;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function safeStringEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function signSessionToken(payload: Omit<SessionPayload, 'exp'>): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE_SECONDS,
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): SessionPayload | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [encoded, sig] = parts;
    const expectedSig = crypto
      .createHmac('sha256', getAuthSecret())
      .update(encoded)
      .digest('base64url');
    if (!safeStringEqual(sig, expectedSig)) return null;

    const payload = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (!payload.sub || !payload.email || !payload.exp) return null;
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export async function setSessionCookie(user: Pick<PublicUser, 'id' | 'email' | 'name' | 'role'>) {
  const token = signSessionToken({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    city: user.city,
    address: user.address,
    role: user.role,
    createdAt: user.createdAt,
  };
}

export async function getUserByEmail(email: string): Promise<StoredUser | null> {
  return readJsonStore<StoredUser>(userKeyFromEmail(email));
}

export async function saveUser(user: StoredUser): Promise<void> {
  await writeJsonStore(userKeyFromEmail(user.email), user);
}

export function verifyEnvAdminCredentials(email: string, password: string): PublicUser | null {
  const adminEmail = normalizeEmail(process.env.ADMIN_EMAIL || 'admin@argstyle.com');
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  if (!adminPassword) return null;
  if (normalizeEmail(email) === adminEmail && safeStringEqual(password, adminPassword)) {
    return {
      id: 'argstyle-admin-owner',
      name: 'ARG Style Admin',
      email: adminEmail,
      phone: '+92 314 591 0161',
      city: 'Lahore',
      role: 'admin',
      createdAt: '2026-01-01T00:00:00.000Z',
    };
  }
  return null;
}

export async function getAuthenticatedUser(): Promise<PublicUser | null> {
  const session = await getSession();
  if (!session) return null;
  if (session.role === 'admin' && session.sub === 'argstyle-admin-owner') {
    return {
      id: session.sub,
      name: session.name,
      email: session.email,
      phone: '+92 314 591 0161',
      city: 'Lahore',
      role: 'admin',
      createdAt: '2026-01-01T00:00:00.000Z',
    };
  }
  const stored = await getUserByEmail(session.email);
  return stored ? toPublicUser(stored) : null;
}
