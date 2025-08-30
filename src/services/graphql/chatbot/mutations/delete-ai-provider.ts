import { gql } from '@apollo/client';

export const DELETE_AI_PROVIDER = gql`
  mutation DeleteAiProvider($deleteAiProviderId: UUID) {
    deleteAiProvider(id: $deleteAiProviderId) {
      credentials
      isEnabled
      id
      name
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
