import { gql } from '@apollo/client';
import {
  AVAILABLE_WORKSPACE_FOR_AUTH_FRAGMENT,
  AVAILABLE_WORKSPACES_FOR_AUTH_FRAGMENT,
} from '../../auth/fragments/auth-fragments';
import { OBJECT_PERMISSION_FRAGMENT } from '../../roles/fragments/object-permission-fragment';
import { ROLE_FRAGMENT } from '../../roles/fragments/role-fragment';
import { DELETED_WORKSPACE_MEMBER_QUERY_FRAGMENT } from '../../workspace-member/graphql/fragments/deleted-workspace-member-query-fragment';
import { WORKSPACE_MEMBER_QUERY_FRAGMENT } from '../../workspace-member/graphql/fragments/workspace-member-queryFragment';
import { WORKSPACE_URLS_FRAGMENT } from './workspace-urls-fragment';

export const USER_QUERY_FRAGMENT = gql`
  ${ROLE_FRAGMENT}
  ${OBJECT_PERMISSION_FRAGMENT}
  ${WORKSPACE_URLS_FRAGMENT}
  ${AVAILABLE_WORKSPACES_FOR_AUTH_FRAGMENT}
  ${AVAILABLE_WORKSPACE_FOR_AUTH_FRAGMENT}
  fragment UserQueryFragment on User {
    id
    firstName
    lastName
    email
    canAccessFullAdminPanel
    canImpersonate
    supportUserHash
    onboardingStatus
    workspaceMember {
      ...WorkspaceMemberQueryFragment
    }
    workspaceMembers {
      ...WorkspaceMemberQueryFragment
    }
    deletedWorkspaceMembers {
      ...DeletedWorkspaceMemberQueryFragment
    }
    currentUserWorkspace {
      settingsPermissions
      objectRecordsPermissions
      objectPermissions {
        ...ObjectPermissionFragment
      }
    }
    currentWorkspace {
      id
      displayName
      logo
      inviteHash
      allowImpersonation
      activationStatus
      isPublicInviteLinkEnabled
      isGoogleAuthEnabled
      isMicrosoftAuthEnabled
      isPasswordAuthEnabled
      subdomain
      hasValidEnterpriseKey
      customDomain
      isCustomDomainEnabled
      workspaceUrls {
        ...WorkspaceUrlsFragment
      }
      featureFlags {
        key
        value
      }
      metadataVersion
      currentBillingSubscription {
        id
        status
        interval
        metadata
        billingSubscriptionItems {
          id
          hasReachedCurrentPeriodCap
          quantity
          billingProduct {
            name
            description
            metadata {
              planKey
              priceUsageBased
              productKey
            }
          }
        }
      }
      billingSubscriptions {
        id
        status
        metadata
      }
      workspaceMembersCount
      defaultRole {
        ...RoleFragment
      }
    }
    availableWorkspaces {
      ...AvailableWorkspacesFragment
    }
    userVars
  }

  ${WORKSPACE_MEMBER_QUERY_FRAGMENT}
  ${DELETED_WORKSPACE_MEMBER_QUERY_FRAGMENT}
`;
