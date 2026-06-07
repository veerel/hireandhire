import { NextResponse, type NextRequest } from 'next/server';
import { getToken } from '@auth/core/jwt';

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /admin/login is always public
  if (pathname === '/admin/login') {
    return NextResponse.next();
  }

  // Verify JWT for all other /admin/* routes
  let token = null;
  try {
    token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET!,
    });
  } catch {
    // Decryption failure → treat as unauthenticated
  }

  if (!token) {
    const loginUrl = new URL('/admin/login', request.nextUrl.origin);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Attach noindex to all authenticated admin responses
  const response = NextResponse.next();
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return response;
}

export const config = {
  matcher: ['/admin/:path*'],
};
