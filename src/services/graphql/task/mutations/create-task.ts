import { gql } from '@apollo/client';

export const CREATE_TASK = gql`
mutation CreateTask($data: TaskCreateInput) {
  createTask(data: $data) {
    id
  }
}`;
