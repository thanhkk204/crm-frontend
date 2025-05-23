import { gql } from '@apollo/client';
import { ROLE_FRAGMENT } from '../fragments/role-fragment';

export const CREATE_ROLE = gql`
  ${ROLE_FRAGMENT}
  mutation CreateOneRole($createRoleInput: CreateRoleInput!) {
    createOneRole(createRoleInput: $createRoleInput) {
      ...RoleFragment
    }
  }
`;
