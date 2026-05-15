# DriveEasy Fancy Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign DriveEasy's car rental frontend with Huashu editorial aesthetics — real Unsplash car images, Framer Motion animations, Playfair Display serif headings, and elevated warmth throughout.

**Architecture:** All animated components are client components (`'use client'`). A single `src/lib/car-images.ts` utility maps car makes to curated Unsplash photo IDs. Font and image domain config is handled globally in `next.config.mjs` and `src/app/layout.tsx`.

**Tech Stack:** Next.js 15, Framer Motion, Playfair Display (next/font/google), Unsplash CDN, shadcn/ui, Tailwind CSS, TypeScript, Phosphor Icons

---

## File Map

| Action | Path | Purpose |
|---|---|---|
| Modify | `next.config.mjs` | Allow Unsplash image domain |
| Modify | `src/app/layout.tsx` | Add Playfair Display font variable |
| Modify | `src/app/globals.css` | Add `font-serif` base style |
| Modify | `tailwind.config.ts` | Register `--font-playfair` as `font-serif` |
| Create | `src/lib/car-images.ts` | make → Unsplash photo URL utility |
| Modify | `src/components/cars/CarCard.tsx` | Real image, serif title, hover animations |
| Modify | `src/components/cars/CarGrid.tsx` | 3-col grid, stagger container |
| Modify | `src/app/(main)/page.tsx` | Hero section with animated headline |
| Modify | `src/components/cars/CarFilters.tsx` | Visual upgrade, Framer Motion entrance |
| Modify | `src/app/(auth)/layout.tsx` | Split decorative/form layout |
| Modify | `src/components/bookings/BookingCard.tsx` | Thumbnail + lift animation |
| Modify | `src/components/layout/Header.tsx` | Scroll-reactive shadow |
| Modify | `src/components/cars/CarDetail.tsx` | Real image via utility |

---

## Task 1: Install dependencies and configure image domains

**Files:**
- Modify: `next.config.mjs`
- Run: `npm install framer-motion`

- [ ] **Step 1: Install framer-motion**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npm install framer-motion
```

Expected: `framer-motion` appears in `package.json` dependencies.

- [ ] **Step 2: Allow Unsplash images in next.config.mjs**

Replace the entire contents of `next.config.mjs`:

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
```

- [ ] **Step 3: Verify no TypeScript errors**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add next.config.mjs package.json package-lock.json
git commit -m "feat: install framer-motion and allow Unsplash image domain"
```

---

## Task 2: Add Playfair Display font globally

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Add Playfair Display to layout.tsx**

Replace the entire file at `src/app/layout.tsx`:

```tsx
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { Playfair_Display } from 'next/font/google';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DriveEasy — Car Rental',
  description: 'Affordable car rentals, flexible bookings',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${playfair.variable}`}>
      <body className="font-sans">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Register the font in tailwind.config.ts**

Replace the entire file at `tailwind.config.ts`:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
```

- [ ] **Step 3: Verify no errors**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 4: Commit**

```bash
git add src/app/layout.tsx tailwind.config.ts
git commit -m "feat: add Playfair Display serif font"
```

---

## Task 3: Create car image utility

**Files:**
- Create: `src/lib/car-images.ts`

- [ ] **Step 1: Create the utility file**

Create `src/lib/car-images.ts` with this exact content:

```ts
const MAKE_IMAGES: Record<string, string> = {
  toyota:       'photo-1621007947382-bb3c3994e3fb',
  honda:        'photo-1619767886558-efdc259b6e09',
  ford:         'photo-1551830820-330a71b99659',
  bmw:          'photo-1555215695-3004980ad54e',
  mercedes:     'photo-1618843479313-40f8afb4b4d8',
  'mercedes-benz': 'photo-1618843479313-40f8afb4b4d8',
  volkswagen:   'photo-1541348263662-e068662d82af',
  vw:           'photo-1541348263662-e068662d82af',
  hyundai:      'photo-1607664405832-eb6b0c6b5f4e',
  nissan:       'photo-1609521263047-f8f205293f24',
  audi:         'photo-1606664515524-ed2f786a0bd6',
  kia:          'photo-1559416523-140ddc3d238c',
  mitsubishi:   'photo-1494976388531-d1058494cdd8',
  chevrolet:    'photo-1502877338535-766e1b0e1e17',
  jeep:         'photo-1506439773649-6e0eb8cfb237',
  mazda:        'photo-1617814076668-e33e3c4c4c54',
  subaru:       'photo-1549317661-cf369843efbc',
  lexus:        'photo-1503376780353-7e6692767b70',
};

const FALLBACKS = [
  'photo-1494976388531-d1058494cdd8',
  'photo-1549317661-cf369843efbc',
  'photo-1503376780353-7e6692767b70',
  'photo-1502877338535-766e1b0e1e17',
  'photo-1502161254066-6c74afbf07aa',
];

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

export function getCarImageUrl(make: string, model = ''): string {
  const key = make.toLowerCase().trim();
  const photoId =
    MAKE_IMAGES[key] ??
    FALLBACKS[Math.abs(hashCode(`${make}${model}`)) % FALLBACKS.length];
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=800&q=80`;
}
```

- [ ] **Step 2: Verify no TypeScript errors**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/lib/car-images.ts
git commit -m "feat: add car image utility with Unsplash photo map"
```

