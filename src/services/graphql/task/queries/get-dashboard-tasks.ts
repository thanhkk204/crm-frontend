import { gql } from '@apollo/client';

export const GET_DASHBOARD_TASKS = gql`
  query GetDashboardTasks {
    getDashboardTasks {
      priorityTaskAnalysis {
        overdue {
          total
          lead
          customer
        }
        dueToday
        dueTomorrow
      }
      customerTaskSummary {
        total
        done
        inProgress
        vipCustomer
        followUp
      }
      leadTaskSummary {
        total
        done
        inProgress
        hot
        demo
      }
    }
  }
`;
