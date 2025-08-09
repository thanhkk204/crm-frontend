import { gql } from '@apollo/client';

export const GET_CUSTOMERS = gql`
query GetCustomers($filter: CustomerFilterInput) {
  getCustomers(filter: $filter) {
    customers {
      id
      firstName
      lastName
      fullName
      email
      phone
      city
      address
      country
      postalCode
      jobTitle
      companyName
      companyWebsite
      birthday
      age
      avatarUrl
      linkedinUrl
      currentTier {
        id
        name
        displayName
        level
        minOrderValue
        maxOrderValue
        color
        description
      }
      currentBehavior {
        id
        displayName
        behaviorType
        calculatedAt
        totalOrderValue
        totalOrders
        averageOrderValue
        lastOrderDate
        firstOrderDate
        isActive
      }
      productOrders {
        id
        productName
        quantity
        unitPrice
        totalPrice
        orderDate
      }
      totalOrderValue
      totalOrders
      averageOrderValue
      firstOrderDate
      lastOrderDate
      daysSinceLastOrder
      customerLifetimeDays
      createdAt
      updatedAt
    }
    edges {
      node {
        id
        fullName
        email
      }
      cursor
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
    totalCount
  }
}
`;
