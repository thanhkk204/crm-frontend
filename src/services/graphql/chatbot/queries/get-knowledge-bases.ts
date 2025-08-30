import { gql } from '@apollo/client';

export const GET_KNOWLEDGE_BASES = gql`
  query GetKnowledgeBases {
    knowledgeBases {
      edges {
        node {
          id
          name
          description
          createdAt
          updatedAt
        }
      }
    }
  }
`;
