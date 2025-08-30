import { gql } from '@apollo/client';

export const FIND_MANY_AGENT = gql`
  query ListAllAiAgents {
    aiAgents {
      edges {
        node {
          id
          name
          description
          systemPrompt
          aiModel {
            id
            name
          }
          creativity
          maxTokens
          enableRAG
          enableInternet
          enableFunctionCalling
          isActive
          isDefault
          metadata
          createdAt
          updatedAt
        }
      }
      totalCount
    }
  }
`;
