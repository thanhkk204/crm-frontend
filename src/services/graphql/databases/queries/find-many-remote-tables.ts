import { gql } from '@apollo/client';
import { REMOTE_TABLE_FRAGMENT } from '../fragments/remote-table-fragment';

export const GET_MANY_REMOTE_TABLES = gql`
  ${REMOTE_TABLE_FRAGMENT}
  query GetManyRemoteTables($input: FindManyRemoteTablesInput!) {
    findDistantTablesWithStatus(input: $input) {
      ...RemoteTableFields
    }
  }
`;
