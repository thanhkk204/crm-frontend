import { gql } from '@apollo/client';

export const UPDATE_LEAD = gql`
mutation UpdateLead($updateLeadId: UUID, $data: LeadUpdateInput) {
  updateLead(id: $updateLeadId, data: $data) {
<<<<<<< HEAD
=======
    firstName
    lastName
    email
    jobTitle
    phone
    expectedValue
    contactId
    source
    status
    priority
    region
    content
    productsOfInterest
    interactionLevel
    notes
    collectedAt
    lastContactedAt
    assignedAt
    leadScore
    tags
    avatarUrl
    position
>>>>>>> c76816f (feat: add edit customer)
    id
  }
}
`;
