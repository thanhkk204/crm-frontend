import { gql } from '@apollo/client';

export const CREATE_LEAD = gql`
  mutation createOneLead($createOneLeadArgs: CreateOneLeadReq!) {
    _createOneLead(createOneLeadArgs: $createOneLeadArgs) {
      id
    }
  }
`;
