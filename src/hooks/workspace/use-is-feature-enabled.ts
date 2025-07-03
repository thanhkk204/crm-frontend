import type { FeatureFlagKey } from '@/generated/graphql';
import { useAuth } from '@/contexts/auth-provider';

export const useIsFeatureEnabled = (featureKey: FeatureFlagKey | null) => {
  const { currentWorkspace } = useAuth();

  if (!featureKey) {
    return false;
  }

  const featureFlag = currentWorkspace?.featureFlags?.find(
    flag => flag.key === featureKey,
  );

  return !!featureFlag?.value;
};
