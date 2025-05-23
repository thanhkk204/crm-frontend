import { gql } from '@apollo/client';

export const PEOPLE_QUERY_FRAGMENT = gql`
  fragment PeopleQueryFragment on Person {
    id
    name {
      firstName
      lastName
    }
    city
    phones {
      primaryPhoneNumber
      primaryPhoneCountryCode
      primaryPhoneCallingCode
      additionalPhones
    }
    emails {
      primaryEmail
      additionalEmails
    }
    createdBy {
      name
      context
    }
    # type {
    #   name
    #   color
    # }
    # source
    createdAt
  }
`;
