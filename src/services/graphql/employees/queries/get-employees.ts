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
export const employeesConnection = gql`
query FindManyEmployee($lastCursor: String, $filter: EmployeeCursorFilterInput, $orderBy: [EmployeeCursorOrderByInput!], $first: Int) {
  employeesConnection(
    filter: $filter
    orderBy: $orderBy
    first: $first
    after: $lastCursor
  ) {
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
      __typename
    }
    edges {
      node {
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
        level
        position
        performance
        workspaceMemberId
        department {
          id
          name
          status
          description
          employeeCount
          __typename
        }
        __typename
      }
    }
    totalCount
    __typename
  }
}`;
