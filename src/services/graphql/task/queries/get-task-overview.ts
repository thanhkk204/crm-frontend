import { gql } from '@apollo/client';

export const GET_TASK_OVERVIEW = gql`
  query GetTaskOverview {
    getTaskOverview {
      status
      count
      changeCount
    }
  }
`;
