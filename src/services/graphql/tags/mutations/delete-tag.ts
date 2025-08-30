import { gql } from '@apollo/client';

export const DELETE_TAG = gql`
  mutation DeleteTag($deleteTagId: UUID) {
    deleteTag(id: $deleteTagId) {
      id
    }
  }
`;
