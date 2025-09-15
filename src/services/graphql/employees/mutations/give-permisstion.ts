import { gql } from '@apollo/client';

export const GIVE_PERMISSION = gql`
  mutation GrantEmployeeAccess($input: GrantAccessToEmployeeInput!) {
  grantEmployeeAccess(input: $input) {
    hasAccess
    loginToken
  }
}
`;
