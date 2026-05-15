'use client';

import { useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';
import { CaretLeft, Car as CarIcon, CalendarBlank, CurrencyCircleDollar } from '@phosphor-icons/react';
import { Booking } from '@/types/bookings';
import { PaymentStatus } from '@/types/payments';
import { useCancelBooking } from '@/hooks/useBookings';
import { formatCurrency, formatDate, calculateDays } from '@/lib/utils';
import { BookingStatusBadge } from './BookingStatusBadge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';

const paymentStatusConfig: Record<PaymentStatus, { label: string; className: string }> = {
  PENDING: {
    label: 'Pending',
    className: 'bg-amber-50 text-amber-700 border border-amber-200',
  },
  COMPLETED: {
    label: 'Paid',
    className: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  },
  FAILED: {
    label: 'Failed',
    className: 'bg-red-50 text-red-700 border border-red-200',
  },
  REFUNDED: {
    label: 'Refunded',
    className: 'bg-blue-50 text-blue-700 border border-blue-200',
  },
};

interface BookingDetailProps {
  booking: Booking;
}

export function BookingDetail({ booking }: BookingDetailProps) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('');
  const cancelBooking = useCancelBooking(booking.id);

  const carName = booking.car
    ? `${booking.car.make} ${booking.car.model}`
    : `Car #${booking.carId.slice(0, 8)}`;

  const days = calculateDays(booking.startDate, booking.endDate);
  const canCancel = booking.status === 'PENDING' || booking.status === 'CONFIRMED';

  async function handleCancel() {
    if (reason.length < 10) return;
    try {
      await cancelBooking.mutateAsync({ reason });
      toast.success('Booking cancelled successfully.');
      setOpen(false);
      setReason('');
    } catch {
      toast.error('Failed to cancel booking. Please try again.');
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start gap-4">
        <Link
          href="/bookings"
          className="flex items-center gap-1 text-sm text-orange-600 hover:text-orange-700 mt-1 flex-shrink-0 transition-colors"
        >
          <CaretLeft className="h-4 w-4" weight="light" />
          Back
        </Link>
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-orange-950 truncate">{carName}</h1>
          <div className="mt-1">
            <BookingStatusBadge status={booking.status} />
          </div>
        </div>
      </div>

      {/* Details card */}
      <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
        <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-4">
          <div className="flex items-center gap-2 text-orange-700">
            <CalendarBlank className="h-4 w-4 flex-shrink-0" weight="light" />
            <span className="text-sm font-medium">Booking Details</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Pick-up</p>
              <p className="text-sm font-semibold text-orange-950">{formatDate(booking.startDate)}</p>
            </div>
            <div>
              <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Return</p>
              <p className="text-sm font-semibold text-orange-950">{formatDate(booking.endDate)}</p>
            </div>
            <div>
              <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Duration</p>
              <p className="text-sm font-semibold text-orange-950">
                {days} day{days !== 1 ? 's' : ''}
              </p>
            </div>
            <div>
              <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Total Amount</p>
              <p className="text-sm font-semibold text-orange-600">
                {formatCurrency(booking.totalPrice)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Car info card */}
      {booking.car && (
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-4">
            <div className="flex items-center gap-2 text-orange-700">
              <CarIcon className="h-4 w-4 flex-shrink-0" weight="light" />
              <span className="text-sm font-medium">Vehicle Information</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Make</p>
                <p className="text-sm font-semibold text-orange-950">{booking.car.make}</p>
              </div>
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Model</p>
                <p className="text-sm font-semibold text-orange-950">{booking.car.model}</p>
              </div>
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Transmission</p>
                <p className="text-sm font-semibold text-orange-950 capitalize">
                  {booking.car.transmission.toLowerCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Fuel Type</p>
                <p className="text-sm font-semibold text-orange-950 capitalize">
                  {booking.car.fuelType.toLowerCase()}
                </p>
              </div>
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Seats</p>
                <p className="text-sm font-semibold text-orange-950">{booking.car.seats}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Payment info */}
      {booking.payment && (
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-4">
            <div className="flex items-center gap-2 text-orange-700">
              <CurrencyCircleDollar className="h-4 w-4 flex-shrink-0" weight="light" />
              <span className="text-sm font-medium">Payment Information</span>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Amount</p>
                <p className="text-sm font-semibold text-orange-950">
                  {formatCurrency(booking.payment.amount)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-1">Status</p>
                {(() => {
                  const cfg = paymentStatusConfig[booking.payment!.status] ?? {
                    label: booking.payment!.status,
                    className: 'bg-gray-50 text-gray-700 border border-gray-200',
                  };
                  return (
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${cfg.className}`}>
                      {cfg.label}
                    </span>
                  );
                })()}
              </div>
            </div>
            {booking.payment.paymongoReference && (
              <div>
                <p className="text-xs text-orange-500 uppercase tracking-wide mb-0.5">Reference</p>
                <p className="text-xs font-mono text-orange-800 break-all">
                  {booking.payment.paymongoReference}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Cancel section */}
      {canCancel && (
        <div className="pt-2">
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger
              render={
                <Button
                  variant="outline"
                  className="border-red-200 text-red-600 hover:bg-red-50 rounded-full active:scale-[0.98] w-full"
                />
              }
            >
              Cancel Booking
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cancel Booking</DialogTitle>
                <DialogDescription>
                  Please provide a reason for cancellation. This action cannot be undone.
                </DialogDescription>
              </DialogHeader>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe why you need to cancel this booking..."
                rows={4}
                className="w-full rounded-xl border border-orange-200 bg-white px-3 py-2 text-sm text-orange-950 placeholder:text-orange-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              />
              {reason.length > 0 && reason.length < 10 && (
                <p className="text-xs text-red-500 -mt-2">
                  Reason must be at least 10 characters ({reason.length}/10)
                </p>
              )}
              <DialogFooter>
                <DialogClose render={<Button variant="outline" className="rounded-full" />}>
                  Keep Booking
                </DialogClose>
                <Button
                  onClick={handleCancel}
                  disabled={reason.length < 10 || cancelBooking.isPending}
                  className="rounded-full bg-red-600 hover:bg-red-700 text-white active:scale-[0.98]"
                >
                  {cancelBooking.isPending ? 'Cancelling...' : 'Cancel Booking'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
}
