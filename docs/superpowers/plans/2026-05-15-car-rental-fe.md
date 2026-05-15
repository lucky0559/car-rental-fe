# car-rental-fe Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the customer-facing Next.js 14 frontend for a car rental service connecting to the `car-rental-be` Express/Prisma API.

**Architecture:** Next.js 14 App Router with two route groups — `(main)` for pages sharing the top nav and `(auth)` for auth pages with a minimal layout. TanStack Query v5 manages all server state; Zustand persists auth tokens and search filter state. An Axios interceptor handles JWT refresh transparently on 401 responses. All API responses are wrapped in `{ success: boolean, data: T, timestamp: string }`.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query v5, Zustand, Axios, React Hook Form + Zod, Vitest + React Testing Library, date-fns, Geist font, @phosphor-icons/react

---

## Design System (taste-skill mandates — apply to ALL UI tasks)

**Font:** `geist` package (`GeistSans`) — Inter is BANNED.

**Icons:** `@phosphor-icons/react` at Light weight (16–20px) — lucide-react is BANNED for UI. Do NOT use emojis anywhere in markup.

**Color palette (warm orange):**
- Background: `#FFF7ED` / `bg-orange-50`
- Primary: `#EA580C` / `orange-600`
- Text: `#431407` / `orange-950`
- Muted: `#9A3412` / `orange-800`
- Border: `#FED7AA` / `orange-200`
- Card: `#FFFFFF`

**Typography:** `tracking-tight` on headings. Eyebrow tags (`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em]`) before major section headers.

**Cards — Double-Bezel architecture:** Every card has:
- Outer shell: `p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100`
- Inner core: `rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)]`

**Layout — car grid:** NO 3-column equal grid. Use asymmetric 2-column bento on desktop with varying card sizes. `grid-cols-1 md:grid-cols-2` with occasional `col-span-2` featured card.

**Header:** Floating pill (`fixed top-6 left-1/2 -translate-x-1/2 w-max rounded-full backdrop-blur-xl bg-white/80 border border-orange-100 px-6 shadow-sm`) — NOT edge-to-edge sticky.

**Motion — ALL transitions must use custom cubic-bezier:**
- Standard: `transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]`
- Fast: `transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]`
- NO `ease-in-out`, NO `linear`, NO instant state changes.

**Tactile feedback:** Every clickable element: `active:scale-[0.98] transition-transform`

**Staggered grid reveal:** Car grid items use CSS animation-delay: `style={{ animationDelay: `calc(${index} * 80ms)` }}` with a `fade-up` keyframe.

**Scroll-safe height:** `min-h-[100dvh]` never `h-screen`.

**Buttons — pill CTAs:** Primary buttons `rounded-full px-6 py-3`. Arrow icons nested in `w-8 h-8 rounded-full bg-black/5` pill inside the button.

**shadcn customization:** All shadcn components must be customized — larger radii (`rounded-xl` or `rounded-2xl`), warm border color, orange ring. Never use generic shadcn defaults.

**Banned patterns:** Inter font, lucide icons in UI, 3-column equal card grid, `ease-in-out`/`linear` transitions, `h-screen`, emojis, centered hero layouts, generic circular spinners.

**Important backend constraints:**
- Cars search: `GET /api/fleet/cars` — returns `{ data: Car[], pagination: { currentPage, totalPages, limit, total } }`
- Booking requires `customer.documentVerified === true` — show warning if not verified
- PayMongo redirects to `/bookings/[id]/success` and `/bookings/[id]/cancel` (not `/payment/*`)
- No notifications API endpoints exist — bell icon is a static stub

---

## File Map

```
src/
├── types/
│   ├── common.ts               APIResponse wrapper + PaginationMeta
│   ├── auth.ts                 User, LoginRequest/Response, RegisterRequest, etc.
│   ├── cars.ts                 Car, SearchCarsParams, SearchCarsResponse, enums
│   ├── bookings.ts             Booking (with car/payment included), CreateBookingRequest
│   ├── payments.ts             Payment, CheckoutResponse
│   ├── customers.ts            CustomerProfile, UpdateProfileRequest
│   └── documents.ts            Document, DocumentType, DocumentStatus
├── lib/
│   ├── utils.ts                cn(), formatCurrency(), formatDate(), calculateDays()
│   ├── axios.ts                Axios instance + JWT refresh interceptor
│   └── api/
│       ├── auth.ts             login, register, verifyEmail, forgotPassword, resetPassword, refreshToken
│       ├── cars.ts             searchCars, getCar, getCarAvailability
│       ├── bookings.ts         createBooking, listBookings, getBooking, cancelBooking
│       ├── customers.ts        getProfile, updateProfile, getRentalHistory
│       ├── documents.ts        listDocuments, uploadDocument, getDocument
│       └── payments.ts         checkout, getPayment
├── stores/
│   ├── authStore.ts            user, tokens, isAuthenticated, _hydrated, login(), logout()
│   └── searchStore.ts          startDate, endDate, transmission, fuelType, seats
├── providers/
│   └── QueryProvider.tsx       TanStack QueryClient + Sonner Toaster
├── hooks/
│   ├── useCars.ts              useSearchCars, useCar, useCarAvailability
│   ├── useBookings.ts          useBookings, useBooking, useCreateBooking, useCancelBooking
│   ├── useCustomer.ts          useProfile, useUpdateProfile
│   ├── useDocuments.ts         useDocuments, useUploadDocument
│   └── usePayments.ts          useCheckout, usePayment
├── components/
│   ├── ui/                     (shadcn — do not edit manually)
│   ├── layout/
│   │   ├── Header.tsx          top nav: logo, Browse, My Bookings, bell stub, user menu
│   │   └── AuthGuard.tsx       redirects unauthenticated users from protected routes
│   ├── cars/
│   │   ├── CarCard.tsx         car summary card with "View Details" CTA
│   │   ├── CarGrid.tsx         responsive grid + empty state
│   │   └── CarFilters.tsx      date range + transmission/fuel/seats selects
│   ├── bookings/
│   │   ├── BookingStatusBadge.tsx  colored badge per BookingStatus
│   │   ├── BookingCard.tsx         summary card used in /bookings list
│   │   └── BookingDetail.tsx       full detail view + cancel dialog
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   └── RegisterForm.tsx
│   └── documents/
│       ├── DocumentStatusBadge.tsx
│       └── DocumentUpload.tsx
├── app/
│   ├── layout.tsx              root layout: fonts, QueryProvider
│   ├── globals.css             Tailwind base + shadcn CSS variables (warm theme)
│   ├── (auth)/
│   │   ├── layout.tsx          centered card, no nav
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── verify-email/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   └── reset-password/page.tsx
│   └── (main)/
│       ├── layout.tsx          Header + AuthGuard wrapper
│       ├── page.tsx            Home: CarFilters + CarGrid
│       ├── cars/[id]/page.tsx  Car detail + inline BookingForm
│       ├── bookings/
│       │   ├── page.tsx        My Bookings list with status tabs
│       │   ├── [id]/page.tsx   BookingDetail + payment CTA
│       │   ├── [id]/success/page.tsx  PayMongo success redirect
│       │   └── [id]/cancel/page.tsx   PayMongo cancel redirect
│       ├── profile/page.tsx    Edit profile
│       └── documents/page.tsx  Upload docs + status list
└── test/
    └── setup.ts                @testing-library/jest-dom
```

---

### Task 1: Project Setup

**Files:**
- Create: `src/test/setup.ts`
- Create: `vitest.config.ts`
- Create: `.env.local`
- Modify: `package.json` (scripts)
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Scaffold Next.js 14 in the existing directory**

```bash
cd /Users/luckyangelo/Dev/car-rental-fe
npx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack
```

When prompted about existing files (`.git`, `docs/`), choose **not** to overwrite them.

- [ ] **Step 2: Install runtime dependencies**

```bash
npm install @tanstack/react-query@5 zustand axios react-hook-form @hookform/resolvers zod @phosphor-icons/react geist date-fns
```

- [ ] **Step 3: Install dev dependencies**

```bash
npm install -D vitest @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

- [ ] **Step 4: Initialize shadcn/ui**

```bash
npx shadcn@latest init
```

When prompted:
- Style: **Default**
- Base color: **Orange** (closest to warm theme; we override CSS vars in globals.css)
- CSS variables: **Yes**

- [ ] **Step 5: Add all required shadcn components**

```bash
npx shadcn@latest add button input label form card badge dialog sonner separator avatar dropdown-menu select tabs alert popover calendar textarea skeleton
```

- [ ] **Step 6: Create `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    css: false,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

