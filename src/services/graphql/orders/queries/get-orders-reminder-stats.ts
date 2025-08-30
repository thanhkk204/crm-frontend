import { gql } from '@apollo/client';

export const GET_ORDERS_REMINDER_STATS = gql`
  query GetOrderRemindersStats {
    getOrderRemindersStats {
      overdueCount
      upcomingCount
      manyRemindersCount
      totalReminders
    }
  }
`;
