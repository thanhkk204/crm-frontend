import { gql } from '@apollo/client';

export const FIND_MANY_LEAD = gql`
  query findManyLead($leadFilterInput: LeadFilterInput!) {
  _findManyLead(leadFilterInput: $leadFilterInput) {
    id
    firstName
    lastName
    email
    jobTitle
    phone
    expectedValue
    contactId
    source
    province {
      id
      name
      code
    }
    status
    priority
    region
    content
    productsOfInterest
    interactionLevel
    tags
    notes
    collectedAt
    lastContactedAt
    assignedAt
    leadScore
    avatarUrl
    position
    processId
    assigneeId
  }
}
`;
