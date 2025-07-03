import { gql } from '@apollo/client';

export const FIND_MANY_PRODUCTS = gql` 
mutation _createOneProduct($createOneProductArgs: CreateProductReq!) {
  _createOneProduct(createOneProductArgs: $createOneProductArgs) {
   id
    name
    description
    price
    sku
    category
    imageUrl
  }
}`;
