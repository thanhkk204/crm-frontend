import { gql } from '@apollo/client';

export const GET_CUSTOMERS_STAT = gql`
query GetCustomersStats {
  getCustomersStats {
    tierClassification {
      name
      level
      totalCustomers
      growthPercentage
    }
    overview {
      totalCustomers {
        total
        growthPercentage
      }
      totalRevenue {
        total
        growthPercentage
      }
      averageRevenue {
        total
        growthPercentage
      }
      retentionRate {
        total
        growthPercentage
      }
    }
    behaviorDistribution {
      name
      behaviorType
      totalCustomers
      percentage
    }
    tierDistribution {
      name
      level
      totalCustomers
      percentage
    }
  }
}`;
