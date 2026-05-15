export type Transmission = 'MANUAL' | 'AUTOMATIC';
export type FuelType = 'GASOLINE' | 'DIESEL' | 'HYBRID' | 'ELECTRIC';
export type CarStatus = 'AVAILABLE' | 'BOOKED' | 'MAINTENANCE' | 'INACTIVE';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  dailyRate: string;
  seats: number;
  transmission: Transmission;
  fuelType: FuelType;
  status: CarStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SearchCarsParams {
  startDate?: string;
  endDate?: string;
  seats?: number;
  transmission?: Transmission;
  fuelType?: FuelType;
  page?: number;
  limit?: number;
}
