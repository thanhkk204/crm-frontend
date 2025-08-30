import { gql } from '@apollo/client';

export const CHAT_WITH_AGENT = gql`
  mutation ChatWithAgent($request: ChatRequestInput!) {
    chatWithAgent(request: $request) {
      sessionId
      messageId
      content
      role
      reasoning
      toolCalls
      metadata
      tokenCount
      processingTime
    }
  }
`;
