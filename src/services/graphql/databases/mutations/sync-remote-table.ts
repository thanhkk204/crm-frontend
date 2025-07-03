import { gql } from '@apollo/client';
import { REMOTE_TABLE_FRAGMENT } from '../fragments/remote-table-fragment';

export const SYNC_REMOTE_TABLE = gql`
  ${REMOTE_TABLE_FRAGMENT}
  mutation syncRemoteTable($input: RemoteTableInput!) {
    syncRemoteTable(input: $input) {
      ...RemoteTableFields
    }
  }
`;
