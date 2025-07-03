import type { FeatureFlagKey } from '@/generated/graphql';
import type { CurrentWorkspace } from '@/types/graphql';
import { isDefined } from '../isDefined';

export const checkIfFeatureFlagIsEnabledOnWorkspace = (
  featureKey?: FeatureFlagKey | null,
  workspace?: CurrentWorkspace | null,
) => {
  if (
    !isDefined(featureKey)
    || !isDefined(workspace)
    || !isDefined(workspace.featureFlags)
  ) {
    return false;
  }

  const featureFlag = workspace.featureFlags.find(
    flag => flag.key === featureKey,
  );

  return featureFlag?.value === true;
};
