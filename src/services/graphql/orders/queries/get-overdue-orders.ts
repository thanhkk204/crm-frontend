import { gql } from '@apollo/client';

export const GET_OVERDUE_ORDERS = gql`
  query FetchOverdueOrders {
    fetchOverdueOrders {
      orderNumber
      totalAmount
      firstName
      lastName
      phone
      dueDate
    }
  }
`;
