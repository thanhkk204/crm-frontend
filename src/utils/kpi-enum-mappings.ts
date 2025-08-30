import {
  KpiCategory,
  KpiPriority,
  KpiPriorityEnum,
  KpiStatusEnum,
  KpiSubjectType,
  KpiSubjectTypeEnum,
  KpiType,
} from '@/generated/graphql';

// KPI Type mappings
export const KPI_TYPE_LABELS: Record<KpiType, string> = {
  [KpiType.REVENUE]: 'Doanh thu',
  [KpiType.LEAD]: 'Leads',
  [KpiType.OPERATING_COST]: 'Chi phí vận hành',
  [KpiType.CONVERSION_RATE]: 'Tỷ lệ chuyển đổi',
};

// KPI Type category backgrounds
export const KPI_TYPE_CATEGORY_BG: Record<KpiType, string> = {
  [KpiType.REVENUE]: 'bg-blue-100 text-blue-800',
  [KpiType.LEAD]: 'bg-green-100 text-green-800',
  [KpiType.OPERATING_COST]: 'bg-red-100 text-red-800',
  [KpiType.CONVERSION_RATE]: 'bg-orange-100 text-orange-800',
};

// KPI Category mappings
export const KPI_CATEGORY_LABELS: Record<KpiCategory, string> = {
  [KpiCategory.SALES]: 'Bán hàng',
  [KpiCategory.MARKETING]: 'Marketing',
  [KpiCategory.FINANCE]: 'Tài chính',
  [KpiCategory.OPERATIONS]: 'Vận hành',
};

// KPI Status mappings
export const KPI_STATUS_LABELS: Record<KpiStatusEnum, string> = {
  [KpiStatusEnum.DRAFT]: 'Bản nháp',
  [KpiStatusEnum.ACTIVE]: 'Đang hoạt động',
  [KpiStatusEnum.COMPLETED]: 'Hoàn thành',
  [KpiStatusEnum.CANCELLED]: 'Đã hủy',
  [KpiStatusEnum.OVERDUE]: 'Quá hạn',
};

// KPI Status colors
export const KPI_STATUS_COLORS: Record<KpiStatusEnum, string> = {
  [KpiStatusEnum.DRAFT]: 'text-gray-600',
  [KpiStatusEnum.ACTIVE]: 'text-green-600',
  [KpiStatusEnum.COMPLETED]: 'text-blue-600',
  [KpiStatusEnum.CANCELLED]: 'text-red-600',
  [KpiStatusEnum.OVERDUE]: 'text-orange-600',
};

// KPI Priority mappings
export const KPI_PRIORITY_LABELS: Record<KpiPriorityEnum, string> = {
  [KpiPriorityEnum.LOW]: 'Thấp',
  [KpiPriorityEnum.MEDIUM]: 'Trung bình',
  [KpiPriorityEnum.HIGH]: 'Cao',
  [KpiPriorityEnum.CRITICAL]: 'Quan trọng',
};

// KPI Priority colors
export const KPI_PRIORITY_COLORS: Record<KpiPriorityEnum, string> = {
  [KpiPriorityEnum.LOW]: 'text-gray-600',
  [KpiPriorityEnum.MEDIUM]: 'text-yellow-600',
  [KpiPriorityEnum.HIGH]: 'text-orange-600',
  [KpiPriorityEnum.CRITICAL]: 'text-red-600',
};

// KPI Subject Type mappings
export const KPI_SUBJECT_TYPE_LABELS: Record<KpiSubjectTypeEnum, string> = {
  [KpiSubjectTypeEnum.EMPLOYEE]: 'Nhân viên',
  [KpiSubjectTypeEnum.DEPARTMENT]: 'Phòng ban',
  [KpiSubjectTypeEnum.TEAM]: 'Nhóm',
};

// Alternative mapping for KpiSubjectType (non-Enum version)
export const KPI_SUBJECT_TYPE_LABELS_ALT: Record<KpiSubjectType, string> = {
  [KpiSubjectType.EMPLOYEE]: 'Nhân viên',
  [KpiSubjectType.DEPARTMENT]: 'Phòng ban',
  [KpiSubjectType.TEAM]: 'Nhóm',
};

// Alternative mapping for KpiPriority (non-Enum version)
export const KPI_PRIORITY_LABELS_ALT: Record<KpiPriority, string> = {
  [KpiPriority.LOW]: 'Thấp',
  [KpiPriority.MEDIUM]: 'Trung bình',
  [KpiPriority.HIGH]: 'Cao',
  [KpiPriority.CRITICAL]: 'Quan trọng',
};

// Utility functions
export const getKpiTypeLabel = (type: KpiType | null | undefined): string => {
  if (!type) {
    return 'Không xác định';
  }
  return KPI_TYPE_LABELS[type] || 'Không xác định';
};

export const getKpiTypeCategoryBg = (
  type: KpiType | null | undefined,
): string => {
  if (!type) {
    return 'bg-gray-100 text-gray-800';
  }
  return KPI_TYPE_CATEGORY_BG[type] || 'bg-gray-100 text-gray-800';
};

export const getKpiStatusLabel = (
  status: KpiStatusEnum | null | undefined,
): string => {
  if (!status) {
    return 'Không xác định';
  }
  return KPI_STATUS_LABELS[status] || 'Không xác định';
};

export const getKpiStatusColor = (
  status: KpiStatusEnum | null | undefined,
): string => {
  if (!status) {
    return 'text-gray-600';
  }
  return KPI_STATUS_COLORS[status] || 'text-gray-600';
};

export const getKpiPriorityLabel = (
  priority: KpiPriorityEnum | null | undefined,
): string => {
  if (!priority) {
    return 'Không xác định';
  }
  return KPI_PRIORITY_LABELS[priority] || 'Không xác định';
};

export const getKpiPriorityColor = (
  priority: KpiPriorityEnum | null | undefined,
): string => {
  if (!priority) {
    return 'text-gray-600';
  }
  return KPI_PRIORITY_COLORS[priority] || 'text-gray-600';
};

export const getKpiSubjectTypeLabel = (
  subjectType: KpiSubjectTypeEnum | null | undefined,
): string => {
  if (!subjectType) {
    return 'Không xác định';
  }
  return KPI_SUBJECT_TYPE_LABELS[subjectType] || 'Không xác định';
};

// Get all available filter options
export const getKpiFilterOptions = () => {
  return {
    categories: Object.values(KPI_TYPE_LABELS),
    statuses: Object.values(KPI_STATUS_LABELS),
    priorities: Object.values(KPI_PRIORITY_LABELS),
  };
};
