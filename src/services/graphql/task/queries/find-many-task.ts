import { gql } from '@apollo/client';

export const GET_MANY_TASK = gql`
  query findManyTasks(
    $filter: TaskFilterInput
    $orderBy: [TaskOrderByInput]
    $lastCursor: String
    $limit: Int
  ) {
    tasks(
      filter: $filter
      orderBy: $orderBy
      first: $limit
      after: $lastCursor
    ) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          modelId
          position
          title
          body
          bodyV2 {
            blocknote
            markdown
          }
          dueAt
          status
          createdBy {
            source
            workspaceMemberId
            name
            context
          }
          searchVector
          note
          priority
          type
          state
          id
          createdAt
          updatedAt
          deletedAt
assigneeId
          assignee {
            id
            name {
              firstName
              lastName
            }
          }
          employeeId
          employee {
            id
            employeeCode
            email
            phone
            firstName
            lastName
          }
          leadId
          lead {
            name
            description
            email
            address
            source
            industry
            jobTitle
            status
            id
            phone
          }
          orderId
          order {
            orderNumber
            orderDate
            dueDate
            reminderCount
            reminderDate
            totalAmount
            note
            state
            paymentMethod
            discountType
            discountPercent
            discount
            id
            createdAt
            updatedAt
            deletedAt
          }
          customerId
          customer {
            intro
            name {
              firstName
              lastName
            }
            emails {
              primaryEmail
              additionalEmails
            }
            phones {
              primaryPhoneNumber
              primaryPhoneCountryCode
              primaryPhoneCallingCode
              additionalPhones
            }
            city
            avatarUrl
            jobTitle
            xLink {
              primaryLinkLabel
              primaryLinkUrl
              secondaryLinks
            }
          }
          city
          avatarUrl
          jobTitle
          xLink {
            primaryLinkLabel
            primaryLinkUrl
            secondaryLinks
          }
        }
      }
    }
  }
`;
