import { gql } from '@apollo/client';

export const CREATE_KPI = gql`
  mutation _createKpi($input: CreateKpiInput!) {
    _createKpi(input: $input)
  }
`;
