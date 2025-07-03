import { gql } from '@apollo/client';
import { WORKSPACE_MEMBER_QUERY_FRAGMENT } from '../../workspace-member/graphql/fragments/workspace-member-queryFragment';
import { ROLE_FRAGMENT } from '../fragments/role-fragment';

export const UPDATE_WORKSPACE_MEMBER_ROLE = gql`
  ${WORKSPACE_MEMBER_QUERY_FRAGMENT}
  ${ROLE_FRAGMENT}
  mutation UpdateWorkspaceMemberRole(
    $workspaceMemberId: String!
    $roleId: String!
  ) {
    updateWorkspaceMemberRole(
      workspaceMemberId: $workspaceMemberId
      roleId: $roleId
    ) {
      ...WorkspaceMemberQueryFragment
      roles {
        ...RoleFragment
      }
    }
  }
`;
