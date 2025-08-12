import { gql } from '@apollo/client';

export const CREATE_LEAD = gql`
<<<<<<< HEAD
mutation createOneLead($createOneLeadArgs: CreateOneLeadReq!) {
  _createOneLead(createOneLeadArgs: $createOneLeadArgs) {
=======
mutation CreateLead($data: LeadCreateInput) {
  createLead(data: $data) {
    firstName
    lastName
    email
    jobTitle
    phone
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
>>>>>>> c76816f (feat: add edit customer)
    id
  }
}
  `;
