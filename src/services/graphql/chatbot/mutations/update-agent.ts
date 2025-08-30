import { gql } from '@apollo/client';

export const UPDATE_AGENT = gql`
  mutation UpdateAgent($agentId: String!, $updates: UpdateRagAgentInput!) {
    updateAgent(agentId: $agentId, updates: $updates) {
      id
    }
  }
`;
