import { gql } from '@apollo/client';

export const GET_HOT_LEADS = gql`
  query GetHotLeads {
    getHotLeads {
      id
      firstName
      lastName
      priority
      status
      leadScore
      createdAt
      expectedValue
      assignedAt
      source
      phone
      email
    }
  }
`;
