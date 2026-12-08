import { NextRequest, NextResponse } from 'next/server';
import { verifySessionToken } from '@/lib/auth';

function extractToken(request: NextRequest): string | null {
  const authHeader = request.headers.get('Authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return request.cookies.get('wae_cms_session')?.value ?? null;
}

export async function GET(request: NextRequest) {
  const token = extractToken(request);
  const session = token ? await verifySessionToken(token) : null;

  if (!session) {
    const response = NextResponse.json(
      { success: false, authenticated: false, message: 'Unauthorized' },
      { status: 401 }
    );
    response.cookies.set('wae_cms_session', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 0,
    });
    return response;
  }

  return NextResponse.json({
    success: true,
    authenticated: true,
    email: session.email,
    role: session.role,
  });
}
