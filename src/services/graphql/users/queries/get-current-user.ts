import { gql } from '@apollo/client';
import { USER_QUERY_FRAGMENT } from '../fragments/user-query-fragment';

export const GET_CURRENT_USER = gql`
  query GetCurrentUser {
    currentUser {
      ...UserQueryFragment
    }
  }
  ${USER_QUERY_FRAGMENT}
`;
