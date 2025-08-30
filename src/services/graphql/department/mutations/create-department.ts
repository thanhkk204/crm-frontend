import { gql } from '@apollo/client';

export const CREATE_DEPARTMENT = gql`
  mutation _createOneDepartment($input: CreateDepartmentInput!) {
    _createOneDepartment(input: $input) {
      id
      name
      status
      description
      manager {
        id
        employeeCode
        firstName
      }
      managerId
      budget
    }
  }
`;
