import api from '@/lib/axios';
import { Car, SearchCarsParams } from '@/types/cars';
import { PaginatedData } from '@/types/common';

export async function searchCars(params: SearchCarsParams): Promise<PaginatedData<Car>> {
  const { data } = await api.get('/fleet/cars', { params });
  return data.data;
}

export async function getCar(id: string): Promise<Car> {
  const { data } = await api.get(`/fleet/cars/${id}`);
  return data.data;
}

export async function getCarAvailability(
  id: string,
  startDate: string,
  endDate: string
): Promise<{ available: boolean }> {
  const { data } = await api.get(`/fleet/cars/${id}/availability`, {
    params: { startDate, endDate },
  });
  return data.data;
}
