'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { CheckCircle, XCircle } from '@phosphor-icons/react';
import { verifyEmail } from '@/lib/api/auth';
import { Button } from '@/components/ui/button';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) { setStatus('error'); return; }
    verifyEmail({ token })
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [searchParams]);

  return (
    <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
      <div className="rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] p-8 text-center space-y-4">
        <h1 className="text-xl font-semibold tracking-tight text-orange-950">Email Verification</h1>
        {status === 'loading' && (
          <p className="text-orange-800">Verifying your email…</p>
        )}
        {status === 'success' && (
          <div className="space-y-4">
            <CheckCircle className="mx-auto h-12 w-12 text-orange-600" weight="light" />
            <p className="text-orange-950 font-medium">Email verified! You can now sign in.</p>
            <Button
              onClick={() => router.push('/login')}
              className="rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              Go to Sign In
            </Button>
          </div>
        )}
        {status === 'error' && (
          <div className="space-y-4">
            <XCircle className="mx-auto h-12 w-12 text-destructive" weight="light" />
            <p className="text-destructive">Verification failed. The link may be expired.</p>
            <Button
              variant="outline"
              onClick={() => router.push('/login')}
              className="rounded-full border-orange-200 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              Go to Sign In
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return <Suspense><VerifyEmailContent /></Suspense>;
}
