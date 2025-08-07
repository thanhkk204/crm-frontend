import { gql } from '@apollo/client';

export const UPLOAD_FILE_KNOWLEDGE_PATH = gql`
  mutation UploadFileKnowledgePath($file: Upload!, $fileFolder: FileFolder) 
  { uploadFile(file: $file, fileFolder: $fileFolder) { path token } }
`;
