import { gql } from '@apollo/client';

export const AUTO_FETCH_AND_SAVE_MODELS = gql`
  mutation AutoFetchAndSaveModels($providerId: String!) {
    autoFetchAndSaveModels(providerId: $providerId) {
      success
      error
      modelsAdded
      modelsUpdated
    }
  }
`;
