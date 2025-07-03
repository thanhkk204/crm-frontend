import { gql } from '@apollo/client';
import { ROLE_FRAGMENT } from '../../roles/fragments/role-fragment';

export const UPDATE_WORKSPACE = gql`
  ${ROLE_FRAGMENT}
  mutation UpdateWorkspace($input: UpdateWorkspaceInput!) {
    updateWorkspace(data: $input) {
      id
      customDomain
      subdomain
      displayName
      logo
      allowImpersonation
      isPublicInviteLinkEnabled
      isGoogleAuthEnabled
      isMicrosoftAuthEnabled
      isPasswordAuthEnabled
      defaultRole {
        ...RoleFragment
      }
    }
  }
`;
