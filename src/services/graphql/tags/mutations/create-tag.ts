import { gql } from '@apollo/client';

export const CREATE_ONE_TAG = gql`
 mutation CreateTag($data: TagCreateInput) {
  createTag(data: $data) {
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
