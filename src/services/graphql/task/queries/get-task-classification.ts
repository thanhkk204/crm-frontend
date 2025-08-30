import { gql } from '@apollo/client';

export const GET_TASK_CLASSIFICATION = gql`
  query GetTaskClassificationDto {
    getTaskClassificationDto {
      task {
        type
        count
      }
      priorities {
        type
        count
      }
      status {
        type
        count
      }
    }
  }
`;
