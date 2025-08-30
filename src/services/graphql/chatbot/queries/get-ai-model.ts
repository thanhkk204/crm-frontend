import { gql } from '@apollo/client';

export const GET_AI_MODEL = gql`
  query getAiModels($first: Int, $after: String) {
    aiModels(first: $first, after: $after) {
      edges {
        node {
          id
          name
          createdAt
          provider {
            id
            name
            isEnabled
          }
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
    }
  }
`;
