import { gql } from '@apollo/client';

export const UPDATE_ASSIGNMENT_RULE = gql`
mutation UpdateAssignmentRule($input: UpdateAssignmentRuleInput!) {
  updateAssignmentRule(input: $input) {
    name
    id
  }
}
`;
