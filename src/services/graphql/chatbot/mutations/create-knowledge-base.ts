import { gql } from '@apollo/client';

export const CREATE_KNOWLEDGE_BASE = gql`
  mutation CreateKnowledgeBase($data: KnowledgeBaseCreateInput) {
    createKnowledgeBase(data: $data) {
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
