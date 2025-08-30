import { gql } from '@apollo/client';

export const GET_EMPLOYEES = gql`
  query EmployeesList($filters: EmployeeFilters, $page: Int!, $limit: Int!) {
    employeesList(filters: $filters, page: $page, limit: $limit) {
      employees {
        id
        employeeCode
        email
        phone
        firstName
        lastName
        jobTitle
        salary
        hireDate
        status
        employmentType
        notes
        createdAt
        updatedAt
        level
        position
        performance
        officialDate
        department {
          id
          name
          status
          description
        }
      }
      total
    }
  }
`;