- [ ] **Step 7: Create `src/test/setup.ts`**

```ts
import '@testing-library/jest-dom';
```

- [ ] **Step 8: Add test script to `package.json`**

Add to the `scripts` section:
```json
"test": "vitest",
"test:run": "vitest run"
```

- [ ] **Step 9: Create `.env.local`**

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

- [ ] **Step 10: Override CSS variables for the warm theme in `src/app/globals.css`**

Replace the `:root` block with:

```css
@layer base {
  :root {
    --background: 33 100% 97%;
    --foreground: 20 14.3% 4.1%;
    --card: 0 0% 100%;
    --card-foreground: 20 14.3% 4.1%;
    --popover: 0 0% 100%;
    --popover-foreground: 20 14.3% 4.1%;
    --primary: 25 95% 48%;
    --primary-foreground: 0 0% 100%;
    --secondary: 33 100% 92%;
    --secondary-foreground: 20 14.3% 4.1%;
    --muted: 33 100% 92%;
    --muted-foreground: 20 60% 30%;
    --accent: 33 100% 92%;
    --accent-foreground: 20 14.3% 4.1%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 100%;
    --border: 33 100% 83%;
    --input: 33 100% 83%;
    --ring: 25 95% 48%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 20 14.3% 4.1%;
    --foreground: 33 100% 97%;
    --card: 20 14.3% 4.1%;
    --card-foreground: 33 100% 97%;
    --popover: 20 14.3% 4.1%;
    --popover-foreground: 33 100% 97%;
    --primary: 25 95% 48%;
    --primary-foreground: 0 0% 100%;
    --secondary: 20 14.3% 10%;
    --secondary-foreground: 33 100% 97%;
    --muted: 20 14.3% 10%;
    --muted-foreground: 33 60% 70%;
    --accent: 20 14.3% 10%;
    --accent-foreground: 33 100% 97%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 0 0% 100%;
    --border: 20 14.3% 10%;
    --input: 20 14.3% 10%;
    --ring: 25 95% 48%;
  }
}
```

- [ ] **Step 11: Add body styles and font variable to `globals.css`**

```css
body {
  background-color: hsl(var(--background));
  color: hsl(var(--foreground));
  font-family: var(--font-geist-sans, 'Geist', sans-serif);
  -webkit-font-smoothing: antialiased;
}
```

Also add this keyframe at the end of `globals.css` for staggered grid reveal:

```css
@keyframes fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-up {
  animation: fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
}
```

- [ ] **Step 12: Verify setup**

```bash
npm run test:run
```

Expected: "No test files found" (zero failures — setup is working).

- [ ] **Step 13: Commit**

```bash
git add -A && git commit -m "feat: scaffold Next.js 14 project with shadcn, TanStack Query, Zustand"
```

---

### Task 2: TypeScript Types

**Files:**
- Create: `src/types/common.ts`
- Create: `src/types/auth.ts`
- Create: `src/types/cars.ts`
- Create: `src/types/bookings.ts`
- Create: `src/types/payments.ts`
- Create: `src/types/customers.ts`
- Create: `src/types/documents.ts`

- [ ] **Step 1: Create `src/types/common.ts`**

```ts
export interface APIResponse<T = unknown> {
  success: boolean;
  data: T;
  timestamp: string;
}

export interface APIError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
  timestamp: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  limit: number;
  total: number;
}

export interface PaginatedData<T> {
  data: T[];
  pagination: PaginationMeta;
}
```

- [ ] **Step 2: Create `src/types/auth.ts`**

```ts
export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'customer' | 'admin';
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  driverLicense: string;
  licenseExpiry: string;
}

export interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}

export interface VerifyEmailRequest {
  token: string;
}
```

- [ ] **Step 3: Create `src/types/cars.ts`**

```ts
export type Transmission = 'MANUAL' | 'AUTOMATIC';
export type FuelType = 'GASOLINE' | 'DIESEL' | 'HYBRID' | 'ELECTRIC';
export type CarStatus = 'AVAILABLE' | 'BOOKED' | 'MAINTENANCE' | 'INACTIVE';

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  licensePlate: string;
  dailyRate: string;
  seats: number;
  transmission: Transmission;
  fuelType: FuelType;
  status: CarStatus;
  createdAt: string;
  updatedAt: string;
}

export interface SearchCarsParams {
  startDate?: string;
  endDate?: string;
  seats?: number;
  transmission?: Transmission;
  fuelType?: FuelType;
  page?: number;
  limit?: number;
}
```

- [ ] **Step 4: Create `src/types/payments.ts`**

```ts
export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export interface Payment {
  id: string;
  bookingId: string;
  amount: string;
  status: PaymentStatus;
  paymongoReference?: string;
  paidAt?: string;
  refundedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CheckoutResponse {
  checkoutUrl: string;
}
```

- [ ] **Step 5: Create `src/types/bookings.ts`**

```ts
import { Car } from './cars';
import { Payment } from './payments';

export type BookingStatus = 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';

export interface Booking {
  id: string;
  customerId: string;
  carId: string;
  startDate: string;
  endDate: string;
  status: BookingStatus;
  totalPrice: string;
  cancellationReason?: string;
  cancelledAt?: string;
  createdAt: string;
  updatedAt: string;
  car?: Car;
  payment?: Payment;
}

export interface CreateBookingRequest {
  carId: string;
  startDate: string;
  endDate: string;
}

export interface CancelBookingRequest {
  reason: string;
}
```

- [ ] **Step 6: Create `src/types/customers.ts`**

```ts
export interface CustomerProfile {
  id: string;
  userId: string;
  driverLicense: string;
  licenseExpiry: string;
  documentVerified: boolean;
  totalRentals: number;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
  };
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  phone?: string;
}
```

- [ ] **Step 7: Create `src/types/documents.ts`**

```ts
export type DocumentType = 'DRIVER_LICENSE' | 'ID_PROOF';
export type DocumentStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';

export interface Document {
  id: string;
  customerId: string;
  type: DocumentType;
  fileUrl: string;
  status: DocumentStatus;
  uploadedAt: string;
  reviewedAt?: string;
}
```

- [ ] **Step 8: Commit**

```bash
git add src/types && git commit -m "feat: add TypeScript types for all API models"
```

---

### Task 3: Utilities + Axios Instance

**Files:**
- Create: `src/lib/utils.ts`
- Create: `src/lib/axios.ts`
- Create: `src/stores/authStore.ts` (needed by axios interceptor)
- Test: `src/stores/__tests__/authStore.test.ts`

- [ ] **Step 1: Create `src/lib/utils.ts`**

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return `₱${num.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDateShort(date: string): string {
  return new Date(date).toLocaleDateString('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function calculateDays(startDate: string, endDate: string): number {
  const start = new Date(startDate);
  const end = new Date(endDate);
  return Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}
```

- [ ] **Step 2: Create `src/stores/authStore.ts`**

(Created before axios.ts because the interceptor imports from it.)

```ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LoginResponse } from '@/types/auth';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  _hydrated: boolean;
  login: (response: LoginResponse) => void;
  logout: () => void;
  _setHydrated: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      _hydrated: false,
      login: (response) =>
        set({
          user: response.user,
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          isAuthenticated: true,
        }),
      logout: () =>
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        }),
      _setHydrated: () => set({ _hydrated: true }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        state?._setHydrated();
      },
    }
  )
);
```

- [ ] **Step 3: Write failing tests for authStore**

Create `src/stores/__tests__/authStore.test.ts`:

```ts
import { describe, it, expect, beforeEach } from 'vitest';
import { useAuthStore } from '@/stores/authStore';

const mockLogin = {
  accessToken: 'access-token',
  refreshToken: 'refresh-token',
  user: { id: '1', email: 'test@test.com', firstName: 'Test', lastName: 'User', role: 'customer' as const },
};

describe('authStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      _hydrated: false,
    });
  });

  it('login sets user, tokens, and isAuthenticated', () => {
    useAuthStore.getState().login(mockLogin);
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(true);
    expect(state.user).toEqual(mockLogin.user);
    expect(state.accessToken).toBe('access-token');
    expect(state.refreshToken).toBe('refresh-token');
  });

  it('logout clears all auth state', () => {
    useAuthStore.getState().login(mockLogin);
    useAuthStore.getState().logout();
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
  });
});
```

