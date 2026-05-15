'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { Warning } from '@phosphor-icons/react';
import { Car } from '@/types/cars';
import { useAuthStore } from '@/stores/authStore';
import { useCreateBooking } from '@/hooks/useBookings';
import { useCheckout } from '@/hooks/usePayments';
import { useProfile } from '@/hooks/useCustomer';
import { formatCurrency, calculateDays } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function BookingForm({ car }: { car: Car }) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { data: profile } = useProfile();
  const createBooking = useCreateBooking();
  const checkoutMutation = useCheckout();

  const today = new Date().toISOString().split('T')[0];
  const days = startDate && endDate ? calculateDays(startDate, endDate) : 0;
  const total = days > 0 ? days * parseFloat(car.dailyRate) : 0;

  async function handleBook() {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/cars/${car.id}`);
      return;
    }
    if (!startDate || !endDate) {
      toast.error('Please select pick-up and return dates');
      return;
    }
    if (days <= 0) {
      toast.error('Return date must be after pick-up date');
      return;
    }
    try {
      const booking = await createBooking.mutateAsync({ carId: car.id, startDate, endDate });
      const { checkoutUrl } = await checkoutMutation.mutateAsync(booking.id);
      window.location.href = checkoutUrl;
    } catch {
      // Errors handled by QueryProvider global MutationCache onError
    }
  }

  const isPending = createBooking.isPending || checkoutMutation.isPending;
  const notVerified = isAuthenticated && profile && !profile.documentVerified;

  return (
    <div className="space-y-4">
      {notVerified && (
        <div className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800">
          <Warning className="h-4 w-4 mt-0.5 flex-shrink-0 text-amber-600" weight="light" />
          <span>
            Your documents are not yet verified. Upload your driver&apos;s license and ID in{' '}
            <Link href="/documents" className="underline font-medium">Documents</Link> before booking.
          </span>
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="bf-start" className="text-sm text-orange-950">Pick-up date</Label>
        <Input
          id="bf-start"
          type="date"
          min={today}
          value={startDate}
          className="border-orange-200 focus-visible:ring-orange-500 rounded-xl"
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="bf-end" className="text-sm text-orange-950">Return date</Label>
        <Input
          id="bf-end"
          type="date"
          min={startDate || today}
          value={endDate}
          className="border-orange-200 focus-visible:ring-orange-500 rounded-xl"
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {days > 0 && (
        <div className="rounded-xl bg-orange-50 border border-orange-100 p-3 space-y-1 text-sm">
          <div className="flex justify-between text-orange-700">
            <span>{days} day{days !== 1 ? 's' : ''} × {formatCurrency(car.dailyRate)}</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <div className="flex justify-between font-semibold text-orange-950 pt-1.5 border-t border-orange-100">
            <span>Total</span>
            <span className="text-orange-600">{formatCurrency(total)}</span>
          </div>
        </div>
      )}

      <Button
        className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        onClick={handleBook}
        disabled={isPending || (isAuthenticated && notVerified === true)}
      >
        {isPending ? 'Processing…' : isAuthenticated ? 'Book Now' : 'Sign In to Book'}
      </Button>
    </div>
  );
}
