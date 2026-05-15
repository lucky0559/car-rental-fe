'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Bell, SignOut, User, FileText, Car } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/stores/authStore';

const OVERSHOOT = [0.34, 1.56, 0.64, 1] as [number, number, number, number];

export function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); // sync initial state on mount
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleLogout() {
    logout();
    router.push('/');
  }

  const initials = user
    ? ((user.firstName?.[0] ?? '').toUpperCase() + (user.lastName?.[0] ?? '').toUpperCase())
    : '';

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-max">
      <div
        className={`flex items-center gap-6 rounded-full backdrop-blur-xl bg-white/85 border border-orange-100 px-6 py-3 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? 'shadow-[0_8px_32px_rgba(0,0,0,0.12),0_0_0_1px_rgba(234,88,12,0.08)]'
            : 'shadow-sm'
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-orange-950 hover:text-orange-600 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          <motion.span
            whileHover={{ rotate: 15 }}
            transition={{ duration: 0.2, ease: OVERSHOOT }}
            className="inline-flex"
          >
            <Car className="h-5 w-5 text-orange-600" weight="light" />
          </motion.span>
          DriveEasy
        </Link>

        <nav className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                href="/bookings"
                className="text-sm text-orange-800 hover:text-orange-600 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                My Bookings
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full text-orange-800 hover:text-orange-600 hover:bg-orange-50 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" weight="light" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="h-8 w-8 rounded-full p-0 cursor-pointer active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-0 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                  aria-label="User menu"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-orange-600 text-white text-xs font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 rounded-2xl border-orange-100 shadow-lg mt-2"
                >
                  <div className="px-3 py-2 text-sm font-semibold text-orange-950">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <DropdownMenuSeparator className="bg-orange-100" />
                  <DropdownMenuItem
                    onClick={() => router.push('/profile')}
                    className="cursor-pointer flex items-center gap-2 text-orange-800 hover:text-orange-600"
                  >
                    <User className="h-4 w-4" weight="light" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push('/documents')}
                    className="cursor-pointer flex items-center gap-2 text-orange-800 hover:text-orange-600"
                  >
                    <FileText className="h-4 w-4" weight="light" /> Documents
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-orange-100" />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer flex items-center gap-2 text-destructive focus:text-destructive"
                    variant="destructive"
                  >
                    <SignOut className="h-4 w-4" weight="light" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full text-orange-800 hover:text-orange-600 hover:bg-orange-50 active:scale-[0.98] transition-all duration-[200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  size="sm"
                  className="rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-[200ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
