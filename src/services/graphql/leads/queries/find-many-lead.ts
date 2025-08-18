import { gql } from '@apollo/client';

export const FIND_MANY_LEAD = gql`
query FindManyLead($filter: LeadFilterInput) {
  leads(filter: $filter) {
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
    }
    edges {
      node {
        interactionLevel
        notes
        collectedAt
        lastContactedAt
        assignedAt
        leadScore
        createdAt
        updatedAt
        deletedAt
        tags
        avatarUrl
        position
        id
<<<<<<< Updated upstream
        name
=======
>>>>>>> Stashed changes
        description
        email
        jobTitle
        phone
        expectedValue
        contactId
        source
        productsOfInterest
        status
        priority
        region
        content
        provinceId
        province {
          name
          code
          id
        }
        assigneeId
        assignee {
          id
          name {
            firstName
            lastName
          }
        }
        productLeads {
          edges {
            node {
              id
              quantity
              product {
                id
                name
                description
                price
                sku
                category
                imageUrl
              }
            }
          }
        }
        tasks {
          edges {
            node {
              id
              title
              note
            }
          }
        }
        tagLeads {
          edges {
            node {
              tag {
                id
                name
                color
              }
            }
          }
        }
      }
    }
  }
}
`;
