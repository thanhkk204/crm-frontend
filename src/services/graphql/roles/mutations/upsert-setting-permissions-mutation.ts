import { gql } from '@apollo/client';
import { SETTING_PERMISSION_FRAGMENT } from '../fragments/setting-permission-fragment';

export const UPSERT_SETTING_PERMISSIONS = gql`
  ${SETTING_PERMISSION_FRAGMENT}
  mutation UpsertSettingPermissions(
    $upsertSettingPermissionsInput: UpsertSettingPermissionsInput!
  ) {
    upsertSettingPermissions(
      upsertSettingPermissionsInput: $upsertSettingPermissionsInput
    ) {
      ...SettingPermissionFragment
    }
  }
`;
