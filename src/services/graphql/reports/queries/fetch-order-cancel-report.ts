import { gql } from '@apollo/client';

export const FETCH_ORDER_CANCEL_REPORT = gql`
  query FetchOrderCancelReport($range: DateRangeDto!) {
    fetchOrderCancelReport(range: $range) {
      totalCancelled
      cancelRate
      totalCancelledValue
    }
  }
`;
