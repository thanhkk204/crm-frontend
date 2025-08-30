import { gql } from '@apollo/client';

export const GET_FACEBOOK_SETTING = gql`
  query GetFaceBookSetting {
    getFaceBookSetting {
      appId
      workspaceId
      userId
      pageId
    }
  }
`;
