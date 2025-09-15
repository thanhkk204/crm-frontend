'use client';
import type { FeatureFlagKey } from '@/generated/graphql';
import { useAuth } from '@/contexts/auth-provider';
import { useUpdateLabPublicFeatureFlagMutation } from '@/generated/graphql';
import { useGetClientConfigQuery } from '@/hooks/client/use-get-client-config-query';
import { isDefined } from '@/utils/isDefined';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export const useLabPublicFeatureFlags = () => {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const { currentWorkspace } = useAuth();
  const clientConfig = useGetClientConfigQuery();
  const labPublicFeatureFlags = (clientConfig as any)?.publicFeatureFlags ?? [];

  const [updateLabPublicFeatureFlag] = useUpdateLabPublicFeatureFlagMutation({
    onError: (error) => {
      setError(error.message);
    },
  });

  const handleLabPublicFeatureFlagUpdate = async (
    publicFeatureFlag: FeatureFlagKey,
    value: boolean,
  ) => {
    if (!isDefined(currentWorkspace)) {
      setError('No workspace selected');
      return false;
    }

    setError(null);

    const response = await updateLabPublicFeatureFlag({
      variables: {
        input: {
          publicFeatureFlag,
          value,
        },
      },
      onCompleted: () => {
        router.refresh();
      },
    });

    return !!response.data;
  };

  return {
    labPublicFeatureFlags: labPublicFeatureFlags.map(
      (flag: { key: string; value: boolean }) => ({
        ...flag,
        value:
          currentWorkspace?.featureFlags?.find(
            workspaceFlag => workspaceFlag.key === String(flag.key),
          )?.value ?? false,
      }),
    ),
    handleLabPublicFeatureFlagUpdate,
    error,
  };
};
