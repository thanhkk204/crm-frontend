import { gql } from '@apollo/client';

export const CREATE_TASK = gql`
  mutation createTask($input: CreateTaskInput!) {
    _createTask(input: $input)
  }
`;
