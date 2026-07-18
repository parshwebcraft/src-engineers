import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Redirect HTTP to HTTPS in production
  const proto = req.headers.get('x-forwarded-proto');
  const host = req.headers.get('host');
  if (proto === 'http' && process.env.NODE_ENV === 'production' && host) {
    return NextResponse.redirect(`https://${host}${req.nextUrl.pathname}${req.nextUrl.search}`, 301);
  }

  // Protect /dashboard routes (but not /login)
  if (pathname.startsWith('/dashboard')) {
    const token = req.cookies.get('admin_token')?.value;
    if (!token) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
    const admin = verifyToken(token);
    if (!admin) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - srs-company-profile.pdf (static PDF)
     * - images (static images)
     */
    '/((?!_next/static|_next/image|favicon.ico|srs-company-profile.pdf|images).*)',
  ],
};
