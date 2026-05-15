'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

const PROTECTED = ['/bookings', '/profile', '/documents'];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, _hydrated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!_hydrated) return;
    const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
    if (isProtected && !isAuthenticated) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [_hydrated, isAuthenticated, pathname, router]);

  if (!_hydrated) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-orange-50">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange-200 border-t-orange-600" />
      </div>
    );
  }

  return <>{children}</>;
}
