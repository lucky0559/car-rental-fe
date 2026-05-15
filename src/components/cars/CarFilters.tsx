'use client';

import { motion } from 'framer-motion';
import { MagnifyingGlass, X } from '@phosphor-icons/react';
import { useSearchStore } from '@/stores/searchStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CarFiltersProps {
  onSearch: () => void;
}

export function CarFilters({ onSearch }: CarFiltersProps) {
  const { startDate, endDate, transmission, fuelType, seats, setFilters, reset } =
    useSearchStore();

  const labelClass = 'text-[10px] font-semibold text-stone-400 uppercase tracking-widest';
  const inputClass =
    'border-orange-200 focus-visible:ring-orange-500 rounded-xl bg-orange-50/40 text-stone-900';
  const triggerClass = 'border-orange-200 rounded-xl bg-orange-50/40 w-full';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-[1.25rem] bg-white
        shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(234,88,12,0.06)] p-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="space-y-1.5">
          <Label htmlFor="startDate" className={labelClass}>From</Label>
          <Input
            id="startDate"
            type="date"
            value={startDate ?? ''}
            min={new Date().toISOString().split('T')[0]}
            className={inputClass}
            onChange={(e) => setFilters({ startDate: e.target.value || null })}
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="endDate" className={labelClass}>Until</Label>
          <Input
            id="endDate"
            type="date"
            value={endDate ?? ''}
            min={startDate ?? new Date().toISOString().split('T')[0]}
            className={inputClass}
            onChange={(e) => setFilters({ endDate: e.target.value || null })}
          />
        </div>
        <div className="space-y-1.5">
          <Label className={labelClass}>Transmission</Label>
          <Select
            value={transmission ?? 'any'}
            onValueChange={(v) =>
              setFilters({ transmission: v === 'any' ? null : (v as 'MANUAL' | 'AUTOMATIC') })
            }
          >
            <SelectTrigger className={triggerClass}>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="AUTOMATIC">Automatic</SelectItem>
              <SelectItem value="MANUAL">Manual</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className={labelClass}>Fuel type</Label>
          <Select
            value={fuelType ?? 'any'}
            onValueChange={(v) =>
              setFilters({
                fuelType:
                  v === 'any'
                    ? null
                    : (v as 'GASOLINE' | 'DIESEL' | 'HYBRID' | 'ELECTRIC'),
              })
            }
          >
            <SelectTrigger className={triggerClass}>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="GASOLINE">Gasoline</SelectItem>
              <SelectItem value="DIESEL">Diesel</SelectItem>
              <SelectItem value="HYBRID">Hybrid</SelectItem>
              <SelectItem value="ELECTRIC">Electric</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label className={labelClass}>Min. seats</Label>
          <Select
            value={seats?.toString() ?? 'any'}
            onValueChange={(v) =>
              setFilters({ seats: !v || v === 'any' ? null : parseInt(v) })
            }
          >
            <SelectTrigger className={triggerClass}>
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              {[2, 4, 5, 7, 10].map((n) => (
                <SelectItem key={n} value={n.toString()}>
                  {n}+
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-2 mt-4">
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
