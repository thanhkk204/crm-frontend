import { gql } from '@apollo/client';

export const SetFaceBookSetting = gql`
  mutation SetFaceBookSetting($setting: FbSettingReqDto!) {
    setFaceBookSetting(setting: $setting) {
      appId
      userId
      workspaceId
    }
  }
`;
