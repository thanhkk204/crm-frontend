import { gql } from '@apollo/client';

export const UPDATE_ONE_TEAM = gql`
  mutation UpdateOneTeam($input: UpdateTeamInput!, $updateOneTeamId: String!) {
    _updateOneTeam(input: $input, id: $updateOneTeamId)
  }
`;
