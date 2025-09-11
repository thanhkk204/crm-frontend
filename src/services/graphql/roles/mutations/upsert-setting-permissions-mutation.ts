import { gql } from '@apollo/client';

export const UPSERT_SETTING_PERMISSIONS = gql`
mutation UpsertObjectPermissions($upsertObjectPermissionsInput: UpsertObjectPermissionsInput!) {
  upsertObjectPermissions(upsertObjectPermissionsInput: $upsertObjectPermissionsInput) {
    objectMetadataId
  }
}
`;
