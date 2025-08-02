import { gql } from '@apollo/client';

export const TOP_PERFORMERS_QUERY = gql`
  query GetTopPerformersWidgets($period: TimePeriod!) {
    getTopPerformersWidgets(filter: { period: $period }) {
      topSalesEmployees {
        employees {
          fullName
          formattedRevenue
          totalDeals
          formattedConversionRate
          rank
        }
      }
      topProducts {
        products {
          productName
          formattedRevenue
          quantitySold
          formattedGrowth
          growthDirection
          rank
        }
      }
      periodLabel
    }
  }
`;
