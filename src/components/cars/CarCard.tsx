'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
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
      whileHover={{ scale: 1.02, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
      className="group rounded-[1.25rem] bg-white overflow-hidden
        shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(234,88,12,0.06)]
        hover:shadow-[0_12px_40px_rgba(0,0,0,0.12),0_0_0_1px_rgba(234,88,12,0.12)]
        transition-shadow duration-300"
    >
      {/* Image — 16/9 aspect ratio */}
      <div className={`relative aspect-[16/9] overflow-hidden bg-orange-50 rounded-t-[1.25rem]${featured ? ' featured' : ''}`}>
        <Image
          src={imageUrl}
          alt={`${car.make} ${car.model}`}
          fill
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          sizes={featured ? '(max-width: 768px) 100vw, 66vw' : '(max-width: 768px) 100vw, 33vw'}
          unoptimized
        />
      </div>

      {/* 3px orange accent line */}
      <div className="h-[3px] bg-orange-600" />

      {/* Content */}
      <div className="p-4">
        <div className="mb-3">
          <h3 className="font-serif text-lg font-semibold tracking-tight text-stone-900 leading-tight">
            {car.make} {car.model}
          </h3>
          <p className="text-sm text-orange-700/80 mt-0.5">{car.year}</p>
          {/* Price in large serif */}
          <p className="font-serif text-2xl font-semibold text-orange-600 mt-1">
            {formatCurrency(car.dailyRate)}
            <span className="text-sm font-sans font-normal text-stone-500">/day</span>
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-stone-500 mb-3">
          <span>{car.seats} seats</span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span>{car.transmission}</span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span>{car.fuelType}</span>
        </div>

        {/* Slide-up ghost CTA on hover */}
        <div className="overflow-hidden">
          <div className="translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 ease-out">
            <Link
              href={`/cars/${car.id}`}
              className="block w-full rounded-full border border-orange-600 py-2 text-center text-sm font-medium text-orange-600 hover:bg-orange-600 hover:text-white transition-colors duration-200"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