- [ ] **Step 4: Run test — expect FAIL (store not yet implemented)**

```bash
npm run test:run
```

Expected: FAIL — `authStore is not defined` (or import error if the file doesn't exist yet)

But we already created the store in Step 2, so they should actually PASS here. Run and verify they pass.

- [ ] **Step 5: Create `src/lib/axios.ts`**

```ts
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

// Import getState (not the hook) — safe to use outside React components
import { useAuthStore } from '@/stores/authStore';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

let isRefreshing = false;
let refreshQueue: Array<(token: string) => void> = [];

function drainQueue(token: string) {
  refreshQueue.forEach((cb) => cb(token));
  refreshQueue = [];
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const { accessToken } = useAuthStore.getState();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status !== 401 || original._retry) {
      return Promise.reject(error);
    }

    if (isRefreshing) {
      return new Promise((resolve) => {
        refreshQueue.push((token) => {
          original.headers.Authorization = `Bearer ${token}`;
          resolve(api(original));
        });
      });
    }

    original._retry = true;
    isRefreshing = true;

    const { refreshToken, login, logout, user } = useAuthStore.getState();

    try {
      const { data } = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`,
        { refreshToken }
      );
      const { accessToken: newAccess, refreshToken: newRefresh } = data.data;
      login({ accessToken: newAccess, refreshToken: newRefresh, user: user! });
      drainQueue(newAccess);
      original.headers.Authorization = `Bearer ${newAccess}`;
      return api(original);
    } catch {
      logout();
      refreshQueue = [];
      if (typeof window !== 'undefined') {
        window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`;
      }
      return Promise.reject(error);
    } finally {
      isRefreshing = false;
    }
  }
);

export default api;
```

- [ ] **Step 6: Commit**

```bash
git add src/lib src/stores && git commit -m "feat: add utilities, Axios JWT interceptor, and auth store"
```

---

### Task 4: API Modules

**Files:**
- Create: `src/lib/api/auth.ts`
- Create: `src/lib/api/cars.ts`
- Create: `src/lib/api/bookings.ts`
- Create: `src/lib/api/customers.ts`
- Create: `src/lib/api/documents.ts`
- Create: `src/lib/api/payments.ts`

All API functions extract `response.data.data` since the backend wraps everything in `{ success, data, timestamp }`.

- [ ] **Step 1: Create `src/lib/api/auth.ts`**

```ts
import axios from 'axios';
import api from '@/lib/axios';
import {
  LoginRequest, LoginResponse, RegisterRequest,
  ForgotPasswordRequest, ResetPasswordRequest,
  VerifyEmailRequest, RefreshTokenResponse,
} from '@/types/auth';

export async function login(body: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post('/auth/login', body);
  return data.data;
}

export async function register(body: RegisterRequest): Promise<void> {
  await api.post('/auth/register', body);
}

export async function verifyEmail(body: VerifyEmailRequest): Promise<void> {
  await api.post('/auth/verify-email', body);
}

export async function forgotPassword(body: ForgotPasswordRequest): Promise<void> {
  await api.post('/auth/forgot-password', body);
}

export async function resetPassword(body: ResetPasswordRequest): Promise<void> {
  await api.post('/auth/reset-password', body);
}

export async function refreshToken(token: string): Promise<RefreshTokenResponse> {
  const { data } = await axios.post(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`,
    { refreshToken: token }
  );
  return data.data;
}
```

- [ ] **Step 2: Create `src/lib/api/cars.ts`**

```ts
import api from '@/lib/axios';
import { Car, SearchCarsParams } from '@/types/cars';
import { PaginatedData } from '@/types/common';

export async function searchCars(params: SearchCarsParams): Promise<PaginatedData<Car>> {
  const { data } = await api.get('/fleet/cars', { params });
  return data.data;
}

export async function getCar(id: string): Promise<Car> {
  const { data } = await api.get(`/fleet/cars/${id}`);
  return data.data;
}

export async function getCarAvailability(
  id: string,
  startDate: string,
  endDate: string
): Promise<{ available: boolean }> {
  const { data } = await api.get(`/fleet/cars/${id}/availability`, {
    params: { startDate, endDate },
  });
  return data.data;
}
```

- [ ] **Step 3: Create `src/lib/api/bookings.ts`**

```ts
import api from '@/lib/axios';
import { Booking, CreateBookingRequest, CancelBookingRequest } from '@/types/bookings';
import { BookingStatus } from '@/types/bookings';

export async function createBooking(body: CreateBookingRequest): Promise<Booking> {
  const { data } = await api.post('/bookings', body);
  return data.data;
}

export async function listBookings(status?: BookingStatus): Promise<Booking[]> {
  const { data } = await api.get('/bookings', { params: status ? { status } : {} });
  return data.data;
}

export async function getBooking(id: string): Promise<Booking> {
  const { data } = await api.get(`/bookings/${id}`);
  return data.data;
}

export async function cancelBooking(id: string, body: CancelBookingRequest): Promise<Booking> {
  const { data } = await api.put(`/bookings/${id}/cancel`, body);
  return data.data;
}
```

- [ ] **Step 4: Create `src/lib/api/customers.ts`**

```ts
import api from '@/lib/axios';
import { CustomerProfile, UpdateProfileRequest } from '@/types/customers';
import { Booking } from '@/types/bookings';

export async function getProfile(): Promise<CustomerProfile> {
  const { data } = await api.get('/customers/profile');
  return data.data;
}

export async function updateProfile(body: UpdateProfileRequest): Promise<CustomerProfile> {
  const { data } = await api.put('/customers/profile', body);
  return data.data;
}

export async function getRentalHistory(): Promise<Booking[]> {
  const { data } = await api.get('/customers/rental-history');
  return data.data;
}
```

- [ ] **Step 5: Create `src/lib/api/documents.ts`**

```ts
import api from '@/lib/axios';
import { Document, DocumentType } from '@/types/documents';

export async function listDocuments(): Promise<Document[]> {
  const { data } = await api.get('/documents');
  return data.data;
}

export async function uploadDocument(type: DocumentType, file: File): Promise<Document> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('type', type);
  const { data } = await api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data.data;
}
```

- [ ] **Step 6: Create `src/lib/api/payments.ts`**

```ts
import api from '@/lib/axios';
import { CheckoutResponse, Payment } from '@/types/payments';

export async function checkout(bookingId: string): Promise<CheckoutResponse> {
  const { data } = await api.post('/payments/checkout', { bookingId });
  return data.data;
}

export async function getPayment(id: string): Promise<Payment> {
  const { data } = await api.get(`/payments/${id}`);
  return data.data;
}
```

- [ ] **Step 7: Commit**

```bash
git add src/lib/api && git commit -m "feat: add API modules for all backend endpoints"
```

---

### Task 5: Search Store + TanStack Query Hooks

**Files:**
- Create: `src/stores/searchStore.ts`
- Create: `src/stores/__tests__/searchStore.test.ts`
- Create: `src/providers/QueryProvider.tsx`
- Create: `src/hooks/useCars.ts`
- Create: `src/hooks/useBookings.ts`
- Create: `src/hooks/useCustomer.ts`
- Create: `src/hooks/useDocuments.ts`
- Create: `src/hooks/usePayments.ts`

- [ ] **Step 1: Write failing test for searchStore**

Create `src/stores/__tests__/searchStore.test.ts`:

```ts
import { describe, it, expect, beforeEach } from 'vitest';
import { useSearchStore } from '@/stores/searchStore';

describe('searchStore', () => {
  beforeEach(() => {
    useSearchStore.setState({
      startDate: null,
      endDate: null,
      transmission: null,
      fuelType: null,
      seats: null,
    });
  });

  it('setFilters updates only specified fields', () => {
    useSearchStore.getState().setFilters({ startDate: '2025-06-01', seats: 5 });
    const state = useSearchStore.getState();
    expect(state.startDate).toBe('2025-06-01');
    expect(state.seats).toBe(5);
    expect(state.endDate).toBeNull();
  });

  it('reset clears all filters', () => {
    useSearchStore.getState().setFilters({ startDate: '2025-06-01', transmission: 'AUTOMATIC' });
    useSearchStore.getState().reset();
    const state = useSearchStore.getState();
    expect(state.startDate).toBeNull();
    expect(state.transmission).toBeNull();
  });
});
```

- [ ] **Step 2: Run test — expect FAIL**

```bash
npm run test:run src/stores/__tests__/searchStore.test.ts
```

Expected: FAIL — `Cannot find module '@/stores/searchStore'`

- [ ] **Step 3: Create `src/stores/searchStore.ts`**

```ts
import { create } from 'zustand';
import { Transmission, FuelType } from '@/types/cars';

