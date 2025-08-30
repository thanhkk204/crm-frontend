import { gql } from '@apollo/client';

export const DELETE_AGENT = gql`
  mutation DeleteAiAgent($deleteAiAgentId: UUID) {
    deleteAiAgent(id: $deleteAiAgentId) {
      name
      avatar
      backgroundColor
      description
      tags
      systemPrompt
      openingQuestions
      creativity
      openness
      expressionDivergence
      vocabularyRichness
      maxTokens
      chatWindowStyle
      conversationMode
      inputPreprocessing
      autoGenerateTitle
      messageThreshold
      historyMessageLimit
      enableHistorySummary
      isActive
      isDefault
      model
      enableRAG
      enableInternet
      enableFunctionCalling
      metadata
      position
      department
      id
      createdAt
      updatedAt
      deletedAt
      aiModelId
    }
  }
`;
