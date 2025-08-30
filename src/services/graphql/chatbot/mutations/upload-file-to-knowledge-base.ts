import { gql } from '@apollo/client';

export const UPLOAD_FILE_TO_KNOWLEDGE_BASE = gql`
  mutation UploadFileToKnowledgeBase($file: Upload!, $fileFolder: FileFolder) {
    uploadFile(file: $file, fileFolder: $fileFolder) {
      path
      token
    }
  }
`;
