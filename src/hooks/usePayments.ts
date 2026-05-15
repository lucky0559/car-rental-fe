import { useQuery, useMutation } from '@tanstack/react-query';
import { checkout, getPayment } from '@/lib/api/payments';

export function useCheckout() {
  return useMutation({
    mutationFn: (bookingId: string) => checkout(bookingId),
  });
}

export function usePayment(id: string) {
  return useQuery({
    queryKey: ['payments', id],
    queryFn: () => getPayment(id),
    enabled: !!id,
  });
}
