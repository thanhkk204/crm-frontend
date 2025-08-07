import { gql } from '@apollo/client';

export const UPLOAD_FILE_TO_KNOWLEDGE_BASE = gql`
  mutation UploadFileToKnowledgeBase($input: UploadFileToKnowledgeBaseInput!) {
    uploadFileToKnowledgeBase(input: $input) {
      id
      name
      type
      size
      status
      chunkTaskId
      embeddingTaskId
      knowledgeBaseId
      attachmentId
      createdAt
    }
}
`;
