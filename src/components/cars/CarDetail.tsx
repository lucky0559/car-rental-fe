import Image from 'next/image';
import { Users, Lightning, GasPump } from '@phosphor-icons/react/dist/ssr';
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { getCarImageUrl } from '@/lib/car-images';

const statusConfig: Record<string, { label: string; className: string }> = {
  AVAILABLE:   { label: 'Available',   className: 'bg-emerald-100 text-emerald-800 border border-emerald-200' },
  BOOKED:      { label: 'Booked',      className: 'bg-amber-100 text-amber-800 border border-amber-200' },
  MAINTENANCE: { label: 'Maintenance', className: 'bg-red-100 text-red-800 border border-red-200' },
  INACTIVE:    { label: 'Inactive',    className: 'bg-gray-100 text-gray-700 border border-gray-200' },
};

export function CarDetail({ car }: { car: Car }) {
  const status = statusConfig[car.status] ?? { label: car.status, className: 'bg-orange-100 text-orange-800' };
  const imageUrl = getCarImageUrl(car.make, car.model);

  return (
    <div className="space-y-4">
      {/* Car image */}
      <div className="rounded-[1.25rem] overflow-hidden bg-orange-50 aspect-video relative">
        <Image
          src={imageUrl}
          alt={`${car.make} ${car.model}`}
          fill
          className="object-cover"
          unoptimized
          priority
        />
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold tracking-tight text-stone-900">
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

      <div className="font-mono text-2xl font-bold text-orange-600">
        {formatCurrency(car.dailyRate)}
        <span className="text-sm font-sans font-normal text-orange-700"> / day</span>
      </div>
    </div>
  );
}
