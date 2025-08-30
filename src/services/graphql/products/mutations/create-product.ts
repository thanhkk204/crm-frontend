import { gql } from '@apollo/client';

export const FIND_MANY_PRODUCTS = gql`
  mutation CreateOneProduct($createOneProductArgs: CreateProductReq!) {
    _createOneProduct(createOneProductArgs: $createOneProductArgs) {
      name
      description
      price
      sku
      category
      imageUrl
    }
  }
`;
