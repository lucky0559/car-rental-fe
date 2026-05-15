# car-rental-fe Design Spec

**Date:** 2026-05-15  
**Scope:** Customer-facing Next.js frontend for the car rental service (admin panel is a separate future cycle)

---

## Overview

A customer-facing car rental web app that connects to the existing `car-rental-be` Express/Prisma backend. Users can browse available cars, make bookings, pay via PayMongo, and manage their account — all from a warm, approachable UI built with Next.js 14, Tailwind CSS, and shadcn/ui.

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Component library | shadcn/ui (warm orange theme) |
| Server state | TanStack Query v5 |
| Client state | Zustand |
| HTTP client | Axios |
| Forms | React Hook Form + Zod |
| Date picker | shadcn/ui DatePicker (built on react-day-picker) |
| Notifications/toasts | shadcn/ui Sonner |
| Icons | lucide-react |

---

## Visual Design

- **Style:** Warm & Approachable
- **Background:** `#FFF7ED` (cream/orange-50)
- **Primary accent:** `#EA580C` (orange-600)
- **Text primary:** `#431407` (orange-950)
- **Text secondary:** `#9A3412` (orange-800)
- **Border:** `#FED7AA` (orange-200)
- **Card background:** `#FFFFFF`
- **Tag/pill background:** `#FFEDD5` (orange-100)

---

## Route Structure

```
app/
├── (main)/                          ← shared top-nav layout
│   ├── layout.tsx                   ← Header + AuthGuard for protected routes
│   ├── page.tsx                     → / — car search + listing grid
│   ├── cars/
│   │   └── [id]/page.tsx            → car detail + inline booking form
│   ├── bookings/
│   │   ├── page.tsx                 → my bookings list (auth-guarded)
│   │   └── [id]/page.tsx            → booking detail + cancel (auth-guarded)
│   ├── profile/page.tsx             → profile settings (auth-guarded)
│   ├── documents/page.tsx           → document upload & status (auth-guarded)
│   └── payment/
│       ├── success/page.tsx         → PayMongo redirect landing
│       └── failed/page.tsx          → payment failure
└── (auth)/                          ← minimal layout, no top nav
    ├── login/page.tsx
    ├── register/page.tsx
    ├── verify-email/page.tsx
    ├── forgot-password/page.tsx
    └── reset-password/page.tsx
```

---

## Folder Structure

```
src/
├── app/                        ← Next.js App Router
├── components/
│   ├── ui/                     ← shadcn components (Button, Input, Dialog, etc.)
│   ├── layout/
│   │   ├── Header.tsx          ← top nav (logo, links, user menu, notifications bell)
│   │   └── AuthGuard.tsx       ← redirects unauthenticated users to /login
│   ├── cars/
│   │   ├── CarCard.tsx
│   │   ├── CarGrid.tsx
│   │   ├── CarFilters.tsx      ← date range + transmission/fuel/seats selects
│   │   └── CarDetail.tsx
│   ├── bookings/
│   │   ├── BookingForm.tsx     ← inline on car detail page
│   │   ├── BookingCard.tsx
│   │   ├── BookingDetail.tsx
│   │   └── BookingStatusBadge.tsx
│   ├── auth/
│   │   ├── LoginForm.tsx
│   │   ├── RegisterForm.tsx
│   │   └── ResetPasswordForm.tsx
│   └── documents/
│       ├── DocumentUpload.tsx
│       └── DocumentStatusBadge.tsx
├── lib/
│   ├── axios.ts                ← Axios instance + JWT interceptors
│   ├── api/
│   │   ├── auth.ts
│   │   ├── cars.ts
│   │   ├── bookings.ts
│   │   ├── customers.ts
│   │   ├── documents.ts
│   │   ├── payments.ts
│   │   └── notifications.ts
│   └── utils.ts                ← cn(), formatCurrency(), formatDate()
├── stores/
│   ├── authStore.ts            ← user, tokens, isAuthenticated, login(), logout()
│   └── searchStore.ts          ← startDate, endDate, transmission, fuelType, seats
├── hooks/
│   ├── useCars.ts              ← useSearchCars, useCar, useCarAvailability
│   ├── useBookings.ts          ← useBookings, useBooking, useCreateBooking, useCancelBooking
│   ├── useCustomer.ts          ← useProfile, useUpdateProfile, useRentalHistory
│   ├── useDocuments.ts         ← useDocuments, useUploadDocument
│   ├── usePayments.ts          ← useCheckout, usePayment
│   └── useNotifications.ts     ← useNotifications, useMarkNotificationRead
└── types/
    ├── auth.ts
    ├── cars.ts
    ├── bookings.ts
    ├── payments.ts
    ├── customers.ts
    ├── documents.ts
    └── notifications.ts
```

---

## Pages

### `/` — Home (Car Search + Listing)

