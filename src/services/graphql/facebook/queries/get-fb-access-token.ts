import { gql } from '@apollo/client';

export const GET_FB_ACCESS_TOKEN = gql`
  query GetFBAccessToken($dto: FbTokenReqDto!) {
    getFBAccessToken(dto: $dto) {
      access_token
      token_type
    }
  }
`;
