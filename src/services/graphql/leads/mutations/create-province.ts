import { gql } from '@apollo/client';

export const CREATE_PROVINCE = gql`
  mutation CreateProvince($data: ProvinceCreateInput) {
    createProvince(data: $data) {
      name
      code
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
