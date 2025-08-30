import { gql } from '@apollo/client';

export const DELETE_KPI = gql`
  mutation DeleteKpi($deleteKpiId: UUID) {
    deleteKpi(id: $deleteKpiId) {
      id
    }
  }
`;
