import { gql } from '@apollo/client';

export const UPDATE_KPI = gql`
  mutation _updateKpi($updateKpiId: String!, $input: UpdateKpiInput!) {
    _updateKpi(id: $updateKpiId, input: $input)
  }
`;
