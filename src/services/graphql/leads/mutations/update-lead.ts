import { gql } from '@apollo/client';

export const UPDATE_LEAD = gql`
mutation UpdateLead($updateLeadId: UUID, $data: LeadUpdateInput) {
  updateLead(id: $updateLeadId, data: $data) {
    id
  }
}
`;
