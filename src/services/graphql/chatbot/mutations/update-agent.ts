import { gql } from '@apollo/client';

export const UPDATE_AGENT = gql`
mutation UpdateAgent($agentId: String!, $updates: AgentConfigInput!) {
  updateAgent(agentId: $agentId, updates: $updates) {
    id
    name
    description
    systemPrompt
    aiModel {
      id
      name
      displayName
      provider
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
}`;
