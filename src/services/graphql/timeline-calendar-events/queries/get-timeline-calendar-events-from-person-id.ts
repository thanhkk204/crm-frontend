import { gql } from '@apollo/client';

export const GET_TIMELINE_CALENDAR_EVENTS_FROM_PERSON_ID = gql`
query GetTimelineCalendarEventsFromPersonId($personId: UUID!, $page: Int!, $pageSize: Int!) {
  getTimelineCalendarEventsFromPersonId(personId: $personId, page: $page, pageSize: $pageSize) {
    totalNumberOfCalendarEvents
    timelineCalendarEvents {
      id
      title
      isCanceled
      isFullDay
      startsAt
      endsAt
      description
      location
      conferenceSolution
      conferenceLink {
        primaryLinkLabel
        primaryLinkUrl
        secondaryLinks {
          label
          url
        }
      }
      participants {
        personId
        workspaceMemberId
        firstName
        lastName
        displayName
        avatarUrl
        handle
      }
      visibility
    }
  }
}
`;
