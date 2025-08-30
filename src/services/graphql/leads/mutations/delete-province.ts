import { gql } from '@apollo/client';

export const DELETE_PROVINCE = gql`
  mutation DeleteProvince($deleteProvinceId: UUID) {
    deleteProvince(id: $deleteProvinceId) {
      name
      code
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
