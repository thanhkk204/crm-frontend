import { gql } from '@apollo/client';

export const DELETE_LEAD = gql`
mutation DeleteLead($deleteLeadId: UUID) {
  deleteLead(id: $deleteLeadId) {
<<<<<<< HEAD
=======
    firstName
    lastName
    email
    jobTitle
    phone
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
