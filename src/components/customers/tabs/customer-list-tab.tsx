'use client';
// Import types and constants
import type { CustomerListTabProps } from './types/customer-list-types';
import React, { useCallback, useMemo } from 'react';
import CustomerDetailModal from '@/components/customers/customer-detail-modal';
import { AdvancedFilters } from '@/components/customers/tabs';
import { Card } from '@/components/shadcn-ui/card';
import { useFindManyProductQuery } from '@/generated/graphql';
import { useCustomerData } from '@/hooks/customers/use-customer-data';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
// Import refactored components
import { ActiveFiltersDisplay } from './components/active-filters-display';
import { BasicFilters } from './components/basic-filters';
import { CustomerTable } from './components/customer-table';

import { CustomerTableHeader } from './components/customer-table-header';
import { FilterChips } from './components/filter-chips';
import { statusOptions } from './constants/filter-options';
import { useAdvancedFilters } from './hooks/use-advanced-filters';
// Import custom hooks
import { useColumnVisibility } from './hooks/use-column-visibility';
import { useCustomerModal } from './hooks/use-customer-modal';

import { useDebouncedSearch } from './hooks/use-debounced-search';
import { useExportData } from './hooks/use-export-data';
import { useFilterEffects } from './hooks/use-filter-effects';

export const CustomerListTab: React.FC<CustomerListTabProps> = ({
  refreshTrigger,
  exportDataRef,
  onDataLoaded,
  filters,
  updateFilter,
}) => {
  // Data fetching
  const { customers, loading, error, totalCount, fetchCustomers }
    = useCustomerData(filters);

  // const { result, handleScrollBottom, handleFilter, configSearch, refetch, loading } = useScrollTable({
  //     callApi: useFindManyTasksQuery,
  //     defaultLimit: 40,
  //     initVariables: {
  //       orderBy: {
  //         createdAt: OrderByDirection.DescNullsFirst,
  //       },
  //     },
  //   });

  // Custom hooks for different concerns
  const { visibleColumns, columnData, handleToggleColumn }
    = useColumnVisibility();
  const {
    selectedCustomer,
    isDetailModalOpen,
    setIsDetailModalOpen,
    handleViewCustomer,
    handleCallCustomer,
    handleMailCustomer,
  } = useCustomerModal();

  // Search management with debouncing
  const { searchInput, handleSearchChange, resetSearch } = useDebouncedSearch(
    filters.search,
    updateFilter,
    fetchCustomers,
  );

  // Advanced filters management
  const {
    showAdvanced,
    setShowAdvanced,
    localFilters,
    updateLocalFilter,
    applyAdvancedFilters,
    resetAdvancedFilters,
    advancedChips,
  } = useAdvancedFilters(filters, updateFilter, fetchCustomers);

  // Export data management
  useExportData(customers, exportDataRef);

  // Filter effects management
  useFilterEffects(
    filters,
    fetchCustomers,
    refreshTrigger,
    onDataLoaded,
    totalCount,
    loading,
    error,
  );

  // Load products for product filter
  const {
    data: productsData,
    loading: loadingProducts,
    refetch: refetchProducts,
  } = useFindManyProductQuery({
    variables: { productFilterInput: {} },
  });

  const productOptions = useMemo(
    () =>
      (productsData?._findManyProduct ?? []).map(p => ({
        label: p.name,
        value: p.id,
      })),
    [productsData],
  );

  // Load tier configs using useFindManyRecords
  const { data: tierData } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.CustomerTierConfigs,
    filter: {},
    limit: 100,
  });

  const tierOptions = useMemo(() => {
    const edges = tierData?.customerTierConfigs?.edges ?? [];
    const items = edges
      .map((edge: any) => edge?.node)
      .filter(Boolean)
      .map((t: any) => ({
        label: t.displayName || t.name,
        value: t.id, // Use id for filtering
      }));
    return [{ label: 'Tất cả hạng', value: '' }, ...items];
  }, [tierData]);

  // Table actions
  const tableActions = useMemo(
    () => ({
      onView: handleViewCustomer,
      onCall: handleCallCustomer,
      onMail: handleMailCustomer,
    }),
    [handleViewCustomer, handleCallCustomer, handleMailCustomer],
  );

  // Event handlers

  const handleFilterChange = useCallback(
    (key: keyof typeof filters, value: string) => {
      updateFilter(key, value);
    },
    [updateFilter],
  );

  const handleProductFilter = useCallback(
    (term: string) => {
      refetchProducts({
        productFilterInput: term
          ? { name: { ilike: term } as any }
          : ({} as any),
      });
    },
    [refetchProducts],
  );

  const handleResetFilters = useCallback(() => {
    updateFilter('search', '');
    updateFilter('tier', '');
    updateFilter('status', '');
    updateFilter('behavior', '');
    updateFilter('product', '');
    updateFilter('minOrderValue', '');
    updateFilter('maxOrderValue', '');
    updateFilter('lastOrderAfter', '');
    updateFilter('lastOrderBefore', '');
    updateFilter('page', 1);
    resetSearch();
    resetAdvancedFilters();
  }, [updateFilter, resetSearch, resetAdvancedFilters]);

  const handleRetry = useCallback(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handlePageChange = useCallback(
    (page: number) => {
      updateFilter('page', page);
    },
    [updateFilter],
  );

  return (
    <div className="mt-5 space-y-5">
      {/* Active Filters Display */}
      <ActiveFiltersDisplay
        filters={filters}
        totalCount={totalCount}
        tierOptions={tierOptions}
        statusOptions={statusOptions}
        // behaviorOptions={behaviorOptions}
        productOptions={productOptions}
        onResetFilters={handleResetFilters}
      />

      {/* Filter Chips */}
      <FilterChips
        chips={advancedChips}
        showAdvanced={showAdvanced}
        onToggleAdvanced={() => setShowAdvanced(s => !s)}
      />

      {/* Advanced Filters */}
      <AdvancedFilters
        show={showAdvanced}
        filters={localFilters}
        onUpdateFilter={updateLocalFilter}
        onApply={applyAdvancedFilters}
        onReset={resetAdvancedFilters}
      />

      {/* Main Content Card */}
      <Card className="rounded-lg p-4 space-y-5">
        <CustomerTableHeader
          totalCount={totalCount}
          customersCount={customers.length}
        />

        <div className="space-y-4">
          <BasicFilters
            filters={filters}
            searchInput={searchInput}
            tierOptions={tierOptions}
            productOptions={productOptions}
            loadingProducts={loadingProducts}
            onSearchChange={handleSearchChange}
            onFilterChange={handleFilterChange}
            onProductFilter={handleProductFilter}
            columnData={columnData}
            onToggleColumn={handleToggleColumn}
          />

          <CustomerTable
            customers={customers}
            totalCount={totalCount}
            loading={loading}
            error={error}
            filters={filters}
            visibleColumns={visibleColumns}
            tableActions={tableActions}
            onPageChange={handlePageChange}
            onRetry={handleRetry}
          />
        </div>
      </Card>

      {/* Customer Detail Modal */}
      <CustomerDetailModal
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        customer={selectedCustomer}
      />
    </div>
  );
};
