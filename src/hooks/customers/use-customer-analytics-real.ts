import { useGetCustomerStatsTierQuery } from '@/generated/graphql';
import {
  Activity,
  AlertTriangle,
  Award,
  CheckCircle,
  Pause,
  Shield,
  Star,
  TrendingUp,
  Users,
  XCircle,
} from 'lucide-react';
import { useMemo } from 'react';

// Type for CustomerTierSection component
type CustomerTierData = {
  title: string;
  count: number;
  growth: number;
  type: 'diamond' | 'gold' | 'silver' | 'bronze' | 'new' | 'return';
  tierName?: string; // Original tier name for filtering
};

export const useCustomerAnalyticsReal = () => {
  const { data, loading, error } = useGetCustomerStatsTierQuery();

  // Tổng khách hàng: tổng số khách hàng của tất cả tiers
  const metrics = useMemo(() => {
    if (!data?.getCustomerStatsTier?.tiers) {
      return [];
    }
    const totalCustomers = data.getCustomerStatsTier.tiers.reduce(
      (sum, t) => sum + (t.totalCustomers || 0),
      0,
    );
    const totalCustomersPrev = data.getCustomerStatsTier.tiers.reduce(
      (sum, t) => sum + (t.totalCustomersPrev || 0),
      0,
    );
    const growth
      = totalCustomersPrev === 0
        ? 0
        : ((totalCustomers - totalCustomersPrev) / totalCustomersPrev) * 100;
    return [
      {
        title: 'Tổng khách hàng',
        value: totalCustomers.toString(),
        change: `${growth >= 0 ? '+' : ''}${growth.toFixed(1)}%`,
        changeType: growth >= 0 ? 'increase' : 'decrease',
        period: 'so với kỳ trước',
        icon: Users,
        color: 'blue',
      },
    ];
  }, [data]);

  const statusData = useMemo(() => {
    if (!data?.getCustomerStatsTier?.behaviors) {
      return {
        title: 'Phân bố theo trạng thái',
        items: [],
      };
    }

    // Map behavior types to status items with appropriate icons and colors
    const behaviorTypeMap: Record<
      string,
      {
        color: 'green' | 'yellow' | 'blue' | 'red' | 'gray' | 'cyan' | 'orange';
        icon: any;
      }
    > = {
      ACTIVE: { color: 'green', icon: CheckCircle },
      AT_RISK: { color: 'yellow', icon: AlertTriangle },
      INACTIVE: { color: 'blue', icon: Pause },
      CHURNED: { color: 'red', icon: XCircle },
      DORMANT: { color: 'gray', icon: Activity },
      NEW: { color: 'cyan', icon: Star },
      POTENTIAL: { color: 'orange', icon: TrendingUp },
    };

    const items = data.getCustomerStatsTier.behaviors.map(behavior => ({
      label: behavior.name,
      value: behavior.totalCustomers,
      percentage: behavior.percentageChange, // Adjust if needed
      color: behaviorTypeMap[behavior.name?.toUpperCase()]?.color || 'gray',
      icon: behaviorTypeMap[behavior.name?.toUpperCase()]?.icon || Activity,
    }));

    return {
      title: 'Phân bố theo hành vi khách hàng',
      items,
    };
  }, [data]);

  const typeData = useMemo(() => {
    if (!data?.getCustomerStatsTier?.tiers) {
      return {
        title: 'Phân bố theo cấp độ khách hàng',
        items: [],
      };
    }

    // Map tier levels to appropriate icons and colors
    const tierLevelMap: Record<
      number,
      {
        color: 'green' | 'yellow' | 'blue' | 'red' | 'gray' | 'cyan' | 'orange';
        icon: any;
      }
    > = {
      1: { color: 'orange', icon: Award }, // Bronze
      2: { color: 'gray', icon: Shield }, // Silver
      3: { color: 'yellow', icon: Star }, // Gold
      4: { color: 'cyan', icon: Award }, // Diamond
      5: { color: 'blue', icon: Star }, // Platinum
    };

    const items = data.getCustomerStatsTier.tiers.map((tier, idx) => ({
      label: tier.name,
      value: tier.totalCustomers,
      percentage: tier.percentageChange, // Adjust if needed
      color: tierLevelMap[idx + 1]?.color || 'gray',
      icon: tierLevelMap[idx + 1]?.icon || Shield,
    }));

    return {
      title: 'Phân bố theo cấp độ khách hàng',
      items,
    };
  }, [data]);

  // Không còn categories vì API mới không cung cấp dữ liệu này
  const categories = useMemo(() => [], []);

  // Không còn remarketing vì API mới không cung cấp dữ liệu này
  const remarketing = useMemo(() => [], []);

  // Derived analytics from new API
  const totalCustomers = useMemo(() => {
    if (!data?.getCustomerStatsTier?.tiers) {
      return 0;
    }
    return data.getCustomerStatsTier.tiers.reduce(
      (sum, t) => sum + (t.totalCustomers || 0),
      0,
    );
  }, [data]);

  // Không còn totalRevenue, averageRevenuePerCustomer vì API mới không cung cấp
  const totalRevenue = 0;
  const averageRevenuePerCustomer = 0;

  // Số khách hàng có tăng trưởng âm (giảm) ở bất kỳ tier nào
  const highRiskCustomers = useMemo(() => {
    if (!data?.getCustomerStatsTier?.tiers) {
      return 0;
    }
    return data.getCustomerStatsTier.tiers
      .filter(t => t.percentageChange < 0)
      .reduce((sum, t) => sum + (t.totalCustomers || 0), 0);
  }, [data]);

  // Chuyển đổi dữ liệu tier sang CustomerTierData (dùng name và index làm type)
  const tierData = useMemo((): CustomerTierData[] => {
    if (!data?.getCustomerStatsTier?.tiers) {
      return [];
    }
    return data.getCustomerStatsTier.tiers.map((tier, idx) => ({
      // ...existing code...
      title: `Khách hàng ${tier.displayName || tier.name}`,
      count: tier.totalCustomers,
      growth: Math.round(tier.percentageChange),
      type: ['bronze', 'silver', 'gold', 'diamond', 'return'][
        idx
      ] as CustomerTierData['type'],
      tierName: tier.id, // Sử dụng id để lọc
    }));
  }, [data]);

  return {
    metrics,
    statusData,
    typeData,
    categories,
    remarketing,
    tierData,
    // Derived data
    totalCustomers,
    totalRevenue,
    averageRevenuePerCustomer,
    highRiskCustomers,
    // Loading and error states
    loading,
    error,
  };
};
