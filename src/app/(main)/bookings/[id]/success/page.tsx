'use client';

import Link from 'next/link';
import { CheckCircle } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';

export default function BookingSuccessPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center px-4 -mt-16">
      <div className="flex flex-col items-center text-center max-w-sm mx-auto space-y-6">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-emerald-50">
          <CheckCircle className="h-12 w-12 text-emerald-500" weight="light" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-orange-950">
            Booking Confirmed!
          </h1>
          <p className="text-sm text-orange-700 leading-relaxed">
            Your payment was successful. Your car will be ready for pickup.
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full pt-2">
          <Link href={`/bookings/${params.id}`} className="w-full">
            <Button className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
              View Booking
            </Button>
          </Link>
          <Link href="/" className="w-full">
            <Button
              variant="outline"
              className="w-full rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            >
              Browse More Cars
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
