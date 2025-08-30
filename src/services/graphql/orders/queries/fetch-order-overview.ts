import { gql } from '@apollo/client';

export const FETCH_ORDER_OVERVIEW = gql`
  query FetchOrderOverview {
    fetchOrderOverview {
      totalOrders
      totalRevenue
      unpaidOrders
      vipCustomers
    }
  }
`;
