'use client';

import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';
import { useBooking } from '@/hooks/useBookings';
import { BookingDetail } from '@/components/bookings/BookingDetail';

export default function BookingDetailPage({ params }: { params: { id: string } }) {
  const { data: booking, isLoading, isError } = useBooking(params.id);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Header skeleton */}
        <div className="flex items-start gap-4">
          <Skeleton className="h-5 w-12 mt-1" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
        </div>

        {/* Details card skeleton */}
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-4">
            <Skeleton className="h-4 w-32" />
            <div className="grid grid-cols-2 gap-4">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="space-y-1">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-24" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Car info skeleton */}
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-4">
            <Skeleton className="h-4 w-40" />
            <div className="grid grid-cols-2 gap-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-1">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-24" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (isError || !booking) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-orange-950 mb-2">Booking not found</p>
        <p className="text-sm text-orange-700 mb-6">
          The booking you&apos;re looking for doesn&apos;t exist or you don&apos;t have access.
        </p>
        <Link
          href="/bookings"
          className="inline-flex items-center rounded-full bg-orange-600 px-5 py-2 text-sm font-medium text-white hover:bg-orange-700 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          View All Bookings
        </Link>
      </div>
    );
  }

  return <BookingDetail booking={booking} />;
}
