import { gql } from '@apollo/client';

export const GET_CUSTOMER_ANALYTIC = gql`
  query GetCustomerAnalytic {
    getCustomerAnalytic {
      overview {
        customers {
          total
          totalsPrev
          percentageChange
        }
        totalOrderValue {
          total
          totalsPrev
          percentageChange
        }
        averageOrderValue {
          total
          totalsPrev
          percentageChange
        }
      }
      statusDistributions {
        status
        count
        percentage
      }
      tiersDistributions {
        id
        name
        displayName
        icon
        color
        count
        percentage
      }
      regionAnalytics {
        province
        totalCustomer
        averageRevenue
        percentage
      }
      professionAnalytics {
        profession
        totalCustomer
        averageRevenue
        percentage
      }
    }
  }
`;
