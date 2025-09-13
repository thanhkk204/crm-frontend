import { gql } from '@apollo/client';

export const DELETE_ASSIGNMENT_RULE = gql`
mutation DeleteAssignmentRule($ruleId: String!) {
  deleteAssignmentRule(ruleId: $ruleId)
}
`;
