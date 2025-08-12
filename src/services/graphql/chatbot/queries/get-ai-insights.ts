import { gql } from '@apollo/client';

export const AI_SUGGESTIONS_DEBUG = gql`
  query GetAIInsights($forceRefresh: Boolean) {
    getAIInsights(forceRefresh: $forceRefresh) {
      cards {
        id
        title
        description
        action
        priority
        icon
        metadata {
          tags
          dataSources
        }
      }
      metadata {
        cacheHit
        lastUpdated
      }
      analytics {
        totalCards
      }
    }
  }
`;
