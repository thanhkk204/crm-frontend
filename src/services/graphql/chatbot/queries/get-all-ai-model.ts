import { gql } from '@apollo/client';

export const GET_ALL_AI_MODEL = gql`
  query GetAllAiModels {
    getAllAiModels {
      id
      name
      displayName
      aiModelId
      isActive
      provider {
        id
        name
        isEnabled
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  }
`;
