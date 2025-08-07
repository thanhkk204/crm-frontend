import { gql } from '@apollo/client';

export const GET_DASHBOARD_METRICS = gql`
query GetDashboardMetrics($period: TimePeriod!) {
  getDashboardMetrics(
    input: {
      timeFilter: {
        period: $period
      }
    }
  ) {
    revenue {
      formattedValue
      formattedGrowth
      formattedKpiAchievement
    }
    leadCount {
      currentValue
      formattedGrowth
      formattedKpiAchievement
    }
    conversionRate {
      formattedValue
      formattedGrowth
      formattedKpiAchievement
    }
    taskCount {
      currentValue
      formattedGrowth
      formattedKpiAchievement
    }
    periodLabel
    lastUpdated
  }
}
`;
