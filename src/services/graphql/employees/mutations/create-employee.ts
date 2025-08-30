import { gql } from '@apollo/client';

export const CREATE_EMPLOYEE = gql`
  mutation CreateEmployeeRecord($input: CreateEmployeeInput!) {
    createEmployeeRecord(input: $input) {
      id
    }
  }
`;
