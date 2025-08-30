import { gql } from '@apollo/client';

export const UPDATE_KNOWLEDGE_BASE = gql`
  mutation UpdateKnowledgeBase(
    $updateKnowledgeBaseId: UUID
    $data: KnowledgeBaseUpdateInput
  ) {
    updateKnowledgeBase(id: $updateKnowledgeBaseId, data: $data) {
      name
      description
      type
      configuration
      isPublic
      tags
      lastTrainedAt
      position
      department
      accessLevel
      allowedUserIds
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
