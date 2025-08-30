import { gql } from '@apollo/client';

export const DELETE_DEPARTMENT = gql`
  mutation _deleteOneDepartment($deleteOneDepartmentId: String!) {
    _deleteOneDepartment(id: $deleteOneDepartmentId)
  }
`;
