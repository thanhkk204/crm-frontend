import { gql } from '@apollo/client';

export const FIND_MANY_PRODUCTS = gql`
query _findManyProduct($productFilterInput: ProductFilterInput!) {
  _findManyProduct(productFilterInput: $productFilterInput) {
    id
    name
    description
    price
    sku
    category
    imageUrl
  }
}`;
