import type { ObjectPermission } from '@/generated-metadata/graphql';
import type { ObjectPermissions } from '@/types/cache';
import { isDefined } from './isDefined';

export const getObjectPermissionsForObject = (
  objectPermissionsByObjectMetadataId: Record<string, ObjectPermission>,
  objectMetadataId: string,
): ObjectPermissions => {
  const objectPermissions
    = objectPermissionsByObjectMetadataId[objectMetadataId];

  if (!isDefined(objectPermissions)) {
    return {
      canReadObjectRecords: true,
      canUpdateObjectRecords: true,
      canSoftDeleteObjectRecords: true,
      canDestroyObjectRecords: true,
    };
  }

  return {
    canReadObjectRecords: objectPermissions.canReadObjectRecords ?? true,
    canUpdateObjectRecords: objectPermissions.canUpdateObjectRecords ?? true,
    canSoftDeleteObjectRecords:
      objectPermissions.canSoftDeleteObjectRecords ?? true,
    canDestroyObjectRecords: objectPermissions.canDestroyObjectRecords ?? true,
  };
};
