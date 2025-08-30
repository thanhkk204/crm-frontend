import { gql } from '@apollo/client';

export const DELETE_AI_MODEL = gql`
  mutation DeleteAiModel($deleteAiModelId: UUID) {
    deleteAiModel(id: $deleteAiModelId) {
      name
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
