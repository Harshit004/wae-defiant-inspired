import { NextResponse } from 'next/server';
import { createSessionToken } from '@/lib/auth';

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@wae.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'WaeAdminSecurePassword2026!';

const MAX_FAILED_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const failedAttempts = new Map<string, RateLimitEntry>();

function getClientKey(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: Request) {
  try {
    const clientKey = getClientKey(request);
    const now = Date.now();
    const existing = failedAttempts.get(clientKey);

    if (existing) {
      if (now >= existing.resetAt) {
        failedAttempts.delete(clientKey);
      } else if (existing.count >= MAX_FAILED_ATTEMPTS) {
        const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
        return NextResponse.json(
          { success: false, message: 'Too many failed login attempts. Please try again later.' },
          {
            status: 429,
            headers: { 'Retry-After': String(retryAfterSeconds) },
          }
        );
      }
    }

    const { email, password } = await request.json();

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      failedAttempts.delete(clientKey);
      const token = await createSessionToken(email, 'admin');

      const response = NextResponse.json({
        success: true,
        message: 'Logged in successfully',
        token,
      });

      response.cookies.set('wae_cms_session', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: 7 * 24 * 60 * 60,
      });

      return response;
    }

    const current = failedAttempts.get(clientKey);
    if (!current || now >= current.resetAt) {
      failedAttempts.set(clientKey, { count: 1, resetAt: now + WINDOW_MS });
    } else {
      current.count += 1;
    }

    return NextResponse.json(
      { success: false, message: 'Invalid email address or password.' },
      { status: 401 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: 'An internal server error occurred.' },
      { status: 500 }
    );
  }
}
