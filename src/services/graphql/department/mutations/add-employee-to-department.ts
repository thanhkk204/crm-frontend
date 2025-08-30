import { gql } from '@apollo/client';

export const ADD_EMPLOYEE_TO_DEPARTMENT = gql`
  mutation AddEmployeeToDepartment($input: ModifyDepartmentMembershipInput!) {
    addEmployeeToDepartment(input: $input)
  }
`;
