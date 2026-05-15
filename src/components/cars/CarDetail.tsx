import { Car as CarIcon, Users, Lightning, GasPump } from '@phosphor-icons/react';
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const statusConfig: Record<string, { label: string; className: string }> = {
  AVAILABLE:   { label: 'Available',   className: 'bg-emerald-100 text-emerald-800 border border-emerald-200' },
  BOOKED:      { label: 'Booked',      className: 'bg-amber-100 text-amber-800 border border-amber-200' },
  MAINTENANCE: { label: 'Maintenance', className: 'bg-red-100 text-red-800 border border-red-200' },
  INACTIVE:    { label: 'Inactive',    className: 'bg-gray-100 text-gray-700 border border-gray-200' },
};

export function CarDetail({ car }: { car: Car }) {
  const status = statusConfig[car.status] ?? { label: car.status, className: 'bg-orange-100 text-orange-800' };

  return (
    <div className="space-y-4">
      <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
        <div className="rounded-[calc(1.5rem-0.375rem)] bg-orange-50 h-52 flex items-center justify-center">
          <CarIcon className="h-24 w-24 text-orange-200" weight="light" />
        </div>
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-orange-950">
            {car.make} {car.model}
          </h1>
          <p className="text-orange-700">{car.year}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${status.className}`}>
          {status.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 text-orange-600" weight="light" />
          <span className="text-orange-800">{car.seats} seats</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Lightning className="h-4 w-4 text-orange-600" weight="light" />
          <span className="text-orange-800">{car.transmission}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <GasPump className="h-4 w-4 text-orange-600" weight="light" />
          <span className="text-orange-800">{car.fuelType}</span>
        </div>
      </div>

      <Separator className="bg-orange-100" />

      <div className="text-2xl font-bold text-orange-600">
        {formatCurrency(car.dailyRate)}
        <span className="text-sm font-normal text-orange-700"> / day</span>
      </div>
    </div>
  );
}
