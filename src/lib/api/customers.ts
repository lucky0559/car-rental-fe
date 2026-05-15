import api from '@/lib/axios';
import { CustomerProfile, UpdateProfileRequest } from '@/types/customers';
import { Booking } from '@/types/bookings';

export async function getProfile(): Promise<CustomerProfile> {
  const { data } = await api.get('/customers/profile');
  return data.data;
}

export async function updateProfile(body: UpdateProfileRequest): Promise<CustomerProfile> {
  const { data } = await api.put('/customers/profile', body);
  return data.data;
}

export async function getRentalHistory(): Promise<Booking[]> {
  const { data } = await api.get('/customers/rental-history');
  return data.data;
}
