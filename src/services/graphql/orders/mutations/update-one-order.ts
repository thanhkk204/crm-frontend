import { gql } from '@apollo/client';

export const UPDATE_ORDER = gql`
  mutation UpdateOrder($updateOrderId: UUID, $data: OrderUpdateInput) {
    updateOrder(id: $updateOrderId, data: $data) {
      id
    }
  }
`;
