import { gql } from '@apollo/client';

export const CREATE_AI_PROVIDER = gql`
  mutation CreateAiProvider($data: AiProviderCreateInput) {
    createAiProvider(data: $data) {
      id
      name
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
