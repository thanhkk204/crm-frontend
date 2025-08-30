import { gql } from '@apollo/client';

export const CREATE_ONE_TAG = gql`
  mutation CreateTag($data: TagCreateInput, $upsert: Boolean) {
    createTag(data: $data, upsert: $upsert) {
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
`;