---

## Task 4: Redesign CarCard with image and animations

**Files:**
- Modify: `src/components/cars/CarCard.tsx`

- [ ] **Step 1: Replace CarCard with the redesigned version**

Replace the entire contents of `src/components/cars/CarCard.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

Expected: no errors.

- [ ] **Step 3: Commit**

```bash
git add src/components/cars/CarCard.tsx
git commit -m "feat: redesign CarCard with Unsplash image, serif type, and Framer Motion"
```

---

## Task 5: Redesign CarGrid with 3-column layout and stagger

**Files:**
- Modify: `src/components/cars/CarGrid.tsx`

- [ ] **Step 1: Replace CarGrid**

Replace the entire contents of `src/components/cars/CarGrid.tsx`:

```tsx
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
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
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
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/components/cars/CarGrid.tsx
git commit -m "feat: redesign CarGrid with 3-col layout and Framer Motion stagger"
```

---

## Task 6: Add hero section to homepage

**Files:**
- Modify: `src/app/(main)/page.tsx`

- [ ] **Step 1: Replace the homepage**

Replace the entire contents of `src/app/(main)/page.tsx`:

```tsx
'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useSearchStore } from '@/stores/searchStore';
import { useSearchCars } from '@/hooks/useCars';
import { CarFilters } from '@/components/cars/CarFilters';
import { CarGrid } from '@/components/cars/CarGrid';
import { Button } from '@/components/ui/button';
import { CaretLeft, CaretRight } from '@phosphor-icons/react';

const heroWords = ['Find', 'your', 'perfect', 'ride.'];

