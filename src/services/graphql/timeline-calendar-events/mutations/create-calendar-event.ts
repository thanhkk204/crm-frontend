import { gql } from '@apollo/client';

export const CREATE_CALENDAR_EVENT = gql`
mutation CreateCalendarEvent($data: CalendarEventCreateInput, $upsert: Boolean) {
  createCalendarEvent(data: $data, upsert: $upsert) {
    id
  }
}
`;
