import { gql } from '@apollo/client';

export const GET_ALL_AI_SUGGESTIONS = gql`
query AiSuggestions($first: Int, $last: Int, $before: String, $after: String, $limit: Int, $filter: AiSuggestionFilterInput, $orderBy: [AiSuggestionOrderByInput]) {
  aiSuggestions(first: $first, last: $last, before: $before, after: $after, limit: $limit, filter: $filter, orderBy: $orderBy) {
    edges {
      cursor
      node {
        title
        description
        suggestionType
        priority
        type
        actionType
        actionData
        actionUrl
        actionParameters
        estimatedTime
        expectedImpact
        confidenceScore
        aiModel
        generationPrompt
        relatedLeadIds
        relatedCustomerIds
        relatedDealIds
        status
        expiresAt
        viewedAt
        actedUponAt
        dismissedAt
        dismissalReason
        userFeedback
        feedbackComment
        feedbackRating
        position
        createdBy {
          source
          workspaceMemberId
          name
        }
        id
        createdAt
        updatedAt
        deletedAt
      }
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
  }
}
`;
