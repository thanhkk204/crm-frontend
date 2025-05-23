import { gql } from '@apollo/client';
import { ROLE_FRAGMENT } from '../fragments/role-fragment';

export const UPDATE_ROLE = gql`
  ${ROLE_FRAGMENT}
  mutation UpdateOneRole($updateRoleInput: UpdateRoleInput!) {
    updateOneRole(updateRoleInput: $updateRoleInput) {
      ...RoleFragment
    }
  }
`;
