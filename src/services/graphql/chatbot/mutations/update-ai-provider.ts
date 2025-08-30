import { gql } from '@apollo/client';

export const UPDATE_AI_PROVIDER = gql`
  mutation UpdateAiProvider(
    $updateAiProviderId: UUID
    $data: AiProviderUpdateInput
  ) {
    updateAiProvider(id: $updateAiProviderId, data: $data) {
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
