import { gql } from '@apollo/client';

export const CREATE_EMPLOYEE = gql`
  mutation CreateEmployeeRecord($input: CreateEmployeeInput!) {
    createEmployeeRecord(input: $input) {
      id
    }
  }
`;
export const CREATE_EMPLOYEE_WITH_AUTH = gql`
  mutation CreateEmployeeWithAuth($input: CreateEmployeeWithAuthInput!) {
  createEmployeeWithAuth(input: $input) {
    loginToken
    workspace
    employee
    workspaceMember
    user {
      id
      firstName
      lastName
      email
      defaultAvatarUrl
      isEmailVerified
      disabled
      passwordHash
      canImpersonate
      canAccessFullAdminPanel
      createdAt
      updatedAt
      deletedAt
      locale
      onboardingStatus
      userVars
      supportUserHash
    }
    hasAccess
    message
  }
}

`;
