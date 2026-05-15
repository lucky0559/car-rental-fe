import Link from 'next/link';
import { CaretRight } from '@phosphor-icons/react';
import { Booking } from '@/types/bookings';
import { formatCurrency, formatDateShort } from '@/lib/utils';
import { BookingStatusBadge } from './BookingStatusBadge';

interface BookingCardProps {
  booking: Booking;
  index?: number;
}

export function BookingCard({ booking, index = 0 }: BookingCardProps) {
  const carName = booking.car
    ? `${booking.car.make} ${booking.car.model}`
    : `Car #${booking.carId.slice(0, 8)}`;

  return (
    <Link
      href={`/bookings/${booking.id}`}
      className="block p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100 animate-fade-up transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:shadow-md active:scale-[0.98]"
      style={{ animationDelay: `calc(${index} * 80ms)` }}
    >
      <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold tracking-tight text-orange-950 truncate">{carName}</h3>
            <p className="text-sm text-orange-700 mt-0.5">
              {formatDateShort(booking.startDate)} → {formatDateShort(booking.endDate)}
            </p>
          </div>
          <div className="flex flex-col items-end gap-2 flex-shrink-0">
            <BookingStatusBadge status={booking.status} />
            <span className="text-sm font-semibold text-orange-600">
              {formatCurrency(booking.totalPrice)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-end mt-3 text-orange-400">
          <CaretRight className="h-4 w-4" weight="light" />
        </div>
      </div>
    </Link>
  );
}