interface SearchFilters {
  startDate: string | null;
  endDate: string | null;
  transmission: Transmission | null;
  fuelType: FuelType | null;
  seats: number | null;
}

interface SearchState extends SearchFilters {
  setFilters: (filters: Partial<SearchFilters>) => void;
  reset: () => void;
}

const initialFilters: SearchFilters = {
  startDate: null,
  endDate: null,
  transmission: null,
  fuelType: null,
  seats: null,
};

export const useSearchStore = create<SearchState>((set) => ({
  ...initialFilters,
  setFilters: (filters) => set((state) => ({ ...state, ...filters })),
  reset: () => set(initialFilters),
}));
```

- [ ] **Step 4: Run test — expect PASS**

```bash
npm run test:run src/stores/__tests__/searchStore.test.ts
```

Expected: PASS

- [ ] **Step 5: Create `src/providers/QueryProvider.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider, MutationCache } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { AxiosError } from 'axios';

function getErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    return error.response?.data?.error?.message ?? error.message;
  }
  return error instanceof Error ? error.message : 'Something went wrong';
}

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        mutationCache: new MutationCache({
          onError: (error) => {
            toast.error(getErrorMessage(error));
          },
        }),
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            retry: 1,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster richColors position="top-right" />
    </QueryClientProvider>
  );
}
```

- [ ] **Step 6: Create `src/hooks/useCars.ts`**

```ts
import { useQuery } from '@tanstack/react-query';
import { searchCars, getCar, getCarAvailability } from '@/lib/api/cars';
import { SearchCarsParams } from '@/types/cars';

export function useSearchCars(params: SearchCarsParams) {
  return useQuery({
    queryKey: ['cars', params],
    queryFn: () => searchCars(params),
  });
}

export function useCar(id: string) {
  return useQuery({
    queryKey: ['cars', id],
    queryFn: () => getCar(id),
    enabled: !!id,
  });
}

export function useCarAvailability(id: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ['cars', id, 'availability', startDate, endDate],
    queryFn: () => getCarAvailability(id, startDate!, endDate!),
    enabled: !!id && !!startDate && !!endDate,
  });
}
```

- [ ] **Step 7: Create `src/hooks/useBookings.ts`**

```ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listBookings, getBooking, createBooking, cancelBooking } from '@/lib/api/bookings';
import { BookingStatus, CreateBookingRequest, CancelBookingRequest } from '@/types/bookings';

export function useBookings(status?: BookingStatus) {
  return useQuery({
    queryKey: ['bookings', status],
    queryFn: () => listBookings(status),
  });
}

export function useBooking(id: string) {
  return useQuery({
    queryKey: ['bookings', id],
    queryFn: () => getBooking(id),
    enabled: !!id,
  });
}

export function useCreateBooking() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateBookingRequest) => createBooking(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['bookings'] }),
  });
}

export function useCancelBooking(bookingId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CancelBookingRequest) => cancelBooking(bookingId, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['bookings'] });
      qc.invalidateQueries({ queryKey: ['bookings', bookingId] });
    },
  });
}
```

- [ ] **Step 8: Create `src/hooks/useCustomer.ts`**

```ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getProfile, updateProfile } from '@/lib/api/customers';
import { UpdateProfileRequest } from '@/types/customers';
import { useAuthStore } from '@/stores/authStore';

export function useProfile() {
  const { isAuthenticated } = useAuthStore();
  return useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
    enabled: isAuthenticated,   // don't fire when logged out
  });
}

export function useUpdateProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: UpdateProfileRequest) => updateProfile(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['profile'] }),
  });
}
```

- [ ] **Step 9: Create `src/hooks/useDocuments.ts`**

```ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listDocuments, uploadDocument } from '@/lib/api/documents';
import { DocumentType } from '@/types/documents';

export function useDocuments() {
  return useQuery({
    queryKey: ['documents'],
    queryFn: listDocuments,
  });
}

export function useUploadDocument() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ type, file }: { type: DocumentType; file: File }) =>
      uploadDocument(type, file),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['documents'] }),
  });
}
```

- [ ] **Step 10: Create `src/hooks/usePayments.ts`**

```ts
import { useQuery, useMutation } from '@tanstack/react-query';
import { checkout, getPayment } from '@/lib/api/payments';

export function useCheckout() {
  return useMutation({
    mutationFn: (bookingId: string) => checkout(bookingId),
  });
}

export function usePayment(id: string) {
  return useQuery({
    queryKey: ['payments', id],
    queryFn: () => getPayment(id),
    enabled: !!id,
  });
}
```

- [ ] **Step 11: Run all tests**

```bash
npm run test:run
```

Expected: all PASS

- [ ] **Step 12: Commit**

```bash
git add src/stores src/providers src/hooks && git commit -m "feat: add search store, QueryProvider, and TanStack Query hooks"
```

---

### Task 6: Root Layout + Auth Pages

**Files:**
- Modify: `src/app/layout.tsx`
- Create: `src/app/(auth)/layout.tsx`
- Create: `src/components/auth/LoginForm.tsx`
- Create: `src/components/auth/RegisterForm.tsx`
- Create: `src/app/(auth)/login/page.tsx`
- Create: `src/app/(auth)/register/page.tsx`
- Create: `src/app/(auth)/verify-email/page.tsx`
- Create: `src/app/(auth)/forgot-password/page.tsx`
- Create: `src/app/(auth)/reset-password/page.tsx`

- [ ] **Step 1: Update `src/app/layout.tsx`**

```tsx
import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { QueryProvider } from '@/providers/QueryProvider';

export const metadata: Metadata = {
  title: 'DriveEasy — Car Rental',
  description: 'Affordable car rentals, flexible bookings',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="font-sans">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 2: Create `src/app/(auth)/layout.tsx`**

```tsx
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
```

- [ ] **Step 3: Create `src/components/auth/LoginForm.tsx`**

```tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { login } from '@/lib/api/auth';
import { useAuthStore } from '@/stores/authStore';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type FormValues = z.infer<typeof schema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login: storeLogin } = useAuthStore();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(values: FormValues) {
    try {
      const response = await login(values);
      storeLogin(response);
      const redirect = searchParams.get('redirect') ?? '/';
      router.push(redirect);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: { message?: string } } } })
        ?.response?.data?.error?.message ?? 'Login failed';
      toast.error(msg);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Welcome back</CardTitle>
        <CardDescription>Sign in to your DriveEasy account</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="••••••••" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm text-muted-foreground space-y-1">
          <p>
            <Link href="/forgot-password" className="text-primary hover:underline">
              Forgot password?
            </Link>
          </p>
          <p>
            No account?{' '}
            <Link href="/register" className="text-primary hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 4: Create `src/components/auth/RegisterForm.tsx`**

```tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

import { register } from '@/lib/api/auth';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  driverLicense: z.string().min(1, 'Driver license number is required'),
  licenseExpiry: z.string().min(1, 'License expiry date is required'),
});

type FormValues = z.infer<typeof schema>;

