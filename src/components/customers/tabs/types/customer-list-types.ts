import type { RefObject } from 'react';
import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import type { CustomerFilters } from '@/hooks/customers/use-customer-filters';
import type { ExcelColumn } from '@/utils/exportToExcel';

export type CustomerListTabProps = {
  refreshTrigger?: number;
  exportDataRef?: RefObject<{
    customers: any[];
    columns: ExcelColumn[];
  } | null>;
  onDataLoaded?: (totalCount: number) => void;
  filters: CustomerFilters;
  updateFilter: (key: keyof CustomerFilters, value: string | number) => void;
};

export type ColumnVisibility = {
  customer: boolean;
  phone: boolean;
  company: boolean;
  tier: boolean;
  behavior: boolean;
  status: boolean;
  revenue: boolean;
  lastOrder: boolean;
  lifetime: boolean;
  actions: boolean;
};

export type ColumnData = {
  id: string;
  label: string;
  visible: boolean;
};

export type CustomerTableActionsProps = {
  onView: (customer: CustomerDisplayData) => void;
  onCall: (phone: string) => void;
  onMail: (email: string) => void;
};

export type AdvancedFiltersState = {
  // Financial filters
  minOrderValue: string;
  maxOrderValue: string;
  avgOrderFrom: string;
  avgOrderTo: string;
  dealsCountFrom: string;
  dealsCountTo: string;

  // Date filters
  joinedAfter?: Date;
  joinedBefore?: Date;
  lastOrderAfter?: Date;
  lastOrderBefore?: Date;

  // Behavior filters
  noInteractFrom: string;
  noInteractTo: string;
  engagementFrom: string;
  engagementTo: string;
  churnRiskFrom: string;
  churnRiskTo: string;
  upsellFrom: string;
  upsellTo: string;

  // Special segments
  vip: boolean;
  risk: boolean;
  remarketing: boolean;
  upcoming: boolean;
};

export type FilterChip = {
  label: string;
  value: string;
};
