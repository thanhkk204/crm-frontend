import { gql } from '@apollo/client';

export const TOP_PERFORMERS_QUERY = gql`
  query DashboardTopPerformers {
  performance {
    topEmployees {
            firstName
            lastName
            revenue
            rate
            deal
            fullName
    }
    topProducts {
        id
        name
        category
        revenue
        rate
        deal
    }
}}
`;
