import { gql } from '@apollo/client';

export const FETCH_PERFORMANCE_REPORT = gql`
  query FetchPerformanceReport($range: DateRangeDto!) {
    fetchPerformanceReport(range: $range) {
      leadAssigned
      orderCount
      revenue
      currentConversionStatsPercentage
      salePerformance {
        firstName
        lastName
        id
        teamName
        teamId
        leadCount
        orderCount
        completedOrderCount
        totalRevenue
      }
    }
  }
`;
