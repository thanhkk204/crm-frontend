import { gql } from '@apollo/client';

export const ORDERS_REQUIRING_ATTENTION = gql`
query OrdersRequiringAttention($filter: OrderFilterInput) {
  order(filter: $filter) {
    orderNumber
    dueDate
    orderDate
    totalAmount
    person {
      name {
        firstName
        lastName
      }
      id
      }
    }
  }
}
`;