- Search bar: pick-up date, return date, transmission, fuel type, seats filter
- Search state stored in `useSearchStore` and synced to URL query params (shareable)
- Car grid: 3-column on desktop, 1-column on mobile
- Each `CarCard` shows: make/model/year, seats, transmission, fuel type, daily rate, "View Details" CTA
- Pagination: page-based (matches backend `page`/`limit` params)
- Empty state when no cars match filters

### `/cars/[id]` — Car Detail

- Car info: make, model, year, seats, transmission, fuel, status badge
- Inline `BookingForm`: date range picker, total price preview (days × dailyRate), "Book Now" button
- If unauthenticated: "Book Now" redirects to `/login?redirect=/cars/[id]`
- On submit: `createBooking` mutation → `checkout` mutation → redirect to PayMongo URL

### `/bookings` — My Bookings (auth-guarded)

- Status filter tabs: All, Pending, Confirmed, Completed, Cancelled
- `BookingCard` list: car name, dates, total price, status badge, "View" link
- Empty state per tab

### `/bookings/[id]` — Booking Detail (auth-guarded)

- Car details, date range, total, payment status
- Cancel button (opens confirmation dialog with reason textarea) — only shown when status is PENDING or CONFIRMED
- Payment status with "Pay Now" button if PENDING payment

### `/profile` — Profile Settings (auth-guarded)

- Edit: first name, last name, phone
- Read-only: email, driver license, license expiry, total rentals
- Save via `useUpdateProfile` mutation

### `/documents` — Documents (auth-guarded)

- Upload section: file input for DRIVER_LICENSE and ID_PROOF (max 5MB, matches backend)
- Document list with status badge: PENDING_REVIEW, APPROVED, REJECTED
- Re-upload allowed if REJECTED

### `/payment/success` — Payment Success

- Reads `bookingId` from query params
- Polls `useBooking(bookingId)` until status is CONFIRMED
- Shows booking summary and "View My Bookings" CTA

### `/payment/failed` — Payment Failed

- Error message + "Try Again" (back to booking) + "Contact Support" links

### Auth pages

- `/login` — email + password form, link to register, link to forgot password
- `/register` — email, password, first/last name, phone, driver license, license expiry
- `/verify-email` — reads `token` from query params, calls `verifyEmail`, shows success/error
- `/forgot-password` — email form, success message on submit
- `/reset-password` — reads `token` from query params, new password form

---

## State Management

### Zustand — `authStore`

```ts
{
  user: { id, email, firstName, lastName, role } | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  login(response: LoginResponse): void   // sets state + persists to localStorage
  logout(): void                         // clears state + localStorage
}
```

On app init, `authStore` hydrates from `localStorage` so sessions survive page reloads.

### Zustand — `searchStore`

```ts
{
  startDate: string | null
  endDate: string | null
  transmission: 'MANUAL' | 'AUTOMATIC' | null
  fuelType: 'GASOLINE' | 'DIESEL' | 'HYBRID' | 'ELECTRIC' | null
  seats: number | null
  setFilters(filters: Partial<SearchFilters>): void
  reset(): void
}
```

Search state is also synced to URL query params via `useSearchParams` so searches are bookmarkable.

---

## Auth & Token Flow

1. Login → `authStore.login()` stores tokens in memory + `localStorage`
2. Axios instance attaches `Authorization: Bearer <accessToken>` to every request via request interceptor
3. On 401 response: interceptor calls `POST /auth/refresh-token`, updates `authStore`, retries the original request once
4. On refresh failure: `authStore.logout()` + redirect to `/login`
5. `AuthGuard` component wraps protected pages: reads `isAuthenticated` from Zustand; if false, redirects to `/login?redirect=<current-path>`
6. After login, checks for `redirect` query param and navigates there

---

## Booking + Payment Flow

1. User selects dates on `/cars/[id]` → `BookingForm` computes total (days × dailyRate)
2. "Book Now" → `createBooking({ carId, startDate, endDate })` → returns `{ id: bookingId }`
3. Immediately → `checkout({ bookingId })` → returns PayMongo checkout URL
4. `router.push(checkoutUrl)` — user leaves the app to PayMongo hosted page
5. PayMongo redirects to `/payment/success?bookingId=xxx` or `/payment/failed`
6. Success page shows booking confirmation

---

## Error Handling

- Global `QueryClient` `onError` handler fires a shadcn Sonner toast for all mutation errors
- API errors from the backend (`{ error: string }`) are extracted and shown in the toast message
- Form validation errors (Zod) shown inline under each field
- Network errors show a generic "Something went wrong. Please try again." toast

---

## Out of Scope (v1)

- 2FA setup (backend supports it, can be added in v2)
- Admin panel (separate spec and implementation cycle)
- Damage reports (admin-only flow)
- SMS/email notification preferences UI

---

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```
