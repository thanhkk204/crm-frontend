import { gql } from '@apollo/client';

export const FETCH_REVENUE_REPORT = gql`
  query FetchRevenueReport {
    fetchRevenueReport {
      totalRevenue
      percentageTotalRevenueChange
      orders
      percentageOrdersChange
      paymentRate
      percentagePaymentRateChange
      averageConversionRateChange
      percentageAverageConversionRateChange
      orderState {
        state
        count
        percentage
      }
      revenueByDateDto {
        date
        revenue
        orders
        averageTotal
        averageConversionRate
      }
    }
  }
`;
