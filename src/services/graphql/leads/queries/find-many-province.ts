import { gql } from '@apollo/client';

export const FIND_MANY_PROVINCE = gql`
  query findManyProvince($filter: ProvinceFilterInput) {
    province(filter: $filter) {
      name
      code
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
