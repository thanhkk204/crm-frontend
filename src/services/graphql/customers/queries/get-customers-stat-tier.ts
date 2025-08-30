import { gql } from '@apollo/client';

export const GET_CUSTOMER_STAT_TIER = gql`
  query GetCustomerStatsTier {
    getCustomerStatsTier {
      tiers {
        id
        name
        displayName
        icon
        color
        totalCustomers
        totalCustomersPrev
        percentageChange
      }
      behaviors {
        id
        name
        displayName
        totalCustomers
        totalCustomersPrev
        percentageChange
        icon
        color
      }
    }
  }
`;
