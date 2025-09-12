import { gql } from '@apollo/client';

export const CREATE_ASSIGNMENT_RULE = gql`
mutation CreateAssignmentRule($input: CreateAssignmentRuleInput!) {
  createAssignmentRule(input: $input) {
    id
  }
}
`;
