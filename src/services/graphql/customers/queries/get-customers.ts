import { gql } from '@apollo/client';

export const GET_CUSTOMERS = gql`
  query GetCustomersWithTiersAndBehaviors($filter: CustomerFilterInput) {
    getCustomersWithTiersAndBehaviors(filter: $filter) {
      totalCount
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        cursor
        node {
          id
          firstName
          lastName
          fullName
          primaryEmail
          primaryPhoneNumber
          jobTitle
          companyName
          birthday
          age
          avatarUrl
          linkedinUrl
          address
          city
          province
          zipCode
          gender
          profession
          companySize
          status
          favorCommunicationChannel
          notes
          receiveEmailMarketing
          receiveSMSMarketing
          lastInteractionAt
          interactionScore
          createdAt
          updatedAt
          deletedAt
          totalOrderValue
          totalOrders
          averageOrderValue
          firstOrderDate
          lastOrderDate
          daysSinceLastOrder
          fullAddress
          tier {
            id
            displayName
            icon
            color
          }
          behavior {
            id
            displayName
            icon
            color
          }
          products {
            id
            name
          }
        }
      }
    }
  }
`;
