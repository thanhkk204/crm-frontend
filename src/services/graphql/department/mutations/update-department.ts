import { gql } from '@apollo/client';

export const UPDATE_DEPARTMENT = gql`
  mutation _updateOneDepartment(
    $updateOneDepartmentId: String!
    $input: UpdateDepartmentInput!
  ) {
    _updateOneDepartment(id: $updateOneDepartmentId, input: $input) {
      id
      name
      status
      description
      manager {
        id
        employeeCode
        email
        phone
      }
      managerId
      budget
    }
  }
`;
