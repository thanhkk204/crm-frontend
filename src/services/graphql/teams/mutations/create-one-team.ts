import { gql } from '@apollo/client';

export const CREATE_ONE_TEAM = gql`
  mutation CreateOneTeam($input: CreateTeamInput!) {
    _createOneTeam(input: $input)
  }
`;
