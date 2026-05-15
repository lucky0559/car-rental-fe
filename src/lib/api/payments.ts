import api from '@/lib/axios';
import { CheckoutResponse, Payment } from '@/types/payments';

export async function checkout(bookingId: string): Promise<CheckoutResponse> {
  const { data } = await api.post('/payments/checkout', { bookingId });
  return data.data;
}

export async function getPayment(id: string): Promise<Payment> {
  const { data } = await api.get(`/payments/${id}`);
  return data.data;
}
