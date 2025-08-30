import { gql } from '@apollo/client';

export const GET_PRODUCT_DASHBOARD_STATS = gql`
  query GetProductDashboardStats {
    getProductDashboardStats {
      totalProduct
      totalRevenue
      averageConversionRate
      bestSellingProduct {
        productId
        productName
      }
    }
  }
`;
