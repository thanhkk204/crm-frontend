import { gql } from '@apollo/client';

export const GET_LEAD_PINELINE = gql`
  query GetLeadPineline {
    getLeadPineline {
      status
      currentCount
      prevCount
      changePercent
    }
  }
`;
