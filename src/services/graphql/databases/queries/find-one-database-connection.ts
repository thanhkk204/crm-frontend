import { gql } from '@apollo/client';
import { DATABASE_CONNECTION_FRAGMENT } from '../fragments/database-connection-fragment';

export const GET_ONE_DATABASE_CONNECTION = gql`
  ${DATABASE_CONNECTION_FRAGMENT}
  query GetOneDatabaseConnection($input: RemoteServerIdInput!) {
    findOneRemoteServerById(input: $input) {
      ...RemoteServerFields
    }
  }
`;
