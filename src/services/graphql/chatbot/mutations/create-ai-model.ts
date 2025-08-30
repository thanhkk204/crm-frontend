import { gql } from '@apollo/client';

export const CREATE_AI_MODEL = gql`
  mutation CreateAiModel($data: AiModelCreateInput) {
    createAiModel(data: $data) {
      name
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
