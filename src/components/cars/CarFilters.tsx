'use client';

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
  const { startDate, endDate, transmission, fuelType, seats, setFilters, reset } = useSearchStore();

  const inputClass = 'border-orange-200 focus-visible:ring-orange-500 rounded-xl bg-white';

  return (
    <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
      <div className="rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] p-5">
        <div className="mb-4">
          <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-orange-600 mb-1">Find your car</p>
          <h2 className="text-lg font-semibold tracking-tight text-orange-950">Search available cars</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="startDate" className="text-xs text-orange-800">Pick-up date</Label>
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
            <Label htmlFor="endDate" className="text-xs text-orange-800">Return date</Label>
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
            <Label className="text-xs text-orange-800">Transmission</Label>
            <Select
              value={transmission ?? 'any'}
              onValueChange={(v) => setFilters({ transmission: v === 'any' ? null : (v as 'MANUAL' | 'AUTOMATIC') })}
            >
              <SelectTrigger className="border-orange-200 rounded-xl w-full">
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
            <Label className="text-xs text-orange-800">Fuel type</Label>
            <Select
              value={fuelType ?? 'any'}
              onValueChange={(v) => setFilters({ fuelType: v === 'any' ? null : (v as 'GASOLINE' | 'DIESEL' | 'HYBRID' | 'ELECTRIC') })}
            >
              <SelectTrigger className="border-orange-200 rounded-xl w-full">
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
            <Label className="text-xs text-orange-800">Min. seats</Label>
            <Select
              value={seats?.toString() ?? 'any'}
              onValueChange={(v) => setFilters({ seats: !v || v === 'any' ? null : parseInt(v) })}
            >
              <SelectTrigger className="border-orange-200 rounded-xl w-full">
                <SelectValue placeholder="Any" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any</SelectItem>
                {[2, 4, 5, 7, 10].map((n) => (
                  <SelectItem key={n} value={n.toString()}>{n}+</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <Button
            onClick={onSearch}
            className="flex-1 rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center gap-2"
          >
            <MagnifyingGlass className="h-4 w-4" weight="light" />
            Search
          </Button>
          <Button
            variant="outline"
            onClick={() => { reset(); onSearch(); }}
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          >
            <X className="h-4 w-4" weight="light" />
          </Button>
        </div>
      </div>
    </div>
  );
}
