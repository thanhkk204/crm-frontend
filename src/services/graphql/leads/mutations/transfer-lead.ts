import { gql } from '@apollo/client';

export const TRANSFER_LEAD = gql`
  mutation TransferLead($input: TransferLeadDto!) {
    transferLead(input: $input) {
      orderId
      customerId
    }
  }
`;
