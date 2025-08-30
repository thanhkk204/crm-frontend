import { gql } from '@apollo/client';

export const UPDATE_PRODUCT = gql`
  mutation UpdateProduct($updateProductId: UUID, $data: ProductUpdateInput) {
    updateProduct(id: $updateProductId, data: $data) {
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
