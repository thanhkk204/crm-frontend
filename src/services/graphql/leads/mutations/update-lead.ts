import { gql } from '@apollo/client';

export const UPDATE_LEAD = gql`
  mutation UpdateOneLead($input: UpdateLeadReqDto!) {
    updateOneLead(input: $input)
  }
`;
