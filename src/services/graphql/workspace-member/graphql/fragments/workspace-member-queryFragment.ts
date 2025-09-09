import { gql } from '@apollo/client';

export const WORKSPACE_MEMBER_QUERY_FRAGMENT = gql`
  fragment WorkspaceMemberQueryFragment on WorkspaceMember {
    id
    name {
      firstName
      lastName
    }
    colorScheme
    avatarUrl
    locale
    userEmail
    timeZone
    dateFormat
    timeFormat
    avatarUrl
  }
`;

export const WORKSPACE_MEMBER_ROLE_QUERY_FRAGMENT = gql`
  fragment WorkspaceMemberRoleQueryFragment on WorkspaceMember {
    id
    team {
      id
      name
      department {
        name
        id
      }
    }
    name {
      firstName
      lastName
    }
  }
`;
