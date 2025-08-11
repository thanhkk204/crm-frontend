import { gql } from '@apollo/client';

export const DELETE_LEAD = gql`
mutation DeleteLead($deleteLeadId: UUID) {
  deleteLead(id: $deleteLeadId) {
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
