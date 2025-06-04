import { gql } from '@apollo/client';
import { REMOTE_TABLE_FRAGMENT } from '../fragments/remote-table-fragment';

export const SYNC_REMOTE_TABLE_SCHEMA_CHANGES = gql`
  ${REMOTE_TABLE_FRAGMENT}
  mutation syncRemoteTableSchemaChanges($input: RemoteTableInput!) {
    syncRemoteTableSchemaChanges(input: $input) {
      ...RemoteTableFields
    }
  }
`;
