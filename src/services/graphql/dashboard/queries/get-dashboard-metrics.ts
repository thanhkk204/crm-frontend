import { gql } from '@apollo/client';

export const GET_DASHBOARD_METRICS = gql`
  query Dashboard {
    overview {
      revenue {
        thisMonthValue
        lastMonthValue
        percentageChange
        kpiProgress
      }
      leads {
        thisMonthValue
        lastMonthValue
        percentageChange
        kpiProgress
      }
      conversionRate {
        thisMonthValue
        lastMonthValue
        percentageChange
        kpiProgress
      }
      tasks {
        thisMonthValue
        lastMonthValue
        percentageChange
        kpiProgress
      }
    }
  }
`;
