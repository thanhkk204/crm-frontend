import { gql } from '@apollo/client';

export const FIND_MANY_LEAD = gql`
  query findManyLead {
   leads {
    edges {
      node {
        firstName
        lastName
        emails
        jobTitle
        phone
        city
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
        taskId
        assigneeId
        expectedValue
        tagLeads {
          edges {
            node {
              id
              createdAt
              updatedAt
              deletedAt
            }
          }
        }
        productLeads {
          edges {
            node {
              quantity
              id
              createdAt
              updatedAt
              deletedAt
              productId
              product {
                category
                imageUrl
                duration
                id
                createdAt
                updatedAt
                deletedAt
                name
                description
                price
                sku
              }
            }
          }
        }
        assignee {
          id
          name {
            firstName
            lastName
          }
          userEmail
          avatarUrl
        }
      }
    }
  }
  }
`;
