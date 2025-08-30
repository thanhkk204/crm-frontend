import type { KpiCategory, KpiHistory } from '@/generated/graphql';
import type {
  KpiHistoryItem,
  KpiNode,
  KpiOverviewData,
  KpiReportData,
  TransformedKpiData,
  TransformedKpiHistoryData,
} from '@/types/kpi';
import { KpiType } from '@/generated/graphql';
import {
  getKpiStatusLabel,
  getKpiTypeCategoryBg,
  KPI_CATEGORY_LABELS,
} from './kpi-enum-mappings';

/**
 * Format currency value for display
 */
export const formatCurrencyValue = (
  value: number | null | undefined,
  unit: string | null | undefined,
): string => {
  if (value === null || value === undefined) {
    return 'N/A';
  }

  if (unit === 'VND' || unit === '₫') {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      minimumFractionDigits: 0,
    }).format(value);
  }

  if (unit === '%') {
    return `${value}%`;
  }

  // For other units or no unit, just format the number
  return (
    new Intl.NumberFormat('vi-VN').format(value) + (unit ? ` ${unit}` : '')
  );
};

/**
 * Format date for display
 */
export const formatDate = (dateString: string | null | undefined): string => {
  if (!dateString) {
    return 'N/A';
  }

  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(date);
  } catch {
    return 'N/A';
  }
};

/**
 * Get person's full name
 */
export const getPersonFullName = (
  person:
    | { name: { firstName?: string | null; lastName?: string | null } }
    | null
    | undefined,
): string => {
  if (!person) {
    return 'Chưa phân công';
  }

  const firstName = person.name.firstName || '';
  const lastName = person.name.lastName || '';

  if (!firstName && !lastName) {
    return 'Chưa phân công';
  }

  return `${lastName} ${firstName}`.trim();
};

/**
 * Get trend type based on progress
 */
export const getTrendType = (
  progress: number | null | undefined,
): 'up' | 'neutral' | 'down' => {
  if (progress === null || progress === undefined) {
    return 'neutral';
  }

  if (progress >= 90) {
    return 'up';
  } else if (progress >= 70) {
    return 'neutral';
  } else {
    return 'down';
  }
};

/**
 * Transform a single KPI node to UI data structure
 */
export const transformKpiNode = (
  kpiNode: KpiNode,
): TransformedKpiData | null => {
  if (!kpiNode) {
    return null;
  }

  const progress = kpiNode.completionPercentage || 0;
  const currentValue = formatCurrencyValue(kpiNode.currentValue, kpiNode.unit);
  const targetValue = formatCurrencyValue(kpiNode.targetValue, kpiNode.unit);
  const responsible = getPersonFullName(kpiNode.personInCharge);

  // Ensure type is properly mapped
  let kpiType: KpiType;
  const rawType = kpiNode.type;

  // Map string values from backend to enum
  switch (rawType) {
    case 'REVENUE':
      kpiType = KpiType.REVENUE;
      break;
    case 'LEAD':
      kpiType = KpiType.LEAD;
      break;
    case 'OPERATING_COST':
      kpiType = KpiType.OPERATING_COST;
      break;
    case 'CONVERSION_RATE':
      kpiType = KpiType.CONVERSION_RATE;
      break;
    default:
      console.warn('Unknown KPI type received from backend:', rawType);
      kpiType = KpiType.REVENUE; // fallback
  }

  return {
    id: kpiNode.id || '',
    title: kpiNode.name || 'Không có tên',
    category: kpiNode.category
      ? KPI_CATEGORY_LABELS[kpiNode.category as KpiCategory]
      : 'Chưa phân loại',
    description: kpiNode.description || 'Không có mô tả',
    current: currentValue,
    target: targetValue,
    responsible,
    progress,
    trendIcon: getTrendType(progress),
    categoryBg: getKpiTypeCategoryBg(kpiType),
    status: kpiNode.status!,
    priority: kpiNode.priority!,
    type: kpiType,
    unit: kpiNode.unit || '',
    startDate: formatDate(kpiNode.startDate),
    endDate: formatDate(kpiNode.endDate),
    lastUpdated: formatDate(kpiNode.lastUpdatedAt),
    notes: kpiNode.notes || '',
    personInChargeId: kpiNode.personInChargeId || '',
    rawData: kpiNode,
  };
};

