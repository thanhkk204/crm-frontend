'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import { routerPath } from '@/configs/router-path';
import { useGenerateApiKeyTokenMutation } from '@/generated/graphql';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useFindManyRecordsQuery } from '@/hooks/object-record/use-find-many-records-query';
import { CoreObjectNameSingular } from '@/types/graphql';
import { generateId } from '@/utils/record/generateId';
import { useMutation } from '@apollo/client';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Helper function to calculate expiration date
const calculateExpirationDate = (expiration: string): string => {
  const now = new Date();

  switch (expiration) {
    case 'never':
      // Set expiration to 100 years from now
      return new Date(
        now.getTime() + 100 * 365 * 24 * 60 * 60 * 1000,
      ).toISOString();
    case '30days':
      return new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();
    case '90days':
      return new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString();
    case '1year':
      return new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000).toISOString();
    case 'custom':
      // For custom, also set to 100 years from now (same as never)
      return new Date(
        now.getTime() + 100 * 365 * 24 * 60 * 60 * 1000,
      ).toISOString();
    default:
      // Default to 100 years from now
      return new Date(
        now.getTime() + 100 * 365 * 24 * 60 * 60 * 1000,
      ).toISOString();
  }
};

export default function CreateApiKeyPage() {
  const router = useRouter();

  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
  });

  // Get the query for refetching
  const { findManyRecordsQuery } = useFindManyRecordsQuery({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
  });
  const [generateOneApiKeyToken] = useGenerateApiKeyTokenMutation();

  const [mutateCreateRecord] = useMutation(createOneRecordMutation);

  const formik = useFormik({
    initialValues: {
      name: '',
      expiration: 'never',
    },
    validationSchema: toFormikValidationSchema(
      z.object({
        name: z
          .string()
          .min(1, 'Name is required')
          .max(255, 'Name must be less than 255 characters'),
        expiration: z.string().min(1, 'Expiration is required'),
      }),
    ),
    onSubmit: async (values) => {
      try {
        const apiKeyId = generateId();
        const expiresAt = calculateExpirationDate(values.expiration);

        await mutateCreateRecord({
          variables: {
            input: {
              id: apiKeyId,
              name: values.name,
              expiresAt,
            },
          },
          refetchQueries: [
            {
              query: findManyRecordsQuery,
              variables: {},
            },
          ],
          awaitRefetchQueries: true, // Đợi refetch hoàn thành trước khi onCompleted được gọi
          onCompleted: async () => {
            // Step 2: Generate the actual API key token
            try {
              const tokenResult = await generateOneApiKeyToken({
                variables: { apiKeyId, expiresAt },
              });

              if (tokenResult.data?.generateApiKeyToken?.token) {
                // Store token in sessionStorage for one-time display in detail page
                sessionStorage.setItem(
                  'newApiKeyToken',
                  tokenResult.data.generateApiKeyToken.token,
                );
                sessionStorage.setItem('newApiKeyId', apiKeyId);

                toast.success('API key created successfully');
                // Navigate to detail page to show the token
                router.push(
                  `${routerPath.apiKeyDetail}/${apiKeyId}?showToken=true`,
                );
              } else {
                throw new Error('No token received from server');
              }
            } catch (tokenError) {
              console.error('Token generation error:', tokenError);
              toast.error(
                'API key created but token generation failed. Please check the API key in the list.',
              );
              router.push(routerPath.settingsAPIs);
            }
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
    router.push(routerPath.settingsAPIs);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">New key</h1>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        {/* Name Input */}
        <div className="space-y-2">
          <Label htmlFor="name" className="text-base font-medium text-gray-900">
            Name
          </Label>
          <p className="text-sm text-gray-500">Name of your API key</p>
          <Input
            id="name"
            name="name"
            placeholder="E.g. backend integration"
            className={`mt-1 ${
              formik.touched.name && formik.errors.name
                ? 'border-red-500 focus-visible:ring-red-500'
                : ''
            }`}
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.name && formik.errors.name && (
            <p className="text-sm text-red-500 mt-1">{formik.errors.name}</p>
          )}
        </div>

        {/* Expiration Date */}
        <div className="space-y-2">
          <Label
            htmlFor="expiration"
            className="text-base font-medium text-gray-900"
          >
            Expiration Date
          </Label>
          <p className="text-sm text-gray-500">When the API key will expire.</p>
          <Select
            value={formik.values.expiration}
            onValueChange={value => formik.setFieldValue('expiration', value)}
          >
            <SelectTrigger className="mt-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="never">Never</SelectItem>
              <SelectItem value="30days">30 days</SelectItem>
              <SelectItem value="90days">90 days</SelectItem>
              <SelectItem value="1year">1 year</SelectItem>
              <SelectItem value="custom">Custom date</SelectItem>
            </SelectContent>
          </Select>
          {formik.touched.expiration && formik.errors.expiration && (
            <p className="text-sm text-red-500 mt-1">
              {formik.errors.expiration}
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={formik.isSubmitting}>
            {formik.isSubmitting ? 'Creating...' : 'Save'}
          </Button>
        </div>
      </form>
    </div>
  );
}
