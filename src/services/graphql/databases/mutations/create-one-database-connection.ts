import { gql } from '@apollo/client';
import { DATABASE_CONNECTION_FRAGMENT } from '../fragments/database-connection-fragment';

export const CREATE_ONE_DATABASE_CONNECTION = gql`
  ${DATABASE_CONNECTION_FRAGMENT}
  mutation createServer($input: CreateRemoteServerInput!) {
    createOneRemoteServer(input: $input) {
      ...RemoteServerFields
    }
  }
`;
