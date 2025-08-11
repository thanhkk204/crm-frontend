import { gql } from '@apollo/client';

export const CREATE_LEAD = gql`
mutation createOneLead($createOneLeadArgs: CreateOneLeadReq!) {
  _createOneLead(createOneLeadArgs: $createOneLeadArgs) {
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
