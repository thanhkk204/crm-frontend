import {
  analysisMetrics,
  categoryAnalysis,
  customerTypeDistribution,
  remarketingData,
  scoreBreakdowns,
  statusDistribution,
} from '@/configs/fake-data/customers-metrics-data';
import { useMemo } from 'react';

export const useCustomerAnalytics = () => {
  const metrics = useMemo(() => analysisMetrics, []);

  const statusData = useMemo(() => statusDistribution, []);

  const typeData = useMemo(() => customerTypeDistribution, []);

  const scores = useMemo(() => scoreBreakdowns, []);

  const categories = useMemo(() => categoryAnalysis, []);

  const remarketing = useMemo(() => remarketingData, []);

  // Calculate derived analytics
  const totalCustomers = useMemo(() => {
    return statusData.items.reduce((sum, item) => sum + item.value, 0);
  }, [statusData]);

  const totalRevenue = useMemo(() => {
    // Extract numeric value from the revenue string
    const revenueString = metrics.find(m => m.title === 'Tổng doanh thu')?.value || '0';
    const numericValue = revenueString.replace(/\D/g, '');
    return Number.parseInt(numericValue, 10);
  }, [metrics]);

  const averageRevenuePerCustomer = useMemo(() => {
    return totalCustomers > 0 ? Math.round(totalRevenue / totalCustomers) : 0;
  }, [totalRevenue, totalCustomers]);

  const highRiskCustomers = useMemo(() => {
    return statusData.items.find(item => item.label === 'Có nguy cơ')?.value || 0;
  }, [statusData]);

  return {
    metrics,
    statusData,
    typeData,
    scores,
    categories,
    remarketing,
    // Derived data
    totalCustomers,
    totalRevenue,
    averageRevenuePerCustomer,
    highRiskCustomers,
  };
};
