import type { NextAuthConfig } from 'next-auth';

// Edge-compatible config — no DB imports, no Node.js modules
// Used by middleware only. Full config with Credentials provider is in auth.ts
export const authConfig: NextAuthConfig = {
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn    = !!auth?.user;
      const isLoginPage   = nextUrl.pathname === '/admin/login';
      if (isLoginPage) return true;
      if (isLoggedIn)  return true;
      return false; // NextAuth auto-redirects to signIn with callbackUrl
    },
  },
  providers: [],
  session: { strategy: 'jwt' },
};
