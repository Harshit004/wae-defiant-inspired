import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySessionToken } from './lib/auth';
import { JOBS } from './data/jobs';
import {
  WAE_EXACT_301_REDIRECTS,
  JOB_DESCRIPTION_PATH,
  PORTFOLIO_QUERY_CATEGORY_MAP,
  PRODUCT_DESCRIPTION_QUERY_MAP,
  PRODUCT_LISTING_QUERY_MAP,
  OBSOLETE_410_PATHS,
  OBSOLETE_410_LOGIN_PATHS,
  WACORP_PHP_301_MAP,
  WACORP_BLOG_301_MAP,
  normalizePathname,
} from './lib/redirects';

const WAE_CANONICAL_ORIGIN = 'https://www.waecorp.com';

function goneHtmlResponse(title: string, badge: string, heading: string, body: string) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="robots" content="noindex, nofollow" />
</head>
<body style="background:#0F0F0F;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px;box-sizing:border-box;">
  <div style="text-align:center;max-width:540px;">
    <span style="display:inline-block;color:#0081C9;font-size:14px;letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;font-weight:600;">${badge}</span>
    <h1 style="font-size:32px;font-weight:400;margin:0 0 16px;line-height:1.2;">${heading}</h1>
    <p style="color:#AEAEAE;font-size:15px;line-height:1.6;margin:0 0 32px;">${body}</p>
    <a href="/" style="display:inline-block;padding:12px 28px;background:#ffffff;color:#000000;text-decoration:none;font-size:12px;text-transform:uppercase;letter-spacing:1px;font-weight:500;">Return Home</a>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    status: 410,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

function obsolete410Response() {
  return goneHtmlResponse(
    '410 Gone | WAE',
    '410 — Gone',
    'This Page Is No Longer Available',
    'The requested resource has been permanently removed and is no longer available.'
  );
}

function redirect301(destination: string, baseUrl: string | URL) {
  const target = destination.startsWith('http')
    ? destination
    : new URL(destination, baseUrl).toString();
  return NextResponse.redirect(target, 301);
}

function isWacorpBlogListOrArchive(normPath: string): boolean {
  if (normPath === '/blog') return true;
  const listPrefixes = [
    '/blog/page/',
    '/blog/tag/',
    '/blog/category/',
    '/blog/author/',
    '/blog/2014/',
    '/blog/2015/',
    '/blog/2016/',
  ];
  return listPrefixes.some((prefix) => normPath.startsWith(prefix));
}

function extractToken(request: NextRequest): string | null {
  const cookieToken = request.cookies.get('wae_cms_session')?.value;
  if (cookieToken) return cookieToken;
  const authHeader = request.headers.get('Authorization');
  if (authHeader?.startsWith('Bearer ')) {
    return authHeader.substring(7);
  }
  return null;
}

