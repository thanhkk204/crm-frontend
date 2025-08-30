import { gql } from '@apollo/client';

export const FETCH_REPORT_LEAD_SOURCE = gql`
  query FetchLeadSourceReport($range: DateRangeDto!) {
    fetchLeadSourceReport(range: $range) {
      source
      count
      revenue
    }
  }
`;
