import { gql } from '@apollo/client';

export const GET_CHAT_SESSION = gql`
  query GetChatSession($sessionId: String!, $includeMessages: Boolean) {
    getChatSession(sessionId: $sessionId, includeMessages: $includeMessages) {
      id
      title
      status
      messageCount
      lastMessageAt
      createdAt
      messages {
        id
        role
        content
        createdAt
      }
    }
  }
`;