export default function HomePage() {
  const { startDate, endDate, transmission, fuelType, seats } = useSearchStore();
  const [committed, setCommitted] = useState({
    startDate,
    endDate,
    transmission,
    fuelType,
    seats,
    page: 1,
  });

  const { data, isLoading } = useSearchCars({
    startDate: committed.startDate ?? undefined,
    endDate: committed.endDate ?? undefined,
    transmission: committed.transmission ?? undefined,
    fuelType: committed.fuelType ?? undefined,
    seats: committed.seats ?? undefined,
    page: committed.page,
    limit: 9,
  });

  function handleSearch() {
    setCommitted({ startDate, endDate, transmission, fuelType, seats, page: 1 });
  }

  const cars = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="pt-4 pb-2">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="text-[10px] uppercase tracking-[0.25em] font-medium text-orange-500 mb-3"
        >
          DriveEasy · Car Rental
        </motion.p>

        <h1 className="font-serif text-5xl md:text-6xl font-bold tracking-tight text-stone-900 leading-[1.1] mb-4 flex flex-wrap gap-x-4">
          {heroWords.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={word === 'perfect' ? 'text-orange-600' : ''}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-stone-500 text-base max-w-md leading-relaxed"
        >
          Search available cars, choose your dates, and get on the road today.
        </motion.p>
      </div>

      {/* Search filters */}
      <CarFilters onSearch={handleSearch} />

      {/* Results */}
      <div>
        {pagination && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-sm text-orange-700 mb-4 tracking-tight"
          >
            {pagination.total} car{pagination.total !== 1 ? 's' : ''} available
          </motion.p>
        )}
        <CarGrid cars={cars} isLoading={isLoading} />
      </div>

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40 transition-all duration-300"
            disabled={committed.page === 1}
            onClick={() => setCommitted((c) => ({ ...c, page: Math.max(1, c.page - 1) }))}
          >
            <CaretLeft className="h-4 w-4" weight="light" />
          </Button>
          <span className="text-sm text-orange-800 font-medium">
            {committed.page} / {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 active:scale-[0.98] disabled:opacity-40 transition-all duration-300"
            disabled={committed.page === pagination.totalPages}
            onClick={() =>
              setCommitted((c) => ({
                ...c,
                page: Math.min(pagination.totalPages, c.page + 1),
              }))
            }
          >
            <CaretRight className="h-4 w-4" weight="light" />
          </Button>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/app/\(main\)/page.tsx
git commit -m "feat: add animated hero section to homepage"
```

---

## Task 7: Upgrade CarFilters visual design

**Files:**
- Modify: `src/components/cars/CarFilters.tsx`

- [ ] **Step 1: Replace CarFilters**

Replace the entire contents of `src/components/cars/CarFilters.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/components/cars/CarFilters.tsx
git commit -m "feat: upgrade CarFilters with elevated design and entrance animation"
```

---

## Task 8: Redesign auth layout with split decorative panel

**Files:**
- Modify: `src/app/(auth)/layout.tsx`

- [ ] **Step 1: Replace the auth layout**

Replace the entire contents of `src/app/(auth)/layout.tsx`:

```tsx
import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex">
      {/* Decorative left panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-[45%] relative flex-col justify-between p-12 bg-stone-900 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80"
          alt="Car on a road"
          fill
          className="object-cover opacity-30"
          unoptimized
          priority
        />
        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f97316"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-shrink-0"
          >
            <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
            <rect x="9" y="11" width="14" height="10" rx="2" />
            <circle cx="12" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
          </svg>
          <span className="font-bold text-white text-lg tracking-tight">DriveEasy</span>
        </div>
        {/* Tagline */}
        <div className="relative z-10">
          <p className="font-serif text-4xl font-bold text-white leading-tight mb-4">
            The road starts
            <br />
            <span className="text-orange-400">here.</span>
          </p>
          <p className="text-stone-300 text-sm max-w-xs leading-relaxed">
            Search, book, and drive. Affordable car rentals for every journey.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center bg-[#FFF7ED] px-6 py-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/app/\(auth\)/layout.tsx
git commit -m "feat: redesign auth layout with split decorative panel"
```

---

## Task 9: Upgrade BookingCard with thumbnail and lift animation

**Files:**
- Modify: `src/components/bookings/BookingCard.tsx`

- [ ] **Step 1: Replace BookingCard**

Replace the entire contents of `src/components/bookings/BookingCard.tsx`:

```tsx
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { CaretRight } from '@phosphor-icons/react';
import { Booking } from '@/types/bookings';
import { formatCurrency, formatDateShort } from '@/lib/utils';
import { BookingStatusBadge } from './BookingStatusBadge';
import { getCarImageUrl } from '@/lib/car-images';

interface BookingCardProps {
  booking: Booking;
  index?: number;
}

export function BookingCard({ booking, index = 0 }: BookingCardProps) {
  const carName = booking.car
    ? `${booking.car.make} ${booking.car.model}`
    : `Car #${booking.carId.slice(0, 8)}`;

  const imageUrl = booking.car
    ? getCarImageUrl(booking.car.make, booking.car.model)
    : getCarImageUrl('', '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 4) * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -2, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
    >
      <Link
        href={`/bookings/${booking.id}`}
        className="block rounded-[1.25rem] bg-white overflow-hidden
          shadow-[0_2px_8px_rgba(0,0,0,0.06),0_0_0_1px_rgba(234,88,12,0.06)]
          hover:shadow-[0_8px_24px_rgba(0,0,0,0.10),0_0_0_1px_rgba(234,88,12,0.10)]
          transition-shadow duration-300"
      >
        <div className="flex items-stretch">
          {/* Thumbnail */}
          <div className="relative w-24 flex-shrink-0 bg-orange-50">
            <Image
              src={imageUrl}
              alt={carName}
              fill
              className="object-cover"
              unoptimized
            />
          </div>

          {/* Content */}
          <div className="flex-1 p-4 flex items-start justify-between gap-3 min-w-0">
            <div className="flex-1 min-w-0">
              <h3 className="font-serif font-semibold tracking-tight text-stone-900 truncate">
                {carName}
              </h3>
              <p className="text-sm text-orange-700 mt-0.5">
                {formatDateShort(booking.startDate)} → {formatDateShort(booking.endDate)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-2 flex-shrink-0">
              <BookingStatusBadge status={booking.status} />
              <span className="text-sm font-bold text-orange-600 font-mono">
                {formatCurrency(booking.totalPrice)}
              </span>
            </div>
          </div>

          <div className="flex items-center pr-4 text-orange-300">
            <CaretRight className="h-4 w-4" weight="light" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/components/bookings/BookingCard.tsx
git commit -m "feat: upgrade BookingCard with car thumbnail and lift animation"
```

---

## Task 10: Add scroll-reactive shadow to Header

**Files:**
- Modify: `src/components/layout/Header.tsx`

- [ ] **Step 1: Add scroll shadow effect to Header**

Replace only the `header` element's className logic. Find the existing `return (` block and replace the entire returned JSX in `src/components/layout/Header.tsx`:

```tsx
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, SignOut, User, FileText, Car } from '@phosphor-icons/react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuthStore } from '@/stores/authStore';

export function Header() {
  const { isAuthenticated, user, logout } = useAuthStore();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleLogout() {
    logout();
    router.push('/');
  }

  const initials = user ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase() : '';

  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-max">
      <div
        className={`flex items-center gap-6 rounded-full backdrop-blur-xl bg-white/85 border border-orange-100 px-6 py-3 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          scrolled
            ? 'shadow-[0_8px_32px_rgba(0,0,0,0.12),0_0_0_1px_rgba(234,88,12,0.08)]'
            : 'shadow-sm'
        }`}
      >
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-orange-950 hover:text-orange-600 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        >
          <Car className="h-5 w-5 text-orange-600" weight="light" />
          DriveEasy
        </Link>

        <nav className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link
                href="/bookings"
                className="text-sm text-orange-800 hover:text-orange-600 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                My Bookings
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full text-orange-800 hover:text-orange-600 hover:bg-orange-50 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" weight="light" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger
                  className="h-8 w-8 rounded-full p-0 cursor-pointer active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] border-0 bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                  aria-label="User menu"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-orange-600 text-white text-xs font-semibold">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="w-48 rounded-2xl border-orange-100 shadow-lg mt-2"
                >
                  <div className="px-3 py-2 text-sm font-semibold text-orange-950">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <DropdownMenuSeparator className="bg-orange-100" />
                  <DropdownMenuItem
                    onClick={() => router.push('/profile')}
                    className="cursor-pointer flex items-center gap-2 text-orange-800 hover:text-orange-600"
                  >
                    <User className="h-4 w-4" weight="light" /> Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push('/documents')}
                    className="cursor-pointer flex items-center gap-2 text-orange-800 hover:text-orange-600"
                  >
                    <FileText className="h-4 w-4" weight="light" /> Documents
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-orange-100" />
                  <DropdownMenuItem
                    onClick={handleLogout}
                    className="cursor-pointer flex items-center gap-2 text-destructive focus:text-destructive"
                    variant="destructive"
                  >
                    <SignOut className="h-4 w-4" weight="light" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="rounded-full text-orange-800 hover:text-orange-600 hover:bg-orange-50 active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  size="sm"
                  className="rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                >
                  Sign Up
                </Button>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: add scroll-reactive shadow depth to Header"
```

---

## Task 11: Upgrade CarDetail with real car image

**Files:**
- Modify: `src/components/cars/CarDetail.tsx`

- [ ] **Step 1: Replace CarDetail**

Replace the entire contents of `src/components/cars/CarDetail.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify TypeScript**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npx tsc --noEmit
```

- [ ] **Step 3: Commit**

```bash
git add src/components/cars/CarDetail.tsx
git commit -m "feat: show real car image in CarDetail"
```

---

## Task 12: Final build verification

- [ ] **Step 1: Run full build**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npm run build
```

Expected: build succeeds with no errors. Warnings about unoptimized images (from `unoptimized` prop) are acceptable.

- [ ] **Step 2: Start dev server and verify visually**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe && npm run dev
```

Open http://localhost:3000. Check:
- Hero headline animates word-by-word on load ✓
- Car cards show real Unsplash images with hover zoom ✓
- Cards lift on hover (y: -4px, deeper shadow) ✓
- 3-column grid with featured first car spanning 2 cols ✓
- Header shadow deepens on scroll ✓
- Auth pages show split layout on desktop ✓
- Booking cards show car thumbnail on the left ✓
- Playfair Display serif appears in headings ✓

- [ ] **Step 3: Commit final verification**

```bash
git add -A && git commit -m "feat: complete Huashu-style redesign with images and animations"
```
