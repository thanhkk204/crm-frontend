// Export individual components for potential reuse
export { ActiveFiltersDisplay } from './components/active-filters-display';
export { AdvancedFilters } from './components/advanced-filters';

export { BasicFilters } from './components/basic-filters';

export { CustomerTable } from './components/customer-table';
export { CustomerTableHeader } from './components/customer-table-header';
export { FilterChips } from './components/filter-chips';
// Export constants
export * from './constants/filter-options';
export { CustomerAITab } from './customer-ai-tab';
export { CustomerAnalysisTab } from './customer-analysis-tab';

// Tab components exports
export { useAdvancedFilters } from './hooks/use-advanced-filters';
// Export custom hooks
export { useColumnVisibility } from './hooks/use-column-visibility';
export { useCustomerModal } from './hooks/use-customer-modal';
export { useDebouncedSearch } from './hooks/use-debounced-search';
export { useExportData } from './hooks/use-export-data';

export { useFilterEffects } from './hooks/use-filter-effects';

// Export types
export type * from './types/customer-list-types';
