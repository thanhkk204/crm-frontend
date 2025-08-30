import { gql } from '@apollo/client';

export const GET_AI_PROVIDERS = gql`
  query GetAIProviders {
    aiProviders {
      edges {
        node {
          id
          name
          isEnabled
          createdAt
          credentials
          providerType
        }
      }
    }
  }
`;
