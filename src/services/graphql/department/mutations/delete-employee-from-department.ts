import { gql } from '@apollo/client';

export const DELETE_EMPLOYEE_FROM_DEPARTMENT = gql`
  mutation DeleteEmployeeFromDepartment(
    $input: ModifyDepartmentMembershipInput!
  ) {
    deleteEmployeeFromDepartment(input: $input)
  }
`;
