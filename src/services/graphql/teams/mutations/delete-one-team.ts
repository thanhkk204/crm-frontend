import { gql } from '@apollo/client';

export const DELETE_ONE_TEAM = gql`
  mutation DeleteTeam($deleteTeamId: UUID) {
    deleteTeam(id: $deleteTeamId) {
      name
      description
      status
      region
      memberCount
      location
      id
      createdAt
      updatedAt
      deletedAt
    }
  }
`;
