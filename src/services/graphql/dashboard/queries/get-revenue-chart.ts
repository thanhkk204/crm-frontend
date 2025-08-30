import { gql } from '@apollo/client';

export const GET_REVENUE_CHART = gql`
  query DashboardChart {
    chartDaily {
      cards {
        thisMonthRevenue
        lastMonthRevenue
        thisMonthKpiTarget
        avgGrowthPct
        kpiProgress
        revenueGrowthPct
      }
      columns {
        revenue
        date
      }
    }
  }
`;
