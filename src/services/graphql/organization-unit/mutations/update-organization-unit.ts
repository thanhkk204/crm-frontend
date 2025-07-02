import { gql } from '@apollo/client';

export const UPDATE_ORGANIZATION_UNIT = gql`
  mutation UpdateOrganizationUnitRecord($updateOrganizationUnitRecordId: String!, $input: UpdateOrganizationUnitInput!) {
    updateOrganizationUnitRecord(id: $updateOrganizationUnitRecordId, input: $input) {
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
