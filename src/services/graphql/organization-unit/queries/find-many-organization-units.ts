import { gql } from '@apollo/client';

export const GET_ORGANIZATION_UNITS = gql`
  query OrganizationUnitsList(
    $page: Int!
    $limit: Int!
    $filters: OrganizationUnitFilters
  ) {
    organizationUnitsList(page: $page, limit: $limit, filters: $filters) {
      organizationUnits {
        id
        name
        code
        type
        description
        isActive
        position
        parentId
        headCount
        establishedAt
        # email: Field "email" of type "Emails" must have a selection of subfields. Did you mean "email { ... }"?
        # additionalEmails: Cannot query field "additionalEmails" on type "OrganizationUnit".
        # phone: Field "phone" of type "Phones" must have a selection of subfields. Did you mean "phone { ... }"?
        # phoneCountryCode: Cannot query field "phoneCountryCode" on type "OrganizationUnit".
        # phoneCallingCode: Cannot query field "phoneCallingCode" on type "OrganizationUnit".
        # additionalPhones: Cannot query field "additionalPhones" on type "OrganizationUnit".
        # website: Field "website" of type "Links" must have a selection of subfields. Did you mean "website { ... }"?
        # budget: Field "budget" of type "Currency" must have a selection of subfields. Did you mean "budget { ... }"?
        createdAt
        updatedAt
      }
      total
    }
  }
`;

export const ORGANIZATION_UNIT_QUERY_NAME = 'OrganizationUnitsList';
