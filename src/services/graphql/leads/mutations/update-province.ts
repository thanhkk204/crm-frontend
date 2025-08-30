import { gql } from '@apollo/client';

export const UPDATE_PROVINCE = gql`
  mutation UpdateProvince($updateProvinceId: UUID, $data: ProvinceUpdateInput) {
    updateProvince(id: $updateProvinceId, data: $data) {
      name
      code
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
