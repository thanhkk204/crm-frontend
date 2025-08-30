import { gql } from '@apollo/client';

export const FETCH_OVERVIEW_REPORT = gql`
  query FetchOverviewReport {
    fetchOverviewReport {
      totalRevenue
      percentageTotalRevenueChange
      orders
      percentageOrdersChange
      currentConversionStats
      percentageConversionStats
      averageConversionRateChange
      percentageAverageConversionRateChange
    }
  }
`;
