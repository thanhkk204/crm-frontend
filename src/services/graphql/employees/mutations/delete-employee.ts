import { gql } from '@apollo/client';

export const DELETE_EMPLOYEE = gql`
  mutation DeleteEmployee($deleteEmployeeId: UUID) {
    deleteEmployee(id: $deleteEmployeeId) {
      employeeCode
      email
      phone
      firstName
      lastName
      jobTitle
      salary
      performance
      hireDate
      terminationDate
      status
      employmentType
      roleId
      notes
      level
      workRole
      position
      id
      createdAt
      updatedAt
      deletedAt
      workspaceMemberId
    }
  }
`;
