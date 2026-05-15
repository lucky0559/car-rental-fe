import { Car as CarIcon } from '@phosphor-icons/react';
import { Car } from '@/types/cars';
import { CarCard } from './CarCard';
import { Skeleton } from '@/components/ui/skeleton';

interface CarGridProps {
  cars: Car[];
  isLoading?: boolean;
}

export function CarGrid({ cars, isLoading }: CarGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Skeleton className="h-[280px] rounded-[1.5rem] bg-orange-100/60" />
        </div>
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-[240px] rounded-[1.5rem] bg-orange-100/60" />
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center gap-3">
        <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-6">
            <CarIcon className="h-10 w-10 text-orange-200 mx-auto mb-3" weight="light" />
            <p className="text-orange-950 font-medium text-center">No cars available</p>
            <p className="text-sm text-orange-700 text-center mt-1">Try adjusting your filters or dates</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {cars.map((car, index) => (
        <div key={car.id} className={index === 0 ? 'md:col-span-2' : ''}>
          <CarCard car={car} index={index} featured={index === 0} />
        </div>
      ))}
    </div>
  );
}
