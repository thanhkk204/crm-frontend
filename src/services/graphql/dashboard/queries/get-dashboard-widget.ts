import { gql } from '@apollo/client';

export const GET_DASHBOARD_WIDGET = gql`
query GetDashboardWidgets {
  getDashboardWidgets {
    importantTasks {
      tasks {
        title
        formattedDeadline
        priorityLabel
        priorityColor
        timeRemaining
        isOverdue
      }
      totalImportantTasks
      overdueTasks
    }
    todayMeetings {
      meetings {
        title
        formattedTimeRange
        location
        timeUntilStart
        isUpcoming
      }
      totalTodayMeetings
      nextMeetingIn
    }
  }
}`;
