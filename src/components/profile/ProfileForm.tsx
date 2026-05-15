'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';
import { ArrowRight } from '@phosphor-icons/react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useUpdateProfile } from '@/hooks/useCustomer';
import { CustomerProfile } from '@/types/customers';

const schema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface ProfileFormProps {
  profile: CustomerProfile;
}

export function ProfileForm({ profile }: ProfileFormProps) {
  const updateProfile = useUpdateProfile();

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: profile.user.firstName ?? '',
      lastName: profile.user.lastName ?? '',
      phone: profile.user.phone ?? '',
    },
  });

  async function onSubmit(values: FormValues) {
    try {
      await updateProfile.mutateAsync(values);
      toast.success('Profile updated.');
    } catch {
      toast.error('Failed to update profile. Please try again.');
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">First Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="First name"
                    className="border-orange-200 focus-visible:ring-orange-500 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="lastName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-orange-950">Last Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Last name"
                    className="border-orange-200 focus-visible:ring-orange-500 rounded-xl"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-orange-950">Phone Number</FormLabel>
              <FormControl>
                <Input
                  placeholder="+63 9XX XXX XXXX"
                  className="border-orange-200 focus-visible:ring-orange-500 rounded-xl"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={form.formState.isSubmitting || updateProfile.isPending}
          className="w-full rounded-full bg-orange-600 hover:bg-orange-700 text-white active:scale-[0.98] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] flex items-center justify-center gap-2"
        >
          {form.formState.isSubmitting || updateProfile.isPending ? 'Saving...' : 'Save Changes'}
          {!form.formState.isSubmitting && !updateProfile.isPending && (
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowRight className="h-3.5 w-3.5" weight="light" />
            </span>
          )}
        </Button>
      </form>
    </Form>
  );
}
