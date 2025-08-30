import { gql } from '@apollo/client';

export const GET_PRODUCT_VERSION_PERFORMANCE = gql`
  query GetProductVersionPerformance {
    getProductVersionPerformance {
      productId
      productName
      productSku
      variants {
        variantId
        variantName
        variantPrice
        productOrderCount
      }
    }
  }
`;
