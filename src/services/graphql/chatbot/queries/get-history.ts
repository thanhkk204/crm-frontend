import { gql } from '@apollo/client';

export const GET_CHAT_HISTORY_LIST = gql`
  query GetAgentChatHistory($agentId: String!, $limit: Float, $offset: Float) {
    getAgentChatHistory(agentId: $agentId, limit: $limit, offset: $offset) {
      agentId
      agentName
      sessions {
        id
        title
        status
        summary
        metadata
        messageCount
        lastMessageAt
        createdAt
        updatedAt
        messages {
          messageId: id
          sessionId
          role
          content
          metadata
          createdAt
          updatedAt
        }
      }
      totalSessions
      totalMessages
    }
  }
`;
