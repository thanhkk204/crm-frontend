import { gql } from '@apollo/client';

export const EXECUTE_BATCH_ASSIGNMENT = gql`
mutation ExecuteBatchAssignment($input: BatchAssignmentInput!) {
  executeBatchAssignment(input: $input) {
    success
  }
}
`;
