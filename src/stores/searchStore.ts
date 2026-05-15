import { create } from 'zustand';
import { Transmission, FuelType } from '@/types/cars';

interface SearchFilters {
  startDate: string | null;
  endDate: string | null;
  transmission: Transmission | null;
  fuelType: FuelType | null;
  seats: number | null;
}

interface SearchState extends SearchFilters {
  setFilters: (filters: Partial<SearchFilters>) => void;
  reset: () => void;
}

const initialFilters: SearchFilters = {
  startDate: null,
  endDate: null,
  transmission: null,
  fuelType: null,
  seats: null,
};

export const useSearchStore = create<SearchState>((set) => ({
  ...initialFilters,
  setFilters: (filters) => set((state) => ({ ...state, ...filters })),
  reset: () => set(initialFilters),
}));
