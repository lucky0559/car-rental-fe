'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { ArrowRight } from '@phosphor-icons/react';
import { resetPassword } from '@/lib/api/auth';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const schema = z.object({
  newPassword: z.string().min(8, 'Password must be at least 8 characters'),
  confirm: z.string(),
}).refine((d) => d.newPassword === d.confirm, { message: 'Passwords do not match', path: ['confirm'] });

type FormValues = z.infer<typeof schema>;

const inputClass = 'border-orange-200 focus-visible:ring-orange-500 rounded-xl';

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { newPassword: '', confirm: '' },
  });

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
    <div className="p-1.5 rounded-[1.5rem] bg-orange-50/60 ring-1 ring-orange-100">
      <div className="rounded-[calc(1.5rem-0.375rem)] bg-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.8)] p-8">
        <div className="mb-6">
          <p className="text-[10px] uppercase tracking-[0.2em] font-medium text-orange-600 mb-2">Security</p>
          <h1 className="text-2xl font-semibold tracking-tight text-orange-950">Set new password</h1>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="newPassword" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">New password</FormLabel>
                <FormControl><Input type="password" placeholder="Min. 8 characters" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="confirm" render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">Confirm password</FormLabel>
                <FormControl><Input type="password" className={inputClass} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button
              type="submit"
              className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2"
              disabled={form.formState.isSubmitting}
            >
              Reset Password
              <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <ArrowRight className="h-3.5 w-3.5" weight="light" />
              </span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return <Suspense><ResetPasswordContent /></Suspense>;
}
