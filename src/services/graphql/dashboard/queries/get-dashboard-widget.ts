import { gql } from '@apollo/client';

export const GET_DASHBOARD_WIDGET = gql`
  query DashboardTaskMeeting {
    events {
      tasks {
        id
        title
        dueAt
         priority {
            value
            label
            color
          }
        status
      }
      meetings {
        id
        title
        description
        startsAt
        endsAt
      }
    }
  }
`;
