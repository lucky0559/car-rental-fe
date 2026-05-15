'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight } from '@phosphor-icons/react';
import { toast } from 'sonner';
import { forgotPassword } from '@/lib/api/auth';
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
    try {
      await forgotPassword(values);
      setSent(true);
    } catch {
      toast.error('Failed to send reset email. Please try again.');
    }
  }

  return (
    <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
      <div className="rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] p-8">
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-orange-600 mb-2">Account recovery</p>
          <h1 className="text-2xl font-semibold tracking-tight text-orange-950">Reset your password</h1>
        </div>
        {sent ? (
          <div className="text-center space-y-3">
            <p className="text-orange-950 font-medium">Check your email for a reset link.</p>
            <Link href="/login" className="text-sm text-orange-600 hover:text-orange-700 transition-colors">
              Back to sign in
            </Link>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-orange-950">Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="you@example.com" className="border-orange-200 focus-visible:ring-orange-500 rounded-xl" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button
                type="submit"
                className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2"
                disabled={form.formState.isSubmitting}
              >
                Send Reset Link
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowRight className="h-3.5 w-3.5" weight="light" />
                </span>
              </Button>
              <p className="text-center text-sm">
                <Link href="/login" className="text-orange-600 hover:text-orange-700 transition-colors">Back to sign in</Link>
              </p>
            </form>
          </Form>
        )}
      </div>
    </div>
  );
}
