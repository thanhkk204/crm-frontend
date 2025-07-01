import { gql } from '@apollo/client';

export const GET_ONE_ORGANIZATION_UNIT = gql`
  query OrganizationUnitDetails($organizationUnitDetailsId: String!) {
    organizationUnitDetails(id: $organizationUnitDetailsId) {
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
