import { gql } from '@apollo/client';

export const GET_REVENUE_CHART = gql`
  query DashboardChart {
    chartDaily {
      cards {
        todayRevenue
        yesterdayRevenue
        dayGrowthPct
        kpiProgress
        revenueGrowthPct
        dayKpiTarget
      }
      columns {
        revenue
        date
      }
    }
  }
`;
