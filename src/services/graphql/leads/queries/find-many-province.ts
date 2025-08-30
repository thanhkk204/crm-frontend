import { gql } from '@apollo/client';

export const FIND_MANY_PROVINCE = gql`
  query FindManyProvinces($filter: ProvinceFilterInput) {
    provinces(filter: $filter) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          name
          code
          id
          createdAt
          updatedAt
          deletedAt
        }
      }
    }
  }
`;
