import { gql } from '@apollo/client';

export const CREATE_ONE_ORGANIZATION_UNIT = gql`
  mutation CreateOneOrganizationUnit($input: CreateOrganizationUnitInput!) {
    createOneOrganizationUnit(input: $input) {
      id
      name
      code
      type
      description
      email
      phone
      website
      establishedAt
      headCount
      budget
      isActive
      position
      parentId
      createdAt
      updatedAt
    }
  }
`;
