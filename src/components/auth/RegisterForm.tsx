'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'sonner';
import { ArrowRight } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';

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

const inputClass = 'border-orange-200 focus-visible:ring-orange-500 rounded-xl';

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
      const msg =
        (err as { response?: { data?: { error?: { message?: string } } } })?.response?.data?.error
          ?.message ?? 'Registration failed';
      toast.error(msg);
    }
  }

  return (
    <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
      <div className="rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] p-8">
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-orange-600 mb-2">Get started</p>
          <h1 className="text-2xl font-semibold tracking-tight text-orange-950">Create your account</h1>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <FormField control={form.control} name="firstName" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-950">First name</FormLabel>
                  <FormControl><Input placeholder="Juan" className={inputClass} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <FormField control={form.control} name="lastName" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-950">Last name</FormLabel>
                  <FormControl><Input placeholder="Dela Cruz" className={inputClass} {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            </div>
            <FormField control={form.control} name="email" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">Email</FormLabel>
                <FormControl><Input type="email" placeholder="you@example.com" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="phone" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">Phone</FormLabel>
                <FormControl><Input type="tel" placeholder="+63 912 345 6789" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="password" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">Password</FormLabel>
                <FormControl><Input type="password" placeholder="Min. 8 characters" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="driverLicense" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">Driver license number</FormLabel>
                <FormControl><Input placeholder="N01-23-456789" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="licenseExpiry" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">License expiry date</FormLabel>
                <FormControl><Input type="date" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button
              type="submit"
              className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2"
              disabled={form.formState.isSubmitting}
            >
              {form.formState.isSubmitting ? 'Creating account…' : 'Create Account'}
              {!form.formState.isSubmitting && (
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="h-3.5 w-3.5" weight="light" />
                </span>
              )}
            </Button>
          </form>
        </Form>

        <p className="mt-5 text-center text-sm text-orange-800">
          Already have an account?{' '}
          <Link href="/login" className="text-orange-600 hover:text-orange-700 font-medium transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
