'use client';

import { useState } from 'react';
import { useSearchStore } from '@/stores/searchStore';
import { useSearchCars } from '@/hooks/useCars';
import { CarFilters } from '@/components/cars/CarFilters';
import { CarGrid } from '@/components/cars/CarGrid';
import { Button } from '@/components/ui/button';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

export default function HomePage() {
  const { startDate, endDate, transmission, fuelType, seats } = useSearchStore();
  const [committed, setCommitted] = useState({
    startDate,
    endDate,
    transmission,
    fuelType,
    seats,
    page: 1,
  });

  const { data, isLoading } = useSearchCars({
    startDate: committed.startDate ?? undefined,
    endDate: committed.endDate ?? undefined,
    transmission: committed.transmission ?? undefined,
    fuelType: committed.fuelType ?? undefined,
    seats: committed.seats ?? undefined,
    page: committed.page,
    limit: 9,
  });

  function handleSearch() {
    setCommitted({ startDate, endDate, transmission, fuelType, seats, page: 1 });
  }

  const cars = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <div className="space-y-8">
      <CarFilters onSearch={handleSearch} />

      <div>
        {pagination && (
          <p className="text-sm text-orange-700 mb-4 tracking-tight">
            {pagination.total} car{pagination.total !== 1 ? 's' : ''} available
          </p>
        )}
        <CarGrid cars={cars} isLoading={isLoading} />
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            disabled={committed.page === 1}
            onClick={() => setCommitted((c) => ({ ...c, page: Math.max(1, c.page - 1) }))}
          >
            <CaretLeft className="h-4 w-4" weight="light" />
          </Button>
          <span className="text-sm text-orange-800 font-medium">
            {committed.page} / {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            disabled={committed.page === pagination.totalPages}
            onClick={() => setCommitted((c) => ({ ...c, page: Math.min(pagination.totalPages, c.page + 1) }))}
          >
            <CaretRight className="h-4 w-4" weight="light" />
          </Button>
        </div>
      )}
    </div>
  );
}
