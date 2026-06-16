import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { queryOne } from './db';
import type { DbUser } from '@/types';
import { authConfig } from './auth.config';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET,
  providers: [
    Credentials({
      credentials: {
        email:    { label: 'Email',    type: 'email'    },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await queryOne<DbUser>(
          'SELECT id, email, password_hash FROM hnh_admins WHERE email = ?',
          [credentials.email]
        );

        if (!user) return null;

        const valid = await bcrypt.compare(
          credentials.password as string,
          user.password_hash
        );

        if (!valid) return null;

        return { id: user.id, email: user.email, role: 'admin' };
      },
    }),
  ],

  session: {
    strategy: 'jwt',
    maxAge: 8 * 60 * 60, // 8 hours
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id   = user.id;
        token.role = 'admin';
      }
      return token;
    },
    async session({ session, token }) {
      if (token.id)   session.user.id   = token.id;
      if (token.role) session.user.role = token.role;
      return session;
    },
  },

  pages: {
    signIn: '/admin/login',
  },

  cookies: {
    sessionToken: {
      options: {
        httpOnly: true,
        secure:   process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      },
    },
  },
});
