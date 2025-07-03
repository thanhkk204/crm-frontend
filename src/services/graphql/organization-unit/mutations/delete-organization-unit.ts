import { gql } from '@apollo/client';

export const DELETE_ORGANIZATION_UNIT = gql`
mutation DeleteOrganizationUnit($id: String!) {
  deleteOrganizationUnitRecord(id: $id)
}`;
