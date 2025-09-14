'use client';

import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { routerPath } from '@/configs/router-path';
import { useCreateApprovedAccessDomainMutation } from '@/generated/graphql';

export default function AddDomainPage() {
  const router = useRouter();
  const [emailFocused, setEmailFocused] = useState(false);
  const [domainValid, setDomainValid] = useState<boolean | null>(null);
  const [createApprovedAccessDomain] = useCreateApprovedAccessDomainMutation();
  // Function to validate domain format
  const validateDomain = (domain: string): boolean => {
    const domainRegex
      = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;
    return domainRegex.test(domain);
  };
  const formik = useFormik({
    initialValues: {
      domain: '',
      email: '',
    },
    validationSchema: toFormikValidationSchema(
      z.object({
        domain: z
          .string()
          .min(1, 'Domain is required')
          .max(255, 'Domain must be less than 255 characters')
          .refine(val => validateDomain(val), {
            message: 'Please enter a valid domain (e.g., example.com)',
          }),
        email: z
          .string()
          .min(1, 'Email is required')
          .max(255, 'Email must be less than 255 characters'),
      }),
    ),
    onSubmit: async (values) => {
      try {
        await createApprovedAccessDomain({
          variables: {
            input: {
              domain: values.domain,
              email: `${values.email}@${values.domain}`,
            },
          },
          onCompleted: () => {
            router.push(routerPath.settingsSecurity);
          },
          onError: (error) => {
            toast.error((error as Error).message);
          },
        });
      } catch (error) {
        toast.error((error as Error).message);
      }
    },
  });

  const handleCancel = () => {
    // Navigate back to the security settings page
    router.push(routerPath.settingsSecurity);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">
        New Approved Access Domain
      </h1>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        {/* Domain Input */}
        <div className="space-y-2">
          <Label
            htmlFor="domain"
            className="text-base font-medium text-gray-900"
          >
            Domain
          </Label>
          <p className="text-sm text-gray-500">The name of your Domain</p>
          {' '}
          <Input
            id="domain"
            name="domain"
            placeholder="yourdomain.com"
            className={`mt-1 ${
              formik.touched.domain
              && !validateDomain(formik.values.domain)
              && formik.values.domain
                ? 'border-red-500 focus-visible:ring-red-500'
                : ''
            }`}
            value={formik.values.domain}
            onChange={(e) => {
              formik.handleChange(e);
              if (e.target.value) {
                setDomainValid(validateDomain(e.target.value));
              } else {
                setDomainValid(null);
              }
            }}
            onBlur={formik.handleBlur}
          />
          {formik.touched.domain && formik.errors.domain && (
            <p className="text-sm text-red-500 mt-1">{formik.errors.domain}</p>
          )}
          {domainValid === true && formik.values.domain && (
            <p className="text-sm text-green-500 mt-1">Valid domain format ✓</p>
          )}
        </div>

        {/* Email Verification */}
        <div className="space-y-2">
          <Label
            htmlFor="email"
            className="text-base font-medium text-gray-900"
          >
            Email verification
          </Label>
          <p className="text-sm text-gray-500">
            We will send you a link to verify domain ownership
          </p>
          <div
            className={`flex items-stretch mt-1 rounded-md border transition-colors ${
              emailFocused
                ? 'border-ring ring-2 ring-ring ring-offset-2'
                : 'border-input hover:border-gray-400'
            }`}
          >
            <Input
              id="email"
              name="email"
              className="rounded-r-none border-0 flex-1 focus-visible:ring-0 focus-visible:ring-offset-0"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={(e) => {
                formik.handleBlur(e);
                setEmailFocused(false);
              }}
              onFocus={() => setEmailFocused(true)}
            />
            <div className="bg-gray-50 border-l border-gray-200 rounded-r-md px-3 text-sm text-gray-500 flex items-center min-w-0">
              @
              {formik.values.domain || 'your-domain.com'}
            </div>
          </div>
          {formik.touched.email && formik.errors.email && (
            <p className="text-sm text-red-500 mt-1">{formik.errors.email}</p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </div>
  );
}
