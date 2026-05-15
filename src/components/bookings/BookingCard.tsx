'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CaretRight } from '@phosphor-icons/react';
import { Booking, BookingStatus } from '@/types/bookings';
import { formatCurrency, formatDateShort } from '@/lib/utils';
import { BookingStatusBadge } from './BookingStatusBadge';
import { getCarImageUrl } from '@/lib/car-images';

const STATUS_BORDER: Record<BookingStatus, string> = {
  PENDING: 'border-l-amber-400',
  CONFIRMED: 'border-l-green-500',
  COMPLETED: 'border-l-blue-400',
  CANCELLED: 'border-l-red-400',
};

interface BookingCardProps {
  booking: Booking;
  index?: number;
}

export function BookingCard({ booking, index = 0 }: BookingCardProps) {
  const carName = booking.car
    ? `${booking.car.make} ${booking.car.model}`
    : `Car #${booking.carId.slice(0, 8)}`;

  const imageUrl = booking.car
    ? getCarImageUrl(booking.car.make, booking.car.model)
    : getCarImageUrl('', '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 4) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -2, scale: 1.01, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
    >
      <Link
        href={`/bookings/${booking.id}`}
        className={`block rounded-[1.25rem] bg-white overflow-hidden border-l-4 ${STATUS_BORDER[booking.status] ?? 'border-l-orange-300'}
          shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(234,88,12,0.06)]
          hover:shadow-[0_8px_24px_rgba(0,0,0,0.10),0_0_0_1px_rgba(234,88,12,0.10)]
          transition-shadow duration-300`}
      >
        <div className="flex items-stretch">
          {/* Thumbnail */}
          <div className="relative w-24 flex-shrink-0 bg-orange-50">
            <Image
              src={imageUrl}
              alt={carName}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex items-start justify-between gap-3 min-w-0">
            <div className="flex-1 min-w-0">
              <h3 className="font-serif font-semibold tracking-tight text-stone-900 truncate">
                {carName}
              </h3>
              <p className="text-sm text-orange-700 mt-0.5 font-mono">
                {formatDateShort(booking.startDate)} → {formatDateShort(booking.endDate)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <BookingStatusBadge status={booking.status} />
              <span className="text-sm font-bold text-orange-600 font-mono">
                {formatCurrency(booking.totalPrice)}
              </span>
            </div>
          </div>

          <div className="flex items-center pr-4 text-orange-300">
            <CaretRight className="h-4 w-4" weight="light" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
