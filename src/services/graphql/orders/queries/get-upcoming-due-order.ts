import { gql } from '@apollo/client';

export const GET_UPCOMING_DUE_ORDER = gql`
  query FetchUpcomingDueOrders {
    fetchUpcomingDueOrders {
      orderNumber
      totalAmount
      firstName
      lastName
      phone
      dueDate
    }
  }
`;
