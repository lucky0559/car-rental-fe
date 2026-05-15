import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listBookings, getBooking, createBooking, cancelBooking } from '@/lib/api/bookings';
import { BookingStatus, CreateBookingRequest, CancelBookingRequest } from '@/types/bookings';

export function useBookings(status?: BookingStatus) {
  return useQuery({
    queryKey: ['bookings', status],
    queryFn: () => listBookings(status),
  });
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: ['bookings', id],
    queryFn: () => getBooking(id),
    enabled: !!id,
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateBookingRequest) => createBooking(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export function useCancelBooking(bookingId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CancelBookingRequest) => cancelBooking(bookingId, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['bookings'] });
      qc.invalidateQueries({ queryKey: ['bookings', bookingId] });
    },
  });
}
