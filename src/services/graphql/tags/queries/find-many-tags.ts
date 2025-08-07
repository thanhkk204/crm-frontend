import { gql } from '@apollo/client';

export const GET_TAGS = gql`
          query FindManyTags($filter: TagFilterInput) {
  tags(filter: $filter) {
    edges {
      node {
        name
        color
        isDefault
        autoAssign
        id
        createdAt
        updatedAt
        deletedAt
      }
    }
  }
}
          `;
