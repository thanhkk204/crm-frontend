import { gql } from '@apollo/client';

export const GET_PRODUCT_PERFORMANCE = gql`
  query GetProductsPerformance {
    getProductsPerformance {
      productId
      productName
      sku
      category
      sold
      ordersCount
      totalRevenue
    }
  }
`;
