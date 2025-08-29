import { gql } from '@apollo/client';

export const CONVERSION_FUNNEL_QUERY = gql`
  query DashboardFunnel {
  leadAnalytic {
    conversionFunnel {
            status
            label
            count
            total
            percentage
            dropPercent
    }
    sourceAnalytics {

            source
            label
            count
            total
            percentage
    }
}}
`;
