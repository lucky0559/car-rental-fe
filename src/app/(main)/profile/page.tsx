'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ProfileForm } from '@/components/profile/ProfileForm';
import { useProfile } from '@/hooks/useCustomer';
import { useAuthStore } from '@/stores/authStore';

export default function ProfilePage() {
  const { data: profile, isLoading, isError } = useProfile();
  const { user } = useAuthStore();

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <p className="text-xs font-semibold tracking-widest text-orange-500 uppercase mb-1">
          Account
        </p>
        <h1 className="text-2xl font-bold tracking-tight text-orange-950">My Profile</h1>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100"
            >
              <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-4">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-9 w-full rounded-xl" />
                <Skeleton className="h-9 w-full rounded-xl" />
                <Skeleton className="h-9 w-full rounded-xl" />
                <Skeleton className="h-9 w-full rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : isError ? (
        <div className="p-1.5 rounded-[1.5rem] bg-red-50/60 ring-1 ring-red-100">
          <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5">
            <p className="text-sm text-red-700">
              Failed to load profile. Please refresh the page.
            </p>
          </div>
        </div>
      ) : profile ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Edit form */}
          <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5">
              <h2 className="text-sm font-semibold text-orange-950 mb-4">Edit Profile</h2>
              <ProfileForm profile={profile} />
            </div>
          </div>

          {/* Right: Account info */}
          <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
            <div className="rounded-[calc(1.5rem-0.375rem)] bg-white p-5 space-y-5">
              <h2 className="text-sm font-semibold text-orange-950">Account Info</h2>

              {/* Email */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-orange-500 uppercase tracking-wider">
                  Email
                </p>
                <p className="text-sm text-orange-950">
                  {user?.email ?? profile.user.email}
                </p>
              </div>

              {/* Document verification */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-orange-500 uppercase tracking-wider">
                  Verification Status
                </p>
                {profile.documentVerified ? (
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                    Pending Verification
                  </span>
                )}
              </div>

              {/* Total rentals */}
              <div className="space-y-1">
                <p className="text-xs font-medium text-orange-500 uppercase tracking-wider">
                  Total Rentals
                </p>
                <p className="text-sm text-orange-950">{profile.totalRentals}</p>
              </div>

              {/* Manage documents link */}
              <Button
                render={<Link href="/documents" />}
                variant="outline"
                className="rounded-full border-orange-200 text-orange-700 hover:bg-orange-50 w-full active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                Manage Documents
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
