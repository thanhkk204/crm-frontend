import { gql } from '@apollo/client';

export const CREATE_LEAD = gql`
mutation CreateLead($data: LeadCreateInput) {
  createLead(data: $data) {
    firstName
    lastName
    emails
    jobTitle
    phone
    city
    contactId
    source
    status
    region
    content
    productsOfInterest
    interactionLevel
    notes
    collectedAt
    lastContactedAt
    leadScore
    tags
    avatarUrl
    position
    id
    createdAt
    updatedAt
    deletedAt
  }
}
  `;