export async function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const host = (request.headers.get('host') || '').split(':')[0].toLowerCase();
  const normPath = normalizePathname(pathname);

  // ── 1. OLD DOMAINS & STAGING HOST ROUTING ────────────────────────────────
  if (host === 'wae-ltd.vercel.app') {
    return redirect301(`${WAE_CANONICAL_ORIGIN}${pathname}`, request.url);
  }

  if (host === 'ourgreenisblue.org' || host === 'www.ourgreenisblue.org') {
    return redirect301(`${WAE_CANONICAL_ORIGIN}/perspectives`, request.url);
  }

  if (host === 'waecorp.in' || host === 'www.waecorp.in') {
    return redirect301(`${WAE_CANONICAL_ORIGIN}/`, request.url);
  }

  if (host === 'wacorp.in' || host === 'www.wacorp.in') {
    // Rule 1: 44 old .php pages
    const phpTarget = WACORP_PHP_301_MAP[normPath];
    if (phpTarget) {
      return redirect301(`${WAE_CANONICAL_ORIGIN}${phpTarget}`, request.url);
    }

    // Rule 2: /blog hub, list, tag, category, author, date archive pages
    if (isWacorpBlogListOrArchive(normPath)) {
      return redirect301(`${WAE_CANONICAL_ORIGIN}/perspectives`, request.url);
    }

    // Rule 3: 122 legitimate old blog articles
    const blogTarget = WACORP_BLOG_301_MAP[normPath];
    if (blogTarget) {
      return redirect301(`${WAE_CANONICAL_ORIGIN}${blogTarget}`, request.url);
    }

    // Rule 4: Every other /blog/... URL (spam posts & wp-comments-post.php) -> 410
    if (normPath.startsWith('/blog/')) {
      return obsolete410Response();
    }

    // Rule 5: Anything else on wacorp.in -> 301 homepage
    return redirect301(`${WAE_CANONICAL_ORIGIN}/`, request.url);
  }

  // ── 2. OBSOLETE URLs -> HTTP 410 (192 URLs) ──────────────────────────────
  if (OBSOLETE_410_PATHS.has(normPath)) {
    return obsolete410Response();
  }

  if (OBSOLETE_410_LOGIN_PATHS.has(normPath)) {
    return obsolete410Response();
  }

  // ── 3. QUERY-STRING 301 REDIRECTS ON WWW.WAECORP.COM ───────────────────────
  if (normPath === '/product-description-page') {
    const product = searchParams.get('product')?.toLowerCase().trim();
    const destination = (product && PRODUCT_DESCRIPTION_QUERY_MAP[product]) || '/portfolio';
    return redirect301(destination, request.url);
  }

  if (normPath === '/product-listing') {
    const category = searchParams.get('category')?.toLowerCase().trim();
    if (category && PRODUCT_LISTING_QUERY_MAP[category]) {
      return redirect301(PRODUCT_LISTING_QUERY_MAP[category], request.url);
    }
  }

  if (normPath.startsWith('/product-listing/')) {
    const categorySlug = normPath.replace('/product-listing/', '').split('/')[0];
    const destination = PRODUCT_LISTING_QUERY_MAP[categorySlug] || '/portfolio';
    return redirect301(destination, request.url);
  }

  if (normPath === '/portfolio') {
    const category = searchParams.get('category')?.toLowerCase().trim();
    if (category && PORTFOLIO_QUERY_CATEGORY_MAP[category]) {
      return redirect301(PORTFOLIO_QUERY_CATEGORY_MAP[category], request.url);
    }
  }

  if (normPath === JOB_DESCRIPTION_PATH) {
    return redirect301('/careers', request.url);
  }

  // ── 4. EXACT-PATH 301 REDIRECTS (223 SHEET + -tst ARTICLE) ───────────────
  const exactRedirectTarget = WAE_EXACT_301_REDIRECTS[normPath];
  if (exactRedirectTarget) {
    return redirect301(exactRedirectTarget, request.url);
  }

  // ── 5. EXPIRED / CLOSED JOB PAGES -> HTTP 410 ────────────────────────────
  if (pathname.startsWith('/join-wae/')) {
    const jobId = pathname.replace('/join-wae/', '').split('/')[0];
    const liveJob = JOBS[jobId];
    if (!liveJob || liveJob.status !== 'Live') {
      const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Position Closed | WAE</title>
  <meta name="robots" content="noindex, nofollow" />
</head>
<body style="background:#0F0F0F;color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:20px;box-sizing:border-box;">
  <div style="text-align:center;max-width:540px;">
    <span style="display:inline-block;color:#0081C9;font-size:14px;letter-spacing:1px;text-transform:uppercase;margin-bottom:12px;font-weight:600;">410 — Position Closed</span>
    <h1 style="font-size:32px;font-weight:400;margin:0 0 16px;line-height:1.2;">This Job is No Longer Active</h1>
    <p style="color:#AEAEAE;font-size:15px;line-height:1.6;margin:0 0 32px;">This job opening has been filled or closed and is no longer accepting applications.</p>
    <a href="/join-wae" style="display:inline-block;padding:12px 28px;background:#ffffff;color:#000000;text-decoration:none;font-size:12px;text-transform:uppercase;letter-spacing:1px;font-weight:500;">Explore Open Positions</a>
  </div>
</body>
</html>`;
      return new NextResponse(html, {
        status: 410,
        headers: {
          'content-type': 'text/html; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    }
  }

  // ── 6. ADMIN API & PAGE PROTECTION (ISSUE #23) ───────────────────────────
  const isApiAdmin = pathname.startsWith('/api/admin');
  const isApiAnalytics = pathname === '/api/analytics' || pathname.startsWith('/api/analytics/');
  const isApiSubscribersGet =
    (pathname === '/api/subscribers' || pathname.startsWith('/api/subscribers/')) &&
    request.method === 'GET';

  if (isApiAdmin || isApiAnalytics || isApiSubscribersGet) {
    const token = extractToken(request);
    if (!token) {
      return new NextResponse(
        JSON.stringify({ success: false, message: 'Unauthorized' }),
        { status: 401, headers: { 'content-type': 'application/json' } }
      );
    }
    const session = await verifySessionToken(token);
    if (!session) {
      const res = new NextResponse(
        JSON.stringify({ success: false, message: 'Unauthorized' }),
        { status: 401, headers: { 'content-type': 'application/json' } }
      );
      res.cookies.delete('wae_cms_session');
      return res;
    }
  }

  if (pathname.startsWith('/admin')) {
    const token = extractToken(request);
    const session = token ? await verifySessionToken(token) : null;
    if (!session) {
      const loginUrl = new URL('/secret-cms-login', request.url);
      const res = NextResponse.redirect(loginUrl, 307);
      res.cookies.delete('wae_cms_session');
      res.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
      res.headers.set('X-Frame-Options', 'DENY');
      return res;
    }
  }

  const response = NextResponse.next();
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');

  if (pathname.startsWith('/admin') || pathname === '/secret-cms-login' || pathname.startsWith('/api/admin')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet');
    response.headers.set('X-Frame-Options', 'DENY');
  } else {
    response.headers.set('X-Frame-Options', 'SAMEORIGIN');
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:mp4|webm|webp|svg|woff|woff2|ttf|otf|ico)$).*)',
  ],
};
