import { gql } from '@apollo/client';

export const DELETE_LEAD = gql`
mutation DeleteLead($deleteLeadId: UUID) {
  deleteLead(id: $deleteLeadId) {
    firstName
    lastName
    email
    jobTitle
    phone
    city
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
    tasks {
      edges {
        node {
          id
          createdAt
          updatedAt
          deletedAt
        }
      }
    }
  }
}`;
