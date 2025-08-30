import { gql } from '@apollo/client';

export const UPLOAD_MULTIPLE_FILES_TO_KNOWLEDGE_BASE = gql`
  mutation UploadMultipleFilesToKnowledgeBase(
    $input: UploadMultipleFilesToKnowledgeBaseInput!
  ) {
    uploadMultipleFilesToKnowledgeBase(input: $input) {
      knowledgeBaseId
      results {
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
        isDuplicate
        duplicateType
        error
      }
      totalFiles
      successfulFiles
      failedFiles
      duplicateFiles
      status
      createdAt
    }
  }
`;
