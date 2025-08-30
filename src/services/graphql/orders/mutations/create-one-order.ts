import { gql } from '@apollo/client';

export const CREATE_ONE_ORDER = gql`
  mutation _createOneOrder($data: CreateOneOrderDto!) {
    _createOneOrder(data: $data) {
      id
    }
  }
`;
