import { gql } from '@apollo/client';

export const CONVERSION_FUNNEL_QUERY = gql`
  query GetConversionFunnelData($period: FunnelPeriod!) {
    getConversionFunnelData(filter: { period: $period }) {
      stages {
        statusLabel
        count
        formattedPercentage
        statusColor
        isBaseStage
      }
      summary {
        successfulDeals
        formattedConversionRate
        lostLeads
        totalQualified
      }
      periodLabel
    }
  }
`;
