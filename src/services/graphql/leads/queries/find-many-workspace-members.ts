import { gql } from '@apollo/client';

export const GET_WORKSPACE_MEMBERS = gql`
  query FindManyWorkspaceMembers($filter: WorkspaceMemberFilterInput) {
    workspaceMembers(filter: $filter) {
      edges {
        node {
          id
          name {
            firstName
            lastName
          }
        }
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;
