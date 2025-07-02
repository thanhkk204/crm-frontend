import type { ObjectPermission } from '@/generated/graphql';
import { useAuth } from '@/contexts/auth-provider';
import { isDefined } from '@/utils/isDefined';

type useObjectPermissionsReturnType = {
  objectPermissionsByObjectMetadataId: Record<string, ObjectPermission>;
};

export const useObjectPermissions = (): useObjectPermissionsReturnType => {
  const { currentUserWorkspace } = useAuth();
  const objectPermissions = currentUserWorkspace?.objectPermissions;

  if (!isDefined(objectPermissions)) {
    return {
      objectPermissionsByObjectMetadataId: {},
    };
  }

  const objectPermissionsByObjectMetadataId = objectPermissions?.reduce(
    (acc: Record<string, ObjectPermission>, objectPermission) => {
      acc[objectPermission.objectMetadataId] = objectPermission;
      return acc;
    },
    {},
  );

  return {
    objectPermissionsByObjectMetadataId,
  };
};
