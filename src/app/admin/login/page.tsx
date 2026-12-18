'use client';

import { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Loader2, Eye, EyeOff } from 'lucide-react';
import { colors } from '@/lib/theme';

function LoginForm() {
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');
  const [loading,  setLoading]  = useState(false);
  const [showPwd,  setShowPwd]  = useState(false);

  const searchParams = useSearchParams();
  const callbackUrl  = searchParams.get('callbackUrl') ?? '/admin/dashboard';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (result?.error) {
      setError('Invalid email or password. Please try again.');
    } else {
      window.location.href = callbackUrl;
    }
  }

  return (
    <div className="min-h-screen bg-ink-void flex items-center justify-center px-4 py-12">
      <div
        className="pointer-events-none fixed inset-0"
        aria-hidden
        style={{
          background:
            `radial-gradient(600px circle at 60% 30%, ${colors.amber.faint} 0%, transparent 70%)`,
        }}
      />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Image src="/images/logo-mark.jpg" alt="Hire n Hire" width={72} height={72} className="mx-auto mb-4 rounded-full" priority />
          <h1 className="font-display text-3xl font-black text-text-primary">
            Admin Login
          </h1>
          <p className="mt-2 font-body text-sm text-text-secondary">
            Express to Impress — Content Writing Agency CMS
          </p>
        </div>

        <div
          className="rounded-xl bg-ink-base px-8 py-8 border"
          style={{ borderColor: colors.border.amber }}
        >
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="font-heading text-xs tracking-widest uppercase text-text-muted"
              >
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-ink-raised border-ink-border text-text-primary focus-visible:ring-amber-brand focus-visible:border-amber-brand h-11"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="password"
                className="font-heading text-xs tracking-widest uppercase text-text-muted"
              >
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPwd ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-ink-raised border-ink-border text-text-primary focus-visible:ring-amber-brand focus-visible:border-amber-brand h-11 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
                  tabIndex={-1}
                >
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="text-sm text-red-400 bg-red-950/40 border border-red-900/40 rounded-md px-3 py-2"
              >
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 font-heading font-bold tracking-wide bg-amber-brand hover:bg-amber-burn text-ink-void transition-colors duration-200"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in…
                </>
              ) : (
                'Sign In'
              )}
            </Button>
          </form>
        </div>

        <p className="mt-6 text-center text-xs text-text-secondary">
          <a
            href="/"
            className="hover:text-amber-brand transition-colors underline underline-offset-4"
          >
            ← Back to hireandhire.in
          </a>
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
