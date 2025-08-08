import { gql } from '@apollo/client';

export const UPLOAD_FILE_KNOWLEDGE_PATH = gql`
 mutation UploadFileWithDuplicateCheck($file: Upload!, $fileFolder: FileFolder, $checkDuplicates: Boolean, $authorId: String) 
 { uploadFileWithDuplicateCheck(file: $file, fileFolder: $fileFolder, checkDuplicates: $checkDuplicates, authorId: $authorId) 
  { name path token mimeType isDuplicate duplicateType attachmentId existingAttachment } }
`;