/**
 * Transform KPI nodes array to UI data structure
 */
export const transformKpiNodes = (
  kpiNodes: (KpiNode | null | undefined)[],
): TransformedKpiData[] => {
  return kpiNodes
    .map(node => (node ? transformKpiNode(node) : null))
    .filter((item): item is TransformedKpiData => item !== null);
};

/**
 * Transform KPI data for history view
 */
export const transformKpiHistory = (
  kpiData: TransformedKpiData[],
): TransformedKpiHistoryData[] => {
  // Group KPIs by category for history view
  const groupedByCategory = kpiData.reduce(
    (acc, kpi) => {
      const category = kpi.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(kpi);
      return acc;
    },
    {} as Record<string, TransformedKpiData[]>,
  );

  return Object.entries(groupedByCategory).map(([category, kpis]) => ({
    title: kpis[0]?.title || 'Không có tên',
    category,
    items: kpis.map(kpi => ({
      value: kpi.current,
      target: kpi.target,
      description: `${kpi.description} - ${getKpiStatusLabel(kpi.status)}`,
      cycle: `${kpi.startDate} - ${kpi.endDate}`,
      progress: kpi.progress,
      date: kpi.lastUpdated,
      responsible: kpi.responsible,
    })),
  }));
};

/**
 * Transform KPI data for overview cards
 */
export const transformKpiOverview = (
  kpiData: TransformedKpiData[],
): KpiOverviewData[] => {
  // Take top performing KPIs for overview
  return kpiData
    .sort((a, b) => b.progress - a.progress)
    .slice(0, 6)
    .map(kpi => ({
      title: kpi.title,
      category: kpi.category,
      value: kpi.current,
      target: kpi.target,
      progress: kpi.progress,
      icon: kpi.trendIcon,
      categoryBg: kpi.categoryBg,
      trend: kpi.progress >= 90 ? 'up' : kpi.progress >= 70 ? 'stable' : 'down',
      trendIcon: kpi.trendIcon,
      unit: kpi.unit,
      type: kpi.type,
      responsible: kpi.responsible,
      status: kpi.status,
    }));
};

/**
 * Transform KPI data for report analytics
 */
export const transformKpiReport = (
  kpiData: TransformedKpiData[],
): KpiReportData => {
  const totalKpis = kpiData.length;
  const completedKpis = kpiData.filter(kpi => kpi.progress >= 100).length;
  const averageProgress
    = totalKpis > 0
      ? Math.round(
          kpiData.reduce((sum, kpi) => sum + kpi.progress, 0) / totalKpis,
        )
      : 0;
  const onTrackKpis = kpiData.filter(kpi => kpi.progress >= 80).length;

  // Group by category for performance analysis
  const categoryStats = kpiData.reduce(
    (acc, kpi) => {
      const category = kpi.category;
      if (!acc[category]) {
        acc[category] = {
          kpis: [],
          totalProgress: 0,
          categoryBg: kpi.categoryBg,
        };
      }
      acc[category].kpis.push(kpi);
      acc[category].totalProgress += kpi.progress;
      return acc;
    },
    {} as Record<
      string,
      { kpis: TransformedKpiData[]; totalProgress: number; categoryBg: string }
    >,
  );

  const performanceByCategory = Object.entries(categoryStats).map(
    ([category, stats]) => ({
      category,
      kpiCount: stats.kpis.length,
      progress: Math.round(stats.totalProgress / stats.kpis.length),
      categoryBg: stats.categoryBg,
    }),
  );

  // Get top and under performers
  const sortedKpis = [...kpiData].sort((a, b) => b.progress - a.progress);
  const topPerformers = sortedKpis.slice(0, 3).map(kpi => ({
    title: kpi.title,
    progress: kpi.progress,
  }));

  const underPerformers = sortedKpis
    .slice(-3)
    .reverse()
    .map(kpi => ({
      title: kpi.title,
      progress: kpi.progress,
    }));

  return {
    performanceOverview: [
      {
        label: 'Tỷ lệ đạt mục tiêu',
        value: `${Math.round((completedKpis / totalKpis) * 100)}%`,
        color: 'text-green-600',
      },
      {
        label: 'Điểm trung bình',
        value: `${averageProgress}%`,
        color: 'text-slate-900',
      },
      {
        label: 'Xu hướng tăng trưởng',
        value: `${onTrackKpis}/${totalKpis}`,
        color: 'text-green-600',
      },
    ],
    performanceByCategory,
    detailedAnalysis: {
      topPerformers,
      underPerformers,
      trends: performanceByCategory.map(cat => ({
        category: cat.category,
        trend:
          cat.progress >= 90
            ? 'improving'
            : cat.progress >= 70
              ? 'stable'
              : 'declining',
        changePercent: cat.progress,
      })),
    },
  };
};

