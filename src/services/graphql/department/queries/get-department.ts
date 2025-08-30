import { gql } from '@apollo/client';

export const GET_ALL_DEPARTMENT = gql`
  query _getAllDepartment {
    _getAllDepartment {
      id
      name
      status
      description
      manager {
        id
        firstName
        lastName
      }
      managerId
      employeeCount
      budget
      employees {
        id
        employeeCode
        email
        phone
        firstName
        lastName
        status
        employmentType
        position
        level
      }
    }
  }
`;
