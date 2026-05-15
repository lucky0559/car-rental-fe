import { useQuery } from '@tanstack/react-query';
import { searchCars, getCar, getCarAvailability } from '@/lib/api/cars';
import { SearchCarsParams } from '@/types/cars';

export function useSearchCars(params: SearchCarsParams) {
  return useQuery({
    queryKey: ['cars', params],
    queryFn: () => searchCars(params),
  });
}

export function useCar(id: string) {
  return useQuery({
    queryKey: ['cars', id],
    queryFn: () => getCar(id),
    enabled: !!id,
  });
}

export function useCarAvailability(id: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ['cars', id, 'availability', startDate, endDate],
    queryFn: () => getCarAvailability(id, startDate!, endDate!),
    enabled: !!id && !!startDate && !!endDate,
  });
}
