import { gql } from '@apollo/client';

export const FIND_MANY_TASK = gql`
query findManyTask($limit: Int) {
  tasks(limit: $limit) {
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
    edges {
      node {
        position
        title
        note
        body
        dueAt
        status
        searchVector
        priority
        modelId
        type
        id
        createdAt
        updatedAt
        deletedAt
          employee {
          employeeCode
          firstName
          lastName
          id
        }
        assignee {
          name {
            firstName
            lastName
          }
          id
        }
        leadId
        lead {
          id
          firstName
          lastName
          email
          phone
        }
        order {
          id
          paymentMethod
          totalAmount
          orderDate
          orderNumber
        }
        customer {
          // workPreference
          // performanceRating
          jobTitle
          phones {
            primaryPhoneNumber
            primaryPhoneCountryCode
            primaryPhoneCallingCode
            additionalPhones
          }
          id
        }
      }
    }
  }
}`;
