import { gql } from '@apollo/client';

export const CREATE_AGENT = gql`
  mutation CreateAgent($config: AgentConfigInput!) {
    createAgent(config: $config) {
      id
      name
      description
      systemPrompt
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
