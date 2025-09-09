import { gql } from '@apollo/client';

export const FindManyCalendarEvents = gql`
query CalendarEvents($first: Int, $last: Int, $before: String, $after: String, $limit: Int, $filter: CalendarEventFilterInput, $orderBy: [CalendarEventOrderByInput]) {
  calendarEvents(first: $first, last: $last, before: $before, after: $after, limit: $limit, filter: $filter, orderBy: $orderBy) {
    edges {
      node {
        title
        isCanceled
        isFullDay
        startsAt
        endsAt
        externalCreatedAt
        externalUpdatedAt
        description
        location
        iCalUID
        conferenceSolution
        id
        createdAt
        updatedAt
        deletedAt
      }
      cursor
    }
    totalCount
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
  }
}`;
