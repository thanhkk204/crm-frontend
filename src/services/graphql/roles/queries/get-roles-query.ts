import { gql } from '@apollo/client';
import { WORKSPACE_MEMBER_ROLE_QUERY_FRAGMENT } from '../../workspace-member/graphql/fragments/workspace-member-queryFragment';
import { OBJECT_PERMISSION_FRAGMENT } from '../fragments/object-permission-fragment';
import { ROLE_FRAGMENT } from '../fragments/role-fragment';
import { SETTING_PERMISSION_FRAGMENT } from '../fragments/setting-permission-fragment';

export const GET_ROLES = gql`
  ${WORKSPACE_MEMBER_ROLE_QUERY_FRAGMENT}
  ${ROLE_FRAGMENT}
  ${SETTING_PERMISSION_FRAGMENT}
  ${OBJECT_PERMISSION_FRAGMENT}
  query GetRoles {
    getRoles {
      ...RoleFragment
      workspaceMembers {
        ...WorkspaceMemberRoleQueryFragment
      }
      settingPermissions {
        ...SettingPermissionFragment
      }
      objectPermissions {
        ...ObjectPermissionFragment
      }
    }
  }
`;
