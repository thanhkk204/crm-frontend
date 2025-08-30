import { gql } from '@apollo/client';

export const FIND_ONE_KNOWLEDGE = gql`
  query GetKnowledgeBaseByIdDetailed($id: UUID!) {
    knowledgeBase(filter: { id: { eq: $id } }) {
      id
      name
      description
      type
      configuration
      isPublic
      tags
      lastTrainedAt
      position
      createdBy {
        name
      }
      department
      accessLevel
      allowedUserIds
      createdAt
      updatedAt
    }
  }
`;