/**
 * Transform KPI histories from backend to UI format
 */
export const transformKpiHistories = (
  histories: KpiHistory[] | undefined | null,
): KpiHistoryItem[] => {
  if (!histories || histories.length === 0) {
    return [];
  }

  return histories
    .filter((history): history is NonNullable<KpiHistory> => history != null)
    .map((history): KpiHistoryItem => {
      // Get action display text in Vietnamese
      const getActionDisplayText = (
        action: string | null | undefined,
      ): string => {
        switch (action) {
          case 'CREATED':
            return 'Tạo KPI mới';
          case 'UPDATED':
            return 'Cập nhật KPI';
          case 'DELETED':
            return 'Xóa KPI';
          default:
            return 'Thao tác không xác định';
        }
      };

      // Format values for display with meaningful interpretation
      const formatHistoryValue = (value: any): string => {
        if (!value) {
          return '';
        }

        // Handle different data types
        if (typeof value === 'object') {
          // If it's an object, try to extract meaningful information
          if ('currentValue' in value && value.currentValue !== undefined) {
            return formatCurrencyValue(value.currentValue, value.unit);
          }
          if ('targetValue' in value && value.targetValue !== undefined) {
            return formatCurrencyValue(value.targetValue, value.unit);
          }
          if ('status' in value && value.status !== undefined) {
            return getKpiStatusLabel(value.status);
          }
          if ('priority' in value && value.priority !== undefined) {
            return value.priority === 'HIGH'
              ? 'Cao'
              : value.priority === 'MEDIUM'
                ? 'Trung bình'
                : 'Thấp';
          }
          if ('name' in value && value.name !== undefined) {
            return value.name;
          }
          if ('description' in value && value.description !== undefined) {
            return value.description;
          }
          if (
            'completionPercentage' in value
            && value.completionPercentage !== undefined
          ) {
            return `${value.completionPercentage}%`;
          }

          // For other objects, show a more readable format
          const keys = Object.keys(value);
          if (keys.length === 1 && keys[0]) {
            const key = keys[0];
            return String(value[key]);
          }

          // Show key-value pairs for small objects
          if (keys.length <= 3) {
            return keys.map(key => `${key}: ${value[key]}`).join(', ');
          }

          // For complex objects, show a summary
          return `Đối tượng (${keys.length} thuộc tính)`;
        }

        // Handle primitive values
        if (typeof value === 'number') {
          return value.toString();
        }

        if (typeof value === 'boolean') {
          return value ? 'Có' : 'Không';
        }

        return String(value);
      };

      return {
        id: history.id || '',
        action: getActionDisplayText(history.action),
        oldValue: formatHistoryValue(history.oldValue),
        newValue: formatHistoryValue(history.newValue),
        changedBy:
          typeof history.changedBy === 'string'
            ? history.changedBy
            : history.changedBy?.name
              ? `${history.changedBy.name.firstName} ${history.changedBy.name.lastName}`
              : 'System',
        changeReason: history.changeReason || 'Không có lý do',
        date: formatDate(history.createdAt),
        autoGenerated: history.autoGenerated || false,
      };
    })
    .sort((a, b) => {
      // Sort by date descending (newest first)
      if (!a.date || !b.date) {
        return 0;
      }
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
};
