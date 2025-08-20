import { gql } from '@apollo/client';

export const GET_LEAD_OVERVIEW_STATS = gql`
  query GetLeadOverviewStats {
    getLeadOverviewStats {
      totalLead {
        cuurentValue
        prevValue
        percentChange
      }
      conversionRate {
        cuurentValue
        prevValue
        percentChange
      }
      expectedValue {
        cuurentValue
        prevValue
        percentChange
      }
      ai {
        cuurentValue
        prevValue
        percentChange
      }
    }
  }
`;
