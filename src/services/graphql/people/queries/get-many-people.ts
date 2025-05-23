import { gql } from '@apollo/client';
import { PEOPLE_QUERY_FRAGMENT } from '../fragments/people-query-fragment';

export const GET_MANY_PEOPLE = gql`
  query FindManyPeople(
    $filter: PersonFilterInput
    $orderBy: [PersonOrderByInput]
    $lastCursor: String
    $limit: Int
  ) {
    people(
      filter: $filter
      orderBy: $orderBy
      first: $limit
      after: $lastCursor
    ) {
      edges {
        node {
          ...PeopleQueryFragment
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
  ${PEOPLE_QUERY_FRAGMENT}
`;
