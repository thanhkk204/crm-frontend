import { gql } from '@apollo/client';

export const AI_SUGGESTIONS_DEBUG = gql`
  query GetAIInsights($forceRefresh: Boolean) {
    getAIInsights(forceRefresh: $forceRefresh) {
      cards {
        id
        title
        description
        action
        actionUrl
        actionType
        priority
        icon
        iconBackgroundColor
        tagColor
        priorityBackgroundColor
        estimatedDuration
        data {
          primaryValue
          primaryUnit
          confidence
          impact
          estimatedTime
          metrics
          trend {
            direction
            percentage
            period
          }
        }
        metadata {
          workspaceId
          dataSources
          aiModel
          generatedAt
          dataFreshness
          tags
        }
        createdAt
        expiresAt
      }
      smartInsights {
        channelInsight
        teamInsight
        additionalInsights
      }
      metadata {
        lastUpdated
        nextUpdate
        dataFreshness
        cacheHit
      }
      analytics {
        totalCards
        highPriorityCards
        estimatedImpact
      }
    }
  }
`;
