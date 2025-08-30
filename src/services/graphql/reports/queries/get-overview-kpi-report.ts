import { gql } from '@apollo/client';

export const GET_OVERVIEW_KPI_REPORT = gql`
  query FetchKpiReport {
    fetchKpiReport {
      totalActiveKpi
      totalAchievedKpi
      totalWarningKpi
      totalUnachievedKpi
    }
  }
`;
