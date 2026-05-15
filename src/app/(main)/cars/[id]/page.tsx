'use client';

import Link from 'next/link';
import { CaretLeft } from '@phosphor-icons/react';
import { useCar } from '@/hooks/useCars';
import { CarDetail } from '@/components/cars/CarDetail';
import { BookingForm } from '@/components/bookings/BookingForm';
import { Skeleton } from '@/components/ui/skeleton';

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: car, isLoading, isError } = useCar(id);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-6 w-24 rounded-full bg-orange-100" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Skeleton className="h-52 rounded-[1.5rem] bg-orange-100/60" />
            <Skeleton className="h-8 w-48 rounded-full bg-orange-100" />
            <Skeleton className="h-20 rounded-xl bg-orange-100" />
          </div>
          <Skeleton className="h-80 rounded-[1.5rem] bg-orange-100/60" />
        </div>
      </div>
    );
  }

  if (isError || !car) {
    return (
      <div className="text-center py-20 text-orange-800">
        Car not found.{' '}
        <Link href="/" className="text-orange-600 underline">Browse all cars</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-orange-700 hover:text-orange-600 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
      >
        <CaretLeft className="h-4 w-4" weight="light" /> Back to cars
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CarDetail car={car} />

        {/* Booking form in double-bezel card */}
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] p-6">
            <div className="mb-5">
              <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-orange-600 mb-1">Reservation</p>
              <h2 className="text-lg font-semibold tracking-tight text-orange-950">Book this car</h2>
            </div>
            <BookingForm car={car} />
          </div>
        </div>
      </div>
    </div>
  );
}
