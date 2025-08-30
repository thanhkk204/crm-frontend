import { gql } from '@apollo/client';

export const FindHistory = gql`
  query FindHistory {
    orderHistories {
      edges {
        node {
          order {
            orderNumber
          }
          note
          id
          type
          createdAt
        }
      }
    }
  }
`;
