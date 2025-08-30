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
      recommendations
      bestPerformingSource
      worstPerformingSource
    }
  }
`;
