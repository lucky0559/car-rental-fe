'use client';

import { motion } from 'framer-motion';
import { Car as CarIcon } from '@phosphor-icons/react';
import { Car } from '@/types/cars';
import { CarCard } from './CarCard';
import { Skeleton } from '@/components/ui/skeleton';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

interface CarGridProps {
  cars: Car[];
  isLoading?: boolean;
}

export function CarGrid({ cars, isLoading }: CarGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <Skeleton className="h-[340px] rounded-[1.25rem] bg-orange-100/60" />
        </div>
        <Skeleton className="h-[340px] rounded-[1.25rem] bg-orange-100/60" />
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-[280px] rounded-[1.25rem] bg-orange-100/60" />
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center gap-3">
        <div className="rounded-[1.25rem] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-8 text-center">
          <CarIcon className="h-12 w-12 text-orange-200 mx-auto mb-3" weight="light" />
          <p className="font-serif text-lg font-semibold text-stone-900">No cars available</p>
          <p className="text-sm text-orange-700 mt-1">Try adjusting your filters or dates</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-3 gap-4"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {cars.map((car, index) => (
        <motion.div
          key={car.id}
          className={index === 0 ? 'md:col-span-2' : ''}
          variants={item}
        >
          <CarCard car={car} index={index} featured={index === 0} />
        </motion.div>
      ))}
    </motion.div>
  );
}