export function RegisterForm() {
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '', lastName: '', email: '', phone: '',
      password: '', driverLicense: '', licenseExpiry: '',
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      await register(values);
      toast.success('Account created! Check your email to verify your account.');
      router.push('/login');
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: { message?: string } } } })
        ?.response?.data?.error?.message ?? 'Registration failed';
      toast.error(msg);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Create account</CardTitle>
        <CardDescription>Sign up to start renting cars</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField control={form.control} name="firstName" render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl><Input placeholder="Juan" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="lastName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl><Input placeholder="Dela Cruz" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem>
                <FormLabel>Phone</FormLabel>
                <FormControl><Input type="tel" placeholder="+63 912 345 6789" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="password" render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl><Input type="password" placeholder="Min. 8 characters" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="driverLicense" render={({ field }) => (
              <FormItem>
                <FormLabel>Driver license number</FormLabel>
                <FormControl><Input placeholder="N01-23-456789" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="licenseExpiry" render={({ field }) => (
              <FormItem>
                <FormLabel>License expiry date</FormLabel>
                <FormControl><Input type="date" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? 'Creating account…' : 'Create Account'}
            </Button>
          </form>
        </Form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 5: Create `src/app/(auth)/login/page.tsx`**

```tsx
import { Suspense } from 'react';
import { LoginForm } from '@/components/auth/LoginForm';

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
```

(`Suspense` required because `LoginForm` uses `useSearchParams`.)

- [ ] **Step 6: Create `src/app/(auth)/register/page.tsx`**

```tsx
import { RegisterForm } from '@/components/auth/RegisterForm';

export default function RegisterPage() {
  return <RegisterForm />;
}
```

- [ ] **Step 7: Create `src/app/(auth)/verify-email/page.tsx`**

```tsx
'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { verifyEmail } from '@/lib/api/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) { setStatus('error'); return; }
    verifyEmail({ token })
      .then(() => setStatus('success'))
      .catch(() => setStatus('error'));
  }, [searchParams]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Email Verification</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        {status === 'loading' && <p className="text-muted-foreground">Verifying your email…</p>}
        {status === 'success' && (
          <>
            <p className="text-primary font-medium">Email verified! You can now sign in.</p>
            <Button onClick={() => router.push('/login')}>Go to Sign In</Button>
          </>
        )}
        {status === 'error' && (
          <>
            <p className="text-destructive">Verification failed. The link may be expired.</p>
            <Button variant="outline" onClick={() => router.push('/login')}>Go to Sign In</Button>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function VerifyEmailPage() {
  return <Suspense><VerifyEmailContent /></Suspense>;
}
```

- [ ] **Step 8: Create `src/app/(auth)/forgot-password/page.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { forgotPassword } from '@/lib/api/auth';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const schema = z.object({ email: z.string().email() });
type FormValues = z.infer<typeof schema>;

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { email: '' } });

  async function onSubmit(values: FormValues) {
    await forgotPassword(values);
    setSent(true);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reset password</CardTitle>
        <CardDescription>Enter your email and we&apos;ll send a reset link</CardDescription>
      </CardHeader>
      <CardContent>
        {sent ? (
          <div className="text-center space-y-3">
            <p className="text-primary font-medium">Check your email for a reset link.</p>
            <Link href="/login" className="text-sm text-muted-foreground hover:underline">Back to sign in</Link>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                Send Reset Link
              </Button>
              <p className="text-center text-sm">
                <Link href="/login" className="text-muted-foreground hover:underline">Back to sign in</Link>
              </p>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 9: Create `src/app/(auth)/reset-password/page.tsx`**

```tsx
'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { resetPassword } from '@/lib/api/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const schema = z.object({
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirm: z.string(),
}).refine((d) => d.newPassword === d.confirm, { message: 'Passwords do not match', path: ['confirm'] });

type FormValues = z.infer<typeof schema>;

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const form = useForm<FormValues>({ resolver: zodResolver(schema), defaultValues: { newPassword: '', confirm: '' } });

  async function onSubmit(values: FormValues) {
    const token = searchParams.get('token') ?? '';
    try {
      await resetPassword({ token, newPassword: values.newPassword });
      toast.success('Password reset! You can now sign in.');
      router.push('/login');
    } catch {
      toast.error('Reset failed. The link may be expired.');
    }
  }

  return (
    <Card>
      <CardHeader><CardTitle>Set new password</CardTitle></CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="newPassword" render={({ field }) => (
              <FormItem>
                <FormLabel>New password</FormLabel>
                <FormControl><Input type="password" placeholder="Min. 8 characters" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="confirm" render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm password</FormLabel>
                <FormControl><Input type="password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              Reset Password
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

export default function ResetPasswordPage() {
  return <Suspense><ResetPasswordContent /></Suspense>;
}
```

- [ ] **Step 10: Commit**

```bash
git add src/app src/components/auth && git commit -m "feat: add auth pages (login, register, verify-email, forgot/reset password)"
```

---

### Task 7: Header + AuthGuard + Main Layout

**Files:**
- Create: `src/components/layout/Header.tsx`
- Create: `src/components/layout/AuthGuard.tsx`
- Create: `src/app/(main)/layout.tsx`

- [ ] **Step 1: Create `src/components/layout/Header.tsx`**

```tsx
'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Bell, Car, LogOut, User, FileText } from 'lucide-react';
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

  function handleLogout() {
    logout();
    router.push('/');
  }

  const initials = user ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase() : '';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg text-foreground">
          <Car className="h-5 w-5 text-primary" />
          DriveEasy
        </Link>

        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <Link href="/bookings" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                My Bookings
              </Link>
              {/* Notifications stub — backend endpoint not yet available */}
              <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
                <Bell className="h-4 w-4" />
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full p-0">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5 text-sm font-medium">
                    {user?.firstName} {user?.lastName}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <User className="mr-2 h-4 w-4" /> Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/documents" className="cursor-pointer">
                      <FileText className="mr-2 h-4 w-4" /> Documents
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-destructive">
                    <LogOut className="mr-2 h-4 w-4" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">Sign In</Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Sign Up</Button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Create `src/components/layout/AuthGuard.tsx`**

```tsx
'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';

const PROTECTED = ['/bookings', '/profile', '/documents'];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, _hydrated } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!_hydrated) return;
    const isProtected = PROTECTED.some((p) => pathname.startsWith(p));
    if (isProtected && !isAuthenticated) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [_hydrated, isAuthenticated, pathname, router]);

  if (!_hydrated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return <>{children}</>;
}
```

- [ ] **Step 3: Create `src/app/(main)/layout.tsx`**

```tsx
import { Header } from '@/components/layout/Header';
import { AuthGuard } from '@/components/layout/AuthGuard';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </AuthGuard>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/layout src/app/\(main\)/layout.tsx && git commit -m "feat: add Header, AuthGuard, and main layout"
```

---

### Task 8: Home Page — Car Search & Listing

**Files:**
- Create: `src/components/cars/CarFilters.tsx`
- Create: `src/components/cars/CarCard.tsx`
- Create: `src/components/cars/CarGrid.tsx`
- Create: `src/app/(main)/page.tsx`

- [ ] **Step 1: Create `src/components/cars/CarCard.tsx`**

```tsx
import Link from 'next/link';
import { Car2 } from 'lucide-react';
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function CarCard({ car }: { car: Car }) {
  return (
    <Card className="overflow-hidden hover:shadow-md transition-shadow">
      <div className="bg-secondary h-36 flex items-center justify-center">
        <Car2 className="h-16 w-16 text-primary/40" />
      </div>
      <CardContent className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground">
            {car.make} {car.model}
          </h3>
          <p className="text-sm text-muted-foreground">{car.year}</p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Badge variant="secondary">{car.seats} seats</Badge>
          <Badge variant="secondary">{car.transmission}</Badge>
          <Badge variant="secondary">{car.fuelType}</Badge>
        </div>
        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="text-lg font-bold text-primary">{formatCurrency(car.dailyRate)}</span>
            <span className="text-xs text-muted-foreground"> /day</span>
          </div>
          <Button asChild size="sm">
            <Link href={`/cars/${car.id}`}>View Details</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 2: Create `src/components/cars/CarGrid.tsx`**

```tsx
import { Car } from '@/types/cars';
import { CarCard } from './CarCard';
import { Car2 } from 'lucide-react';

interface CarGridProps {
  cars: Car[];
  isLoading?: boolean;
}

export function CarGrid({ cars, isLoading }: CarGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-64 rounded-lg bg-secondary animate-pulse" />
        ))}
      </div>
    );
  }

  if (cars.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center gap-3 text-muted-foreground">
        <Car2 className="h-12 w-12 opacity-30" />
        <p className="font-medium">No cars available for your search</p>
        <p className="text-sm">Try adjusting your filters or dates</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Create `src/components/cars/CarFilters.tsx`**

```tsx
'use client';

import { useSearchStore } from '@/stores/searchStore';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

interface CarFiltersProps {
  onSearch: () => void;
}

export function CarFilters({ onSearch }: CarFiltersProps) {
  const { startDate, endDate, transmission, fuelType, seats, setFilters, reset } = useSearchStore();

  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
      <h2 className="font-semibold text-foreground mb-4">Find your car</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="space-y-1">
          <Label htmlFor="startDate" className="text-xs">Pick-up date</Label>
          <Input
            id="startDate"
            type="date"
            value={startDate ?? ''}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setFilters({ startDate: e.target.value || null })}
          />
        </div>
        <div className="space-y-1">
          <Label htmlFor="endDate" className="text-xs">Return date</Label>
          <Input
            id="endDate"
            type="date"
            value={endDate ?? ''}
            min={startDate ?? new Date().toISOString().split('T')[0]}
            onChange={(e) => setFilters({ endDate: e.target.value || null })}
          />
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Transmission</Label>
          <Select
            value={transmission ?? 'any'}
            onValueChange={(v) => setFilters({ transmission: v === 'any' ? null : (v as 'MANUAL' | 'AUTOMATIC') })}
          >
            <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="AUTOMATIC">Automatic</SelectItem>
              <SelectItem value="MANUAL">Manual</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Fuel type</Label>
          <Select
            value={fuelType ?? 'any'}
            onValueChange={(v) => setFilters({ fuelType: v === 'any' ? null : (v as 'GASOLINE' | 'DIESEL' | 'HYBRID' | 'ELECTRIC') })}
          >
            <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any</SelectItem>
              <SelectItem value="GASOLINE">Gasoline</SelectItem>
              <SelectItem value="DIESEL">Diesel</SelectItem>
              <SelectItem value="HYBRID">Hybrid</SelectItem>
              <SelectItem value="ELECTRIC">Electric</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1">
          <Label className="text-xs">Min. seats</Label>
          <Select
            value={seats?.toString() ?? 'any'}
            onValueChange={(v) => setFilters({ seats: v === 'any' ? null : parseInt(v) })}
          >
            <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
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
        <Button onClick={onSearch} className="flex-1">Search</Button>
        <Button variant="outline" onClick={() => { reset(); onSearch(); }}>Clear</Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Create `src/app/(main)/page.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useSearchStore } from '@/stores/searchStore';
import { useSearchCars } from '@/hooks/useCars';
import { CarFilters } from '@/components/cars/CarFilters';
import { CarGrid } from '@/components/cars/CarGrid';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  const { startDate, endDate, transmission, fuelType, seats } = useSearchStore();
  const [page, setPage] = useState(1);
  const [committed, setCommitted] = useState({
    startDate, endDate, transmission, fuelType, seats, page,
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
    setPage(1);
    setCommitted({ startDate, endDate, transmission, fuelType, seats, page: 1 });
  }

  const cars = data?.data ?? [];
  const pagination = data?.pagination;

  return (
    <div className="space-y-8">
      <CarFilters onSearch={handleSearch} />

      <div>
        {pagination && (
          <p className="text-sm text-muted-foreground mb-4">
            {pagination.total} car{pagination.total !== 1 ? 's' : ''} available
          </p>
        )}
        <CarGrid cars={cars} isLoading={isLoading} />
      </div>

      {pagination && pagination.totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <Button
            variant="outline" size="sm"
            disabled={committed.page === 1}
            onClick={() => {
              const prev = Math.max(1, committed.page - 1);
              setPage(prev);
              setCommitted((c) => ({ ...c, page: prev }));
            }}
          >
            Previous
          </Button>
          <span className="flex items-center text-sm text-muted-foreground px-2">
            Page {committed.page} of {pagination.totalPages}
          </span>
          <Button
            variant="outline" size="sm"
            disabled={committed.page === pagination.totalPages}
            onClick={() => {
              const next = Math.min(pagination.totalPages, committed.page + 1);
              setPage(next);
              setCommitted((c) => ({ ...c, page: next }));
            }}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/components/cars src/app/\(main\)/page.tsx && git commit -m "feat: add home page with car search, filters, and grid"
```

---

### Task 9: Car Detail + Booking Form

**Files:**
- Create: `src/components/cars/CarDetail.tsx`
- Create: `src/components/bookings/BookingForm.tsx`
- Create: `src/app/(main)/cars/[id]/page.tsx`

- [ ] **Step 1: Create `src/components/bookings/BookingForm.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Car } from '@/types/cars';
import { useAuthStore } from '@/stores/authStore';
import { useCreateBooking } from '@/hooks/useBookings';
import { useCheckout } from '@/hooks/usePayments';
import { useProfile } from '@/hooks/useCustomer';
import { formatCurrency, calculateDays } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

export function BookingForm({ car }: { car: Car }) {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const { data: profile } = useProfile();
  const createBooking = useCreateBooking();
  const checkoutMutation = useCheckout();

  const today = new Date().toISOString().split('T')[0];
  const days = startDate && endDate ? calculateDays(startDate, endDate) : 0;
  const total = days > 0 ? days * parseFloat(car.dailyRate) : 0;

  async function handleBook() {
    if (!isAuthenticated) {
      router.push(`/login?redirect=/cars/${car.id}`);
      return;
    }
    if (!startDate || !endDate) {
      toast.error('Please select pick-up and return dates');
      return;
    }
    if (days <= 0) {
      toast.error('Return date must be after pick-up date');
      return;
    }
    try {
      const booking = await createBooking.mutateAsync({ carId: car.id, startDate, endDate });
      const { checkoutUrl } = await checkoutMutation.mutateAsync(booking.id);
      window.location.href = checkoutUrl;
    } catch {
      // Errors handled by QueryProvider's global MutationCache onError
    }
  }

  const isPending = createBooking.isPending || checkoutMutation.isPending;
  const notVerified = isAuthenticated && profile && !profile.documentVerified;

  return (
    <div className="space-y-4">
      {notVerified && (
        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Your documents are not yet verified. Upload your driver&apos;s license and ID in{' '}
            <a href="/documents" className="underline text-primary">Documents</a>{' '}
            before booking.
          </AlertDescription>
        </Alert>
      )}

      <div className="space-y-1">
        <Label htmlFor="bf-start" className="text-sm">Pick-up date</Label>
        <Input
          id="bf-start"
          type="date"
          min={today}
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
        />
      </div>
      <div className="space-y-1">
        <Label htmlFor="bf-end" className="text-sm">Return date</Label>
        <Input
          id="bf-end"
          type="date"
          min={startDate || today}
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />
      </div>

      {days > 0 && (
        <div className="rounded-lg bg-secondary p-3 space-y-1 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>{days} day{days !== 1 ? 's' : ''} × {formatCurrency(car.dailyRate)}</span>
            <span>{formatCurrency(total)}</span>
          </div>
          <div className="flex justify-between font-semibold text-foreground pt-1 border-t border-border">
            <span>Total</span>
            <span className="text-primary">{formatCurrency(total)}</span>
          </div>
        </div>
      )}

      <Button
        className="w-full"
        onClick={handleBook}
        disabled={isPending || (isAuthenticated && notVerified === true)}
      >
        {isPending ? 'Processing…' : isAuthenticated ? 'Book Now' : 'Sign In to Book'}
      </Button>
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/cars/CarDetail.tsx`**

```tsx
import { Car } from '@/types/cars';
import { formatCurrency } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Car2, Fuel, Users, Zap } from 'lucide-react';

const statusColors: Record<string, string> = {
  AVAILABLE: 'bg-emerald-100 text-emerald-800',
  BOOKED: 'bg-amber-100 text-amber-800',
  MAINTENANCE: 'bg-red-100 text-red-800',
};

export function CarDetail({ car }: { car: Car }) {
  return (
    <div className="space-y-4">
      <div className="bg-secondary rounded-xl h-48 flex items-center justify-center">
        <Car2 className="h-24 w-24 text-primary/30" />
      </div>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {car.make} {car.model}
          </h1>
          <p className="text-muted-foreground">{car.year}</p>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[car.status] ?? 'bg-secondary'}`}>
          {car.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 text-sm">
          <Users className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">{car.seats} seats</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Zap className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">{car.transmission}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Fuel className="h-4 w-4 text-primary" />
          <span className="text-muted-foreground">{car.fuelType}</span>
        </div>
      </div>

      <Separator />

      <div className="text-2xl font-bold text-primary">
        {formatCurrency(car.dailyRate)}
        <span className="text-sm font-normal text-muted-foreground"> / day</span>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Create `src/app/(main)/cars/[id]/page.tsx`**

```tsx
'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { useCar } from '@/hooks/useCars';
import { CarDetail } from '@/components/cars/CarDetail';
import { BookingForm } from '@/components/bookings/BookingForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: car, isLoading, isError } = useCar(id);

  if (isLoading) {
    return <div className="h-64 rounded-xl bg-secondary animate-pulse" />;
  }

  if (isError || !car) {
    return (
      <div className="text-center py-20 text-muted-foreground">
        Car not found.{' '}
        <Link href="/" className="text-primary underline">Browse all cars</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ChevronLeft className="h-4 w-4 mr-1" /> Back to cars
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <CarDetail car={car} />
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Book this car</CardTitle>
          </CardHeader>
          <CardContent>
            <BookingForm car={car} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add src/components/cars/CarDetail.tsx src/components/bookings/BookingForm.tsx src/app/\(main\)/cars && git commit -m "feat: add car detail page with inline booking form"
```

---

### Task 10: Bookings Pages

**Files:**
- Create: `src/components/bookings/BookingStatusBadge.tsx`
- Create: `src/components/bookings/BookingCard.tsx`
- Create: `src/components/bookings/BookingDetail.tsx`
- Create: `src/app/(main)/bookings/page.tsx`
- Create: `src/app/(main)/bookings/[id]/page.tsx`
- Create: `src/app/(main)/bookings/[id]/success/page.tsx`
- Create: `src/app/(main)/bookings/[id]/cancel/page.tsx`

- [ ] **Step 1: Create `src/components/bookings/BookingStatusBadge.tsx`**

```tsx
import { BookingStatus } from '@/types/bookings';

const config: Record<BookingStatus, { label: string; className: string }> = {
  PENDING:   { label: 'Pending',   className: 'bg-amber-100 text-amber-800' },
  CONFIRMED: { label: 'Confirmed', className: 'bg-blue-100 text-blue-800' },
  COMPLETED: { label: 'Completed', className: 'bg-emerald-100 text-emerald-800' },
  CANCELLED: { label: 'Cancelled', className: 'bg-red-100 text-red-800' },
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const { label, className } = config[status] ?? { label: status, className: 'bg-secondary' };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
      {label}
    </span>
  );
}
```

- [ ] **Step 2: Create `src/components/bookings/BookingCard.tsx`**

```tsx
import Link from 'next/link';
import { Booking } from '@/types/bookings';
import { formatCurrency, formatDateShort } from '@/lib/utils';
import { BookingStatusBadge } from './BookingStatusBadge';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

export function BookingCard({ booking }: { booking: Booking }) {
  const car = booking.car;
  return (
    <Link href={`/bookings/${booking.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer">
        <CardContent className="p-4 flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-semibold text-foreground">
              {car ? `${car.make} ${car.model}` : 'Car Rental'}
            </p>
            <p className="text-sm text-muted-foreground">
              {formatDateShort(booking.startDate)} – {formatDateShort(booking.endDate)}
            </p>
            <p className="text-sm text-muted-foreground">
              {formatCurrency(booking.totalPrice)} total
            </p>
          </div>
          <div className="flex items-center gap-2">
            <BookingStatusBadge status={booking.status} />
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
```

- [ ] **Step 3: Create `src/app/(main)/bookings/page.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useBookings } from '@/hooks/useBookings';
import { BookingCard } from '@/components/bookings/BookingCard';
import { BookingStatus } from '@/types/bookings';
import { Skeleton } from '@/components/ui/skeleton';

const TABS: { label: string; value: BookingStatus | undefined }[] = [
  { label: 'All',       value: undefined    },
  { label: 'Pending',   value: 'PENDING'    },
  { label: 'Confirmed', value: 'CONFIRMED'  },
  { label: 'Completed', value: 'COMPLETED'  },
  { label: 'Cancelled', value: 'CANCELLED'  },
];

export default function BookingsPage() {
  const [activeStatus, setActiveStatus] = useState<BookingStatus | undefined>(undefined);
  const { data: bookings, isLoading } = useBookings(activeStatus);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground">My Bookings</h1>

      <div className="flex gap-2 flex-wrap">
        {TABS.map((tab) => (
          <button
            key={tab.label}
            onClick={() => setActiveStatus(tab.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              activeStatus === tab.value
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:bg-secondary/80'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => <Skeleton key={i} className="h-24 w-full" />)}
        </div>
      ) : bookings?.length === 0 ? (
        <div className="py-16 text-center text-muted-foreground">
          <p>No {activeStatus?.toLowerCase() ?? ''} bookings yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings?.map((b) => <BookingCard key={b.id} booking={b} />)}
        </div>
      )}
    </div>
  );
}
```

- [ ] **Step 4: Create `src/components/bookings/BookingDetail.tsx`**

```tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Booking } from '@/types/bookings';
import { useCancelBooking } from '@/hooks/useBookings';
import { useCheckout } from '@/hooks/usePayments';
import { formatCurrency, formatDate } from '@/lib/utils';
import { BookingStatusBadge } from './BookingStatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog';

export function BookingDetail({ booking }: { booking: Booking }) {
  const [reason, setReason] = useState('');
  const [open, setOpen] = useState(false);
  const cancelMutation = useCancelBooking(booking.id);
  const checkoutMutation = useCheckout();

  const canCancel = booking.status === 'PENDING' || booking.status === 'CONFIRMED';
  const needsPayment = booking.status === 'PENDING' && (!booking.payment || booking.payment.status === 'FAILED');

  async function handleCancel() {
    if (!reason.trim()) { toast.error('Please provide a cancellation reason'); return; }
    await cancelMutation.mutateAsync({ reason });
    setOpen(false);
    toast.success('Booking cancelled');
  }

  async function handlePayNow() {
    try {
      const { checkoutUrl } = await checkoutMutation.mutateAsync(booking.id);
      window.location.href = checkoutUrl;
    } catch { /* handled globally */ }
  }

  return (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Booking Details</h1>
        <BookingStatusBadge status={booking.status} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            {booking.car ? `${booking.car.make} ${booking.car.model}` : 'Car Rental'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Pick-up</span>
            <span>{formatDate(booking.startDate)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Return</span>
            <span>{formatDate(booking.endDate)}</span>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-primary">{formatCurrency(booking.totalPrice)}</span>
          </div>
          {booking.payment && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Payment</span>
              <span>{booking.payment.status}</span>
            </div>
          )}
          {booking.cancellationReason && (
            <div className="pt-2">
              <p className="text-muted-foreground text-xs">Cancellation reason:</p>
              <p className="text-sm">{booking.cancellationReason}</p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex gap-3">
        {needsPayment && (
          <Button onClick={handlePayNow} disabled={checkoutMutation.isPending} className="flex-1">
            {checkoutMutation.isPending ? 'Redirecting…' : 'Pay Now'}
          </Button>
        )}
        {canCancel && (
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex-1 text-destructive border-destructive hover:bg-destructive/5">
                Cancel Booking
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cancel this booking?</DialogTitle>
                <DialogDescription>This action cannot be undone.</DialogDescription>
              </DialogHeader>
              <Textarea
                placeholder="Please provide a reason for cancellation…"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={3}
              />
              <DialogFooter>
                <Button variant="outline" onClick={() => setOpen(false)}>Keep Booking</Button>
                <Button
                  variant="destructive"
                  onClick={handleCancel}
                  disabled={cancelMutation.isPending}
                >
                  {cancelMutation.isPending ? 'Cancelling…' : 'Yes, Cancel'}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Create `src/app/(main)/bookings/[id]/page.tsx`**

```tsx
'use client';

import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { useBooking } from '@/hooks/useBookings';
import { BookingDetail } from '@/components/bookings/BookingDetail';
import { Skeleton } from '@/components/ui/skeleton';

export default function BookingDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: booking, isLoading, isError } = useBooking(id);

  return (
    <div className="space-y-4">
      <Link href="/bookings" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="h-4 w-4 mr-1" /> My Bookings
      </Link>
      {isLoading && <Skeleton className="h-64 w-full max-w-xl mx-auto" />}
      {isError && <p className="text-center text-muted-foreground py-16">Booking not found.</p>}
      {booking && <BookingDetail booking={booking} />}
    </div>
  );
}
```

- [ ] **Step 6: Create `src/app/(main)/bookings/[id]/success/page.tsx`**

```tsx
'use client';

import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { useBooking } from '@/hooks/useBookings';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function BookingSuccessPage({ params }: { params: { id: string } }) {
  const { id } = params;
  const { data: booking } = useBooking(id);

  return (
    <div className="max-w-md mx-auto text-center space-y-6 py-10">
      <div className="flex justify-center">
        <CheckCircle className="h-16 w-16 text-emerald-500" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Booking Confirmed!</h1>
        <p className="text-muted-foreground mt-1">Payment received. Enjoy your ride!</p>
      </div>
      {booking && (
        <Card>
          <CardContent className="pt-6 space-y-2 text-sm text-left">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Car</span>
              <span className="font-medium">
                {booking.car ? `${booking.car.make} ${booking.car.model}` : '—'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Pick-up</span>
              <span>{formatDate(booking.startDate)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Return</span>
              <span>{formatDate(booking.endDate)}</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span>Total paid</span>
              <span className="text-primary">{formatCurrency(booking.totalPrice)}</span>
            </div>
          </CardContent>
        </Card>
      )}
      <Button asChild className="w-full">
        <Link href="/bookings">View My Bookings</Link>
      </Button>
    </div>
  );
}
```

- [ ] **Step 7: Create `src/app/(main)/bookings/[id]/cancel/page.tsx`**

```tsx
import Link from 'next/link';
import { XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BookingCancelPage({ params: _params }: { params: { id: string } }) {
  return (
    <div className="max-w-md mx-auto text-center space-y-6 py-10">
      <div className="flex justify-center">
        <XCircle className="h-16 w-16 text-destructive" />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Payment Cancelled</h1>
        <p className="text-muted-foreground mt-1">Your booking is still pending. You can try paying again.</p>
      </div>
      <div className="flex gap-3 justify-center">
        <Button asChild variant="outline">
          <Link href="/bookings">My Bookings</Link>
        </Button>
        <Button asChild>
          <Link href="/">Browse Cars</Link>
        </Button>
      </div>
    </div>
  );
}
```

- [ ] **Step 8: Commit**

```bash
git add src/components/bookings src/app/\(main\)/bookings && git commit -m "feat: add bookings list, detail, cancel flow, and PayMongo redirect pages"
```

---

### Task 11: Profile + Documents Pages

**Files:**
- Create: `src/app/(main)/profile/page.tsx`
- Create: `src/components/documents/DocumentStatusBadge.tsx`
- Create: `src/components/documents/DocumentUpload.tsx`
- Create: `src/app/(main)/documents/page.tsx`

- [ ] **Step 1: Create `src/app/(main)/profile/page.tsx`**

```tsx
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useProfile, useUpdateProfile } from '@/hooks/useCustomer';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/lib/utils';

const schema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName:  z.string().min(1, 'Required'),
  phone:     z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ProfilePage() {
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { firstName: '', lastName: '', phone: '' },
  });

  useEffect(() => {
    if (profile) {
      form.reset({
        firstName: profile.user.firstName,
        lastName:  profile.user.lastName,
        phone:     profile.user.phone ?? '',
      });
    }
  }, [profile, form]);

  async function onSubmit(values: FormValues) {
    await updateProfile.mutateAsync(values);
    toast.success('Profile updated');
  }

  if (isLoading) return <Skeleton className="h-64 max-w-lg mx-auto" />;

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Profile</h1>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Personal information</CardTitle>
          <CardDescription>Update your name and phone number</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="firstName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>First name</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
                <FormField control={form.control} name="lastName" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last name</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>
              <FormField control={form.control} name="phone" render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl><Input type="tel" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" disabled={updateProfile.isPending}>
                {updateProfile.isPending ? 'Saving…' : 'Save Changes'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {profile && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Account details</CardTitle>
            <CardDescription>Read-only information</CardDescription>
          </CardHeader>
          <CardContent className="text-sm space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email</span>
              <span>{profile.user.email}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Driver license</span>
              <span>{profile.driverLicense}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">License expiry</span>
              <span>{formatDate(profile.licenseExpiry)}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Documents verified</span>
              <span className={profile.documentVerified ? 'text-emerald-600 font-medium' : 'text-amber-600 font-medium'}>
                {profile.documentVerified ? 'Verified' : 'Pending'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total rentals</span>
              <span>{profile.totalRentals}</span>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create `src/components/documents/DocumentStatusBadge.tsx`**

```tsx
import { DocumentStatus } from '@/types/documents';

const config: Record<DocumentStatus, { label: string; className: string }> = {
  PENDING_REVIEW: { label: 'Pending Review', className: 'bg-amber-100 text-amber-800' },
  APPROVED:       { label: 'Approved',        className: 'bg-emerald-100 text-emerald-800' },
  REJECTED:       { label: 'Rejected',        className: 'bg-red-100 text-red-800' },
};

export function DocumentStatusBadge({ status }: { status: DocumentStatus }) {
  const { label, className } = config[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${className}`}>
      {label}
    </span>
  );
}
```

- [ ] **Step 3: Create `src/components/documents/DocumentUpload.tsx`**

```tsx
'use client';

import { useRef, useState } from 'react';
import { toast } from 'sonner';
import { Upload } from 'lucide-react';
import { DocumentType } from '@/types/documents';
import { useUploadDocument } from '@/hooks/useDocuments';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function DocumentUpload() {
  const [type, setType] = useState<DocumentType>('DRIVER_LICENSE');
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useUploadDocument();

  async function handleUpload() {
    if (!file) { toast.error('Please select a file'); return; }
    await upload.mutateAsync({ type, file });
    toast.success('Document uploaded');
    setFile(null);
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <Label className="text-sm">Document type</Label>
        <Select value={type} onValueChange={(v) => setType(v as DocumentType)}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DRIVER_LICENSE">Driver License</SelectItem>
            <SelectItem value="ID_PROOF">Government ID</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1">
        <Label className="text-sm">File (max 5 MB — JPG, PNG, PDF)</Label>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="block w-full text-sm text-muted-foreground file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-secondary file:text-foreground hover:file:bg-secondary/80"
        />
        {file && (
          <p className="text-xs text-muted-foreground mt-1">{file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>
        )}
      </div>

      <Button onClick={handleUpload} disabled={!file || upload.isPending} className="gap-2">
        <Upload className="h-4 w-4" />
        {upload.isPending ? 'Uploading…' : 'Upload Document'}
      </Button>
    </div>
  );
}
```

- [ ] **Step 4: Create `src/app/(main)/documents/page.tsx`**

```tsx
'use client';

import { useDocuments } from '@/hooks/useDocuments';
import { DocumentUpload } from '@/components/documents/DocumentUpload';
import { DocumentStatusBadge } from '@/components/documents/DocumentStatusBadge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/lib/utils';

const TYPE_LABELS: Record<string, string> = {
  DRIVER_LICENSE: 'Driver License',
  ID_PROOF: 'Government ID',
};

export default function DocumentsPage() {
  const { data: documents, isLoading } = useDocuments();

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Documents</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Upload your driver&apos;s license and a government ID to verify your account.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Upload document</CardTitle>
          <CardDescription>Accepted formats: JPG, PNG, PDF — max 5 MB</CardDescription>
        </CardHeader>
        <CardContent>
          <DocumentUpload />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Uploaded documents</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : !documents?.length ? (
            <p className="text-sm text-muted-foreground text-center py-4">No documents uploaded yet.</p>
          ) : (
            <div className="divide-y divide-border">
              {documents.map((doc) => (
                <div key={doc.id} className="py-3 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{TYPE_LABELS[doc.type] ?? doc.type}</p>
                    <p className="text-xs text-muted-foreground">Uploaded {formatDate(doc.uploadedAt)}</p>
                  </div>
                  <DocumentStatusBadge status={doc.status} />
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 5: Commit**

```bash
git add src/app/\(main\)/profile src/app/\(main\)/documents src/components/documents && git commit -m "feat: add profile and documents pages"
```

---

### Task 12: Final Wiring + .gitignore

- [ ] **Step 1: Add `.superpowers/` to `.gitignore`**

Open `.gitignore` and add:
```
# Superpowers brainstorming sessions
.superpowers/
```

- [ ] **Step 2: Run the dev server and verify all pages load**

```bash
npm run dev
```

Visit:
- `http://localhost:3001/` — car grid with search filters
- `http://localhost:3001/login` — login form
- `http://localhost:3001/register` — registration form
- `http://localhost:3001/bookings` — redirects to `/login` (auth guard working)

- [ ] **Step 3: Run all tests**

```bash
npm run test:run
```

Expected: all PASS

- [ ] **Step 4: Final commit**

```bash
git add .gitignore && git commit -m "chore: add .superpowers to .gitignore"
```
