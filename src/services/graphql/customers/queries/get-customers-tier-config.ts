import { gql } from '@apollo/client';

export const GET_CUSTOMERS_TIER_CONFIG = gql`
  query GetCustomerTierConfigs($filter: CustomerTierConfigFilterInput) {
    getCustomerTierConfigs(filter: $filter) {
      id
      name
      tierLevel
      minOrderValue
      maxOrderValue
      color
      description
      isEnabled
      position
      displayName
    }
  }
`;
