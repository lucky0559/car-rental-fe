import { describe, it, expect, beforeEach } from 'vitest';
import { useSearchStore } from '@/stores/searchStore';

describe('searchStore', () => {
  beforeEach(() => {
    useSearchStore.setState({
      startDate: null,
      endDate: null,
      transmission: null,
      fuelType: null,
      seats: null,
    });
  });

  it('setFilters updates only specified fields', () => {
    useSearchStore.getState().setFilters({ startDate: '2025-06-01', seats: 5 });
    const state = useSearchStore.getState();
    expect(state.startDate).toBe('2025-06-01');
    expect(state.seats).toBe(5);
    expect(state.endDate).toBeNull();
  });

  it('reset clears all filters', () => {
    useSearchStore.getState().setFilters({ startDate: '2025-06-01', transmission: 'AUTOMATIC' });
    useSearchStore.getState().reset();
    const state = useSearchStore.getState();
    expect(state.startDate).toBeNull();
    expect(state.transmission).toBeNull();
  });
});
