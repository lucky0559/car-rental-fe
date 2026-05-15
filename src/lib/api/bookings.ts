import api from '@/lib/axios';
import { Booking, CreateBookingRequest, CancelBookingRequest, BookingStatus } from '@/types/bookings';

export async function createBooking(body: CreateBookingRequest): Promise<Booking> {
  const { data } = await api.post('/bookings', body);
  return data.data;
}

export async function listBookings(status?: BookingStatus): Promise<Booking[]> {
  const { data } = await api.get('/bookings', { params: status ? { status } : {} });
  return data.data;
}

export async function getBooking(id: string): Promise<Booking> {
  const { data } = await api.get(`/bookings/${id}`);
  return data.data;
}

export async function cancelBooking(id: string, body: CancelBookingRequest): Promise<Booking> {
  const { data } = await api.put(`/bookings/${id}/cancel`, body);
  return data.data;
}
