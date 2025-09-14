'use client';

import { useMutation } from '@apollo/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import WebhookForm from '@/components/settings/webhooks/webhook-form';
import { routerPath } from '@/configs/router-path';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useFindManyRecordsQuery } from '@/hooks/object-record/use-find-many-records-query';
import { CoreObjectNameSingular } from '@/types/graphql';
import { generateId } from '@/utils/record/generateId';

export default function CreateWebhookPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Webhook,
  });

  // Get the query for refetching
  const { findManyRecordsQuery } = useFindManyRecordsQuery({
    objectNameSingular: CoreObjectNameSingular.Webhook,
  });

  const [mutateCreateRecord] = useMutation(createOneRecordMutation);

  const handleSubmit = async (data: {
    targetUrl: string;
    description: string;
    secret: string;
    operations: string[];
  }) => {
    setIsSubmitting(true);

    try {
      const webhookId = generateId();

      await mutateCreateRecord({
        variables: {
          input: {
            id: webhookId,
            targetUrl: data.targetUrl,
            description: data.description || '',
            secret: data.secret || '',
            operations: data.operations,
          },
        },
        refetchQueries: [
          {
            query: findManyRecordsQuery,
            variables: {},
          },
        ],
        awaitRefetchQueries: true,
        onCompleted: () => {
          toast.success('Webhook created successfully');
          router.push(routerPath.settingWebhooks);
        },
        onError: (error) => {
          toast.error((error as Error).message);
        },
      });
    } catch (error) {
      toast.error((error as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push(routerPath.settingWebhooks);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">New Webhook</h1>

      <WebhookForm
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
