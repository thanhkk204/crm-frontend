import { gql } from '@apollo/client';

export const UPDATE_EMPLOYEE = gql`
  mutation UpdateEmployeeRecord(
    $input: UpdateEmployeeInput!
    $updateEmployeeRecordId: String!
  ) {
    updateEmployeeRecord(input: $input, id: $updateEmployeeRecordId) {
      id
      employeeCode
      email
      phone
      firstName
      lastName
      jobTitle
      salary
      hireDate
      terminationDate
      officialDate
      status
      employmentType
      roleId
      notes
      createdAt
      updatedAt
      workspaceMemberId
    }
  }
`;
