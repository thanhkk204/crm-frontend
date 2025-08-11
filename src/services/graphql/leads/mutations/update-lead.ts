import { gql } from '@apollo/client';

export const UPDATE_LEAD = gql`
mutation UpdateLead($updateLeadId: UUID, $data: LeadUpdateInput) {
  updateLead(id: $updateLeadId, data: $data) {
    firstName
    lastName
    description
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
    id
    createdAt
    updatedAt
    deletedAt
    provinceId
    province {
      name
      code
      id
      createdAt
      updatedAt
      deletedAt
    }
    processId
    assigneeId
  }
}
`;
