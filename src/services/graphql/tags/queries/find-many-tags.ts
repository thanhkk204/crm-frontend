import { gql } from '@apollo/client';

export const GET_TAGS = gql`
  query FindManyTags($filter: TagFilterInput) {
    tags(filter: $filter) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          name
          color
          isDefault
          autoAssign
          id
          createdAt
          updatedAt
          deletedAt
          type
          scope
        }
      }
    }
  }
`;
