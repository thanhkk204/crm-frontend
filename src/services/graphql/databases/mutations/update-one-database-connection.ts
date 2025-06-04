import { gql } from '@apollo/client';
import { DATABASE_CONNECTION_FRAGMENT } from '../fragments/database-connection-fragment';

export const UPDATE_ONE_DATABASE_CONNECTION = gql`
  ${DATABASE_CONNECTION_FRAGMENT}
  mutation updateServer($input: UpdateRemoteServerInput!) {
    updateOneRemoteServer(input: $input) {
      ...RemoteServerFields
    }
  }
`;
