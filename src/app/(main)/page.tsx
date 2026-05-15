'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useSearchStore } from '@/stores/searchStore';
import { useSearchCars } from '@/hooks/useCars';
import { CarFilters } from '@/components/cars/CarFilters';
import { CarGrid } from '@/components/cars/CarGrid';
import { Button } from '@/components/ui/button';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

const heroWords = ['Find', 'your', 'perfect', 'ride.'];

export default function HomePage() {
  const [committed, setCommitted] = useState(() => {
    const { startDate, endDate, transmission, fuelType, seats } = useSearchStore.getState();
    return { startDate, endDate, transmission, fuelType, seats, page: 1 };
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

  const handleSearch = useCallback(() => {
    const { startDate, endDate, transmission, fuelType, seats } = useSearchStore.getState();
    setCommitted({ startDate, endDate, transmission, fuelType, seats, page: 1 });
  }, []);

  const cars = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="pt-4 pb-2">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="text-[10px] uppercase tracking-[0.25em] font-medium text-orange-500 mb-3"
        >
          DriveEasy · Car Rental
        </motion.p>

        <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1] mb-4 flex flex-wrap gap-x-4">
          {heroWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={word === 'perfect' ? 'text-orange-600' : ''}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-stone-500 text-base max-w-md leading-relaxed"
        >
          Search available cars, choose your dates, and get on the road today.
        </motion.p>
      </div>

      {/* Search filters */}
      <CarFilters onSearch={handleSearch} />

      {/* Results */}
      <div>
        {pagination && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-sm text-orange-700 mb-4 tracking-tight"
          >
            {pagination.total} car{pagination.total !== 1 ? 's' : ''} available
          </motion.p>
        )}
        <CarGrid cars={cars} isLoading={isLoading} />
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40 transition-all duration-300"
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
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40 transition-all duration-300"
            disabled={committed.page === pagination.totalPages}
            onClick={() =>
              setCommitted((c) => ({
                ...c,
                page: Math.min(pagination.totalPages, c.page + 1),
              }))
            }
          >
            <CaretRight className="h-4 w-4" weight="light" />
          </Button>
        </div>
      )}
    </div>
  );
}
