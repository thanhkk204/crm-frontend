import { gql } from '@apollo/client';

export const DELETE_TASK = gql`
  mutation DeleteTask($deleteTaskId: UUID) {
    deleteTask(id: $deleteTaskId) {
      id
    }
  }
`;
