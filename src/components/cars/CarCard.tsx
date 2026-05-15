'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { getCarImageUrl } from '@/lib/car-images';

interface CarCardProps {
  car: Car;
  index?: number;
  featured?: boolean;
}

export function CarCard({ car, index = 0, featured = false }: CarCardProps) {
  const imageUrl = getCarImageUrl(car.make, car.model);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 5) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
      className="group rounded-[1.25rem] bg-white overflow-hidden
        shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(234,88,12,0.06)]
        hover:shadow-[0_12px_40px_rgba(0,0,0,0.12),0_0_0_1px_rgba(234,88,12,0.12)]
        transition-shadow duration-300"
    >
      {/* Image */}
      <div className={`relative overflow-hidden bg-orange-50 ${featured ? 'h-56' : 'h-44'}`}>
        <Image
          src={imageUrl}
          alt={`${car.make} ${car.model}`}
          fill
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
          unoptimized
        />
        {/* Price overlay */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 shadow-sm">
          <span className="font-mono text-sm font-bold text-orange-600">
            {formatCurrency(car.dailyRate)}
          </span>
          <span className="text-xs text-orange-700">/day</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="font-serif text-lg font-semibold tracking-tight text-stone-900 leading-tight">
            {car.make} {car.model}
          </h3>
          <p className="text-sm text-orange-700/80 mt-0.5">{car.year}</p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-500 mb-4">
          <span>{car.seats} seats</span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span>{car.transmission}</span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span>{car.fuelType}</span>
        </div>

        <Link href={`/cars/${car.id}`}>
          <Button
            size="sm"
            className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white
              transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.97]"
          >
            View Details
          </Button>
        </Link>
      </div>
    </motion.div>
  );
}
