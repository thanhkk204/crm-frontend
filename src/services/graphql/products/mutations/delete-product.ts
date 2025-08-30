import { gql } from '@apollo/client';

export const DELETE_PRODUCT = gql`
  mutation DeleteProduct($deleteProductId: UUID) {
    deleteProduct(id: $deleteProductId) {
      name
      description
      price
      sku
      category
      imageUrl
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
