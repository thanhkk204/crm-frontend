import { gql } from '@apollo/client';

export const GET_CONVERSION_BY_SOURCE = gql`
  query GetConversionBySource {
    getConversionBySource {
      sources {
        source
        totalLeads
        convertedLeads
        conversionRate
        averageConversionTime
        revenue
        insights
      }
      conversionByTime {
        within24h { count, rate }
        within3days { count, rate }
        within1week { count, rate }
        after1week { count, rate }
      }
      recommendations
      bestPerformingSource
      worstPerformingSource
    }
  }
`;
