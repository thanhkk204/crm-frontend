import { gql } from '@apollo/client';

export const GET_SMART_INSIGHTS = gql`
  query GetSmartInsights {
    getAIInsights {
      smartInsights {
        channelInsight
        teamInsight
        additionalInsights
      }
    }
  }
`;
