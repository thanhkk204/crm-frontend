import { gql } from '@apollo/client';

export const GET_ONE_AGENT = gql`
  query GetAgent($agentId: String!) {
    getAgent(agentId: $agentId) {
      id
      name
      description
      systemPrompt
      aiModel {
        id
        name
        displayName
      }
      creativity
      maxTokens
      enableRAG
      enableInternet
      enableFunctionCalling
      metadata
      isActive
      isDefault
      createdAt
      updatedAt
    }
  }
`;
