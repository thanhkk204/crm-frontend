import { gql } from '@apollo/client';

export const GET_LOGIN_DILOG_URL = gql`
  query GetLoginDilogUrl {
    getLoginDilogUrl {
      url
    }
  }
`;
