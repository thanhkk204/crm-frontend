import { gql } from '@apollo/client';

export const GET_REVENUE_CHART = gql`
  query GetRevenueChartData($filter: RevenueChartFilterInput!) {
    getRevenueChartData(filter: $filter) {
      currentRevenue {
        title
        value
        unit
        growthPercentage
        growthDirection
        formattedValue
        formattedGrowth
        subtitle
      }
      periodTarget {
        title
        value
        unit
        completionPercentage
        formattedValue
        formattedCompletion
        subtitle
      }
      averageGrowth {
        title
        value
        unit
        growthDirection
        formattedValue
        subtitle
      }
      chartData {
        label
        date
        revenue
        target
        formattedRevenue
        formattedTarget
      }
      dataType
      periodLabel
      lastUpdated
      maxRevenue
      maxTarget
    }
  }
`;
