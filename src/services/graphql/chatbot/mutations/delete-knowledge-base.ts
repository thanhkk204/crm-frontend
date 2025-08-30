import { gql } from '@apollo/client';

export const DELETE_KNOWLEDGE_BASE = gql`
  mutation DeleteKnowledgeBase($deleteKnowledgeBaseId: UUID) {
    deleteKnowledgeBase(id: $deleteKnowledgeBaseId) {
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
