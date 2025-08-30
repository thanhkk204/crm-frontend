import { gql } from '@apollo/client';

export const GET_ORDERS = gql`
  query findManyOrder(
    $filter: OrderFilterInput
    $limit: Int
    $orderBy: [OrderOrderByInput]
  ) {
    orders(filter: $filter, limit: $limit, orderBy: $orderBy) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          histories {
            edges {
              node {
                type
                note
                id
              }
            }
          }
          orderNumber
          orderDate
          totalAmount
          note
          id
          dueDate
          state
          paymentMethod
          createdAt
          updatedAt
          deletedAt
          personId
          person {
            name {
              firstName
              lastName
            }
            emails {
              primaryEmail
              additionalEmails
            }
            avatarUrl
            phones {
              primaryPhoneNumber
              primaryPhoneCountryCode
              primaryPhoneCallingCode
              additionalPhones
            }
            id
          }

          productOrders {
            edges {
              node {
                name
                quantity
                unitPrice
                id
                productId
                product {
                  name
                  price
                  sku
                  id
                  imageUrl
                  variants {
                    edges {
                      node {
                        name
                        price
                        id
                        createdAt
                        updatedAt
                        deletedAt
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
`;
