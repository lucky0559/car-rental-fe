import Link from 'next/link';
import { Car as CarIcon } from '@phosphor-icons/react';
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CarCardProps {
  car: Car;
  index?: number;
  featured?: boolean;
}

export function CarCard({ car, index = 0, featured = false }: CarCardProps) {
  return (
    <div
      className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100 animate-fade-up"
      style={{ animationDelay: `calc(${index} * 80ms)` }}
    >
      <div className={`rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] overflow-hidden`}>
        {/* Car image area */}
        <div className={`bg-orange-50 flex items-center justify-center ${featured ? 'h-44' : 'h-36'}`}>
          <CarIcon className="h-16 w-16 text-orange-200" weight="light" />
        </div>
        {/* Content */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold tracking-tight text-orange-950">
              {car.make} {car.model}
            </h3>
            <p className="text-sm text-orange-700">{car.year}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700">{car.seats} seats</span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700">{car.transmission}</span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700">{car.fuelType}</span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div>
              <span className="text-lg font-bold text-orange-600">{formatCurrency(car.dailyRate)}</span>
              <span className="text-xs text-orange-700"> /day</span>
            </div>
            <Link href={`/cars/${car.id}`}>
              <Button
                size="sm"
                className="rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
