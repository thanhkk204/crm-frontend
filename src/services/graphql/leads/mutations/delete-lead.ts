import { gql } from '@apollo/client';

export const DELETE_LEAD = gql`
  mutation DeleteLead($deleteLeadId: UUID) {
    deleteLead(id: $deleteLeadId) {
      id
    }
  }
`;
