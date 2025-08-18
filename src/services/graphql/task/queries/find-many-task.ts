import { gql } from '@apollo/client';

export const GET_MANY_TASK = gql`
query findManyTasks($filter: TaskFilterInput, $orderBy: [TaskOrderByInput], $lastCursor: String, $limit: Int) {
  tasks(filter: $filter, orderBy: $orderBy, first: $limit, after: $lastCursor) {
    edges {
      node {
        __typename
        assignee {
          __typename
          avatarUrl
          colorScheme
          createdAt
          dateFormat
          deletedAt
          id
          locale
          name {
            firstName
            lastName
            __typename
          }
          position
          teamId
          timeFormat
          timeZone
          updatedAt
          userEmail
          userId
        }
        body
        bodyV2 {
          blocknote
          markdown
          __typename
        }
        createdAt
        createdBy {
          source
          workspaceMemberId
          name
          context
          __typename
        }
        deletedAt
        dueAt
        id
        modelId
        note
        position
        priority
        status
        taskTargets {
          edges {
            node {
              __typename
              company {
                __typename
                accountOwnerId
                address {
                  addressStreet1
                  addressStreet2
                  addressCity
                  addressState
                  addressCountry
                  addressPostcode
                  addressLat
                  addressLng
                  __typename
                }
                annualRecurringRevenue {
                  amountMicros
                  currencyCode
                  __typename
                }
                createdAt
                createdBy {
                  source
                  workspaceMemberId
                  name
                  context
                  __typename
                }
                deletedAt
                domainName {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
                employees
                id
                idealCustomerProfile
                introVideo {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
                linkedinLink {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
                name
                position
                tagline
                updatedAt
                visaSponsorship
                workPolicy
                xLink {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
              }
              companyId
              createdAt
              deletedAt
              id
              opportunity {
                __typename
                amount {
                  amountMicros
                  currencyCode
                  __typename
                }
                closeDate
                companyId
                createdAt
                createdBy {
                  source
                  workspaceMemberId
                  name
                  context
                  __typename
                }
                deletedAt
                id
                name
                pointOfContactId
                pointOfLeadId
                position
                stage
                updatedAt
              }
              opportunityId
              person {
                __typename
                avatarUrl
                birthday
                city
                companyId
                createdAt
                createdBy {
                  source
                  workspaceMemberId
                  name
                  context
                  __typename
                }
                deletedAt
                emails {
                  primaryEmail
                  additionalEmails
                  __typename
                }
                id
                interactionScore
                intro
                jobTitle
                lastInteractionAt
                linkedinLink {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
                name {
                  firstName
                  lastName
                  __typename
                }
                performanceRating
                phones {
                  primaryPhoneNumber
                  primaryPhoneCountryCode
                  primaryPhoneCallingCode
                  additionalPhones
                  __typename
                }
                position
                state
                updatedAt
                whatsapp {
                  primaryPhoneNumber
                  primaryPhoneCountryCode
                  primaryPhoneCallingCode
                  additionalPhones
                  __typename
                }
                workPreference
                xLink {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
              }
              personId
              pet {
                __typename
                age
                averageCostOfKibblePerMonth {
                  amountMicros
                  currencyCode
                  __typename
                }
                bio
                birthday
                comments
                createdAt
                createdBy {
                  source
                  workspaceMemberId
                  name
                  context
                  __typename
                }
                deletedAt
                extraData
                id
                interestingFacts
                isGoodWithKids
                location {
                  addressStreet1
                  addressStreet2
                  addressCity
                  addressState
                  addressCountry
                  addressPostcode
                  addressLat
                  addressLng
                  __typename
                }
                makesOwnerThinkOf {
                  firstName
                  lastName
                  __typename
                }
                name
                pictures {
                  primaryLinkUrl
                  primaryLinkLabel
                  secondaryLinks
                  __typename
                }
                position
                soundSwag
                species
                traits
                updatedAt
                vetEmail {
                  primaryEmail
                  additionalEmails
                  __typename
                }
                vetPhone {
                  primaryPhoneNumber
                  primaryPhoneCountryCode
                  primaryPhoneCallingCode
                  additionalPhones
                  __typename
                }
              }
              petId
              surveyResult {
                __typename
                averageEstimatedNumberOfAtomsInTheUniverse
                comments
                createdAt
                createdBy {
                  source
                  workspaceMemberId
                  name
                  context
                  __typename
                }
                deletedAt
                id
                name
                participants
                percentageOfCompletion
                position
                score
                shortNotes
                updatedAt
              }
              surveyResultId
              task {
                __typename
                assigneeId
                body
                bodyV2 {
                  blocknote
                  markdown
                  __typename
                }
                createdAt
                createdBy {
                  source
                  workspaceMemberId
                  name
                  context
                  __typename
                }
                customerId
                deletedAt
                dueAt
                employeeId
                id
                leadId
                modelId
                note
                orderId
                position
                priority
                status
                title
                type
                updatedAt
              }
              taskId
              updatedAt
            }
            __typename
          }
          __typename
        }
        title
        type
        updatedAt
      }
      cursor
      __typename
    }
    pageInfo {
      hasNextPage
      hasPreviousPage
      startCursor
      endCursor
      __typename
    }
    totalCount
    __typename
  }
}`;
