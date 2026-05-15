'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { useSearchStore } from '@/stores/searchStore';
import { Button } from '@/components/ui/button';
import { Transmission, FuelType } from '@/types/cars';

interface CarFiltersProps {
  onSearch: () => void;
}

const TRANSMISSION_CHIPS: { label: string; value: Transmission | '' }[] = [
  { label: 'Any', value: '' },
  { label: 'Automatic', value: 'AUTOMATIC' },
  { label: 'Manual', value: 'MANUAL' },
];

const FUEL_CHIPS: { label: string; value: FuelType | '' }[] = [
  { label: 'Any', value: '' },
  { label: 'Gasoline', value: 'GASOLINE' },
  { label: 'Electric', value: 'ELECTRIC' },
  { label: 'Hybrid', value: 'HYBRID' },
  { label: 'Diesel', value: 'DIESEL' },
];

const SEATS_CHIPS: { label: string; value: number | null }[] = [
  { label: 'Any', value: null },
  { label: '2+', value: 2 },
  { label: '4+', value: 4 },
  { label: '5+', value: 5 },
  { label: '7+', value: 7 },
];

export function CarFilters({ onSearch }: CarFiltersProps) {
  const { startDate, endDate, transmission, fuelType, seats, setFilters, reset } =
    useSearchStore();

  const [today, setToday] = useState('');
  useEffect(() => {
    setToday(new Date().toISOString().split('T')[0]);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[1.25rem] bg-white
        shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(234,88,12,0.06)] p-5 space-y-4"
    >
      {/* Date pill pair */}
      <div className="flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50/40 px-4 py-2 w-fit">
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-widest text-stone-400">From</span>
          <input
            type="date"
            value={startDate ?? ''}
            min={today}
            className="bg-transparent text-sm text-stone-800 outline-none w-32 font-mono"
            onChange={(e) => setFilters({ startDate: e.target.value || null })}
          />
        </div>
        <span className="text-stone-400 mx-2">—</span>
        <div className="flex flex-col">
          <span className="text-[9px] uppercase tracking-widest text-stone-400">Until</span>
          <input
            type="date"
            value={endDate ?? ''}
            min={startDate ?? today}
            className="bg-transparent text-sm text-stone-800 outline-none w-32 font-mono"
            onChange={(e) => setFilters({ endDate: e.target.value || null })}
          />
        </div>
      </div>

      {/* Horizontal scrollable filter chips */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none items-center">
        {/* Transmission */}
        <span className="text-[9px] uppercase tracking-widest text-stone-400 self-center shrink-0">
          Transmission
        </span>
        {TRANSMISSION_CHIPS.map(({ label, value }) => {
          const active =
            value === ''
              ? transmission === null
              : transmission === value;
          return (
            <button
              key={label}
              onClick={() =>
                setFilters({ transmission: value === '' ? null : (value as Transmission) })
              }
              className={`shrink-0 rounded-full border px-3 py-1 text-sm transition-all duration-200 ${
                active
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-orange-200 text-orange-700 hover:border-orange-400'
              }`}
            >
              {label}
            </button>
          );
        })}

        <span className="text-stone-300 self-center shrink-0">·</span>

        {/* Fuel */}
        <span className="text-[9px] uppercase tracking-widest text-stone-400 self-center shrink-0">
          Fuel
        </span>
        {FUEL_CHIPS.map(({ label, value }) => {
          const active =
            value === ''
              ? fuelType === null
              : fuelType === value;
          return (
            <button
              key={label}
              onClick={() =>
                setFilters({ fuelType: value === '' ? null : (value as FuelType) })
              }
              className={`shrink-0 rounded-full border px-3 py-1 text-sm transition-all duration-200 ${
                active
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-orange-200 text-orange-700 hover:border-orange-400'
              }`}
            >
              {label}
            </button>
          );
        })}

        <span className="text-stone-300 self-center shrink-0">·</span>

        {/* Seats */}
        <span className="text-[9px] uppercase tracking-widest text-stone-400 self-center shrink-0">
          Seats
        </span>
        {SEATS_CHIPS.map(({ label, value }) => {
          const active = seats === value;
          return (
            <button
              key={label}
              onClick={() => setFilters({ seats: value })}
              className={`shrink-0 rounded-full border px-3 py-1 text-sm transition-all duration-200 ${
                active
                  ? 'border-orange-600 bg-orange-600 text-white'
                  : 'border-orange-200 text-orange-700 hover:border-orange-400'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Search + Reset buttons */}
      <div className="flex gap-2">
        <Button
          onClick={onSearch}
          className="flex-1 rounded-full bg-orange-600 hover:bg-orange-700 text-white
            active:scale-[0.97] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
            flex items-center gap-2"
        >
          <MagnifyingGlass className="h-4 w-4" weight="light" />
          Search
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            reset();
            onSearch();
          }}
          className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50
            active:scale-[0.97] transition-all duration-300"
        >
          <X className="h-4 w-4" weight="light" />
        </Button>
      </div>
    </motion.div>
  );
}
