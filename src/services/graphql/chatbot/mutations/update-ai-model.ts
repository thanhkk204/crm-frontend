import { gql } from '@apollo/client';

export const UPDATE_AI_MODEL = gql`
  mutation UpdateAiModel($updateAiModelId: UUID, $data: AiModelUpdateInput) {
    updateAiModel(id: $updateAiModelId, data: $data) {
      name
      id
      createdAt
      updatedAt
      deletedAt
      provider {
        id
      }
    }
  }
`;
