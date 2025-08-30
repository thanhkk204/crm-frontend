import { gql } from '@apollo/client';

export const FIND_MANY_TEAM = gql`
  query FindManyTeam($filter: TeamFilterInput) {
    teams(filter: $filter) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          name
          description
          status
          region
          memberCount
          location
          id
          createdAt
          updatedAt
          deletedAt
          teamLead {
            employeeCode
            email
            phone
            firstName
            lastName
            id
          }
          department {
            id
            name
          }
        }
      }
    }
  }
`;
