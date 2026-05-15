'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BookingStatus } from '@/types/bookings';
import { useBookings } from '@/hooks/useBookings';
import { BookingCard } from '@/components/bookings/BookingCard';
import { Skeleton } from '@/components/ui/skeleton';

const STATUS_FILTERS: { label: string; value: BookingStatus | 'ALL' }[] = [
  { label: 'All', value: 'ALL' },
  { label: 'Pending', value: 'PENDING' },
  { label: 'Confirmed', value: 'CONFIRMED' },
  { label: 'Completed', value: 'COMPLETED' },
  { label: 'Cancelled', value: 'CANCELLED' },
];

export default function BookingsPage() {
  const [activeFilter, setActiveFilter] = useState<BookingStatus | 'ALL'>('ALL');
  const { data: bookings, isLoading } = useBookings();

  const filtered =
    activeFilter === 'ALL'
      ? (bookings ?? [])
      : (bookings ?? []).filter((b) => b.status === activeFilter);

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase mb-1">
          Your Trips
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-orange-950">My Bookings</h1>
      </div>

      {/* Status filter tabs */}
      <div className="flex flex-wrap gap-1.5">
        {STATUS_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setActiveFilter(f.value)}
            className={
              activeFilter === f.value
                ? 'bg-orange-600 text-white rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
                : 'text-orange-800 hover:text-orange-600 px-4 py-1.5 text-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
            }
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
              <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-40" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Skeleton className="h-5 w-20 rounded-full" />
                    <Skeleton className="h-4 w-16" />
                  </div>
                </div>
                <div className="flex justify-end">
                  <Skeleton className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-semibold text-orange-950 mb-2">No bookings yet</p>
          <p className="text-sm text-orange-700 mb-6">
            {activeFilter === 'ALL'
              ? "You haven't made any bookings yet."
              : `No ${activeFilter.toLowerCase()} bookings found.`}
          </p>
          <Link
            href="/"
            className="inline-flex items-center rounded-full bg-orange-600 px-5 py-2 text-sm font-medium text-white hover:bg-orange-700 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            Browse Cars
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((booking, i) => (
            <BookingCard key={booking.id} booking={booking} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
