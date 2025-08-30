import { gql } from '@apollo/client';

export const ADD_PACKAGE = gql`
  mutation CreateOnePackage($input: CreateOnePackageDto!) {
    createOnePackage(input: $input)
  }
`;
