'use client';
import type { CustomerTableActions } from '@/configs/columns/customer-table-columns';
import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import type { IOptionSelect } from '@/types/fields';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { ColumnToggleDropdown } from '@/components/customers/column-toggle-dropdown';
import CustomerDetailModal from '@/components/customers/customer-detail-modal';
import TitleWithDescription from '@/components/design/title-with-description';
import { ModalCustomer } from '@/components/modal/customers/modal-customer';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import { createCustomerTableColumns } from '@/configs/columns/customer-table-columns';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { CustomerBehaviorType, PersonState, useFindManyProductQuery } from '@/generated/graphql';
import { useCustomerData } from '@/hooks/customers/use-customer-data';
import { useCustomerFilters } from '@/hooks/customers/use-customer-filters';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { GET_CUSTOMERS_TIER_CONFIG } from '@/services/graphql/customers/queries/get-customers-tier-config';
import { CoreObjectNameSingular } from '@/types/graphql';

import { useMutation, useQuery } from '@apollo/client';
import { format as formatDate } from 'date-fns';
import { debounce } from 'lodash-es';
import { Loader2 } from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

// Filter options data
const sortOptions: IOptionSelect[] = [
  { label: 'Tên A-Z', value: 'name_asc' },
  { label: 'Tên Z-A', value: 'name_desc' },
  { label: 'Tương tác gần nhất', value: 'last_desc' },
  { label: 'Tương tác lâu nhất', value: 'last_asc' },
  { label: 'Giá trị cao nhất', value: 'value_desc' },
  { label: 'Giá trị thấp nhất', value: 'value_asc' },
  { label: 'Ngày tạo mới nhất', value: 'created_desc' },
  { label: 'Ngày tạo cũ nhất', value: 'created_asc' },
];

const statusOptions: IOptionSelect[] = [
  { label: 'Tất cả trạng thái', value: '' },
  { label: 'Đang hoạt động', value: PersonState.ACTIVE },
  { label: 'Không hoạt động', value: PersonState.INACTIVE },
  { label: 'Rủi ro', value: PersonState.RISK },
  { label: 'Tạm khóa', value: PersonState.SUSPENDED },
  { label: 'VIP', value: PersonState.VIP },
];

// Tier options will be fetched via GraphQL (see useQuery below)

const behaviorOptions: IOptionSelect[] = [
  { label: 'Tất cả hành vi', value: '' },
  { label: 'Khách hàng mới', value: CustomerBehaviorType.NEW_CUSTOMER },
  { label: 'Khách hàng trung thành', value: CustomerBehaviorType.RETAINED_CUSTOMER },
  { label: 'Khách hàng phát triển', value: CustomerBehaviorType.GROWING_CUSTOMER },
  { label: 'Khách hàng quay lại', value: CustomerBehaviorType.RETURNING_CUSTOMER },
  { label: 'Khách hàng rời bỏ', value: CustomerBehaviorType.CHURNED_CUSTOMER },
];

export const CustomerListTab = ({ refreshTrigger }: { refreshTrigger?: number }) => {
  const { filters, updateFilter } = useCustomerFilters();
  const { customers, loading, error, totalCount, fetchCustomers } = useCustomerData(filters);
  const [searchInput, setSearchInput] = useState(filters.search);

  // Column visibility state
  const [visibleColumns, setVisibleColumns] = useState({
    customer: true,
    phone: true,
    company: true,
    tier: true,
    behavior: true,
    status: true,
    revenue: true,
    lastOrder: true,
    lifetime: true,
    actions: true, // Always visible
  });

  // Column data for toggle dropdown
  const columnData = useMemo(() => [
    { id: 'customer', label: 'Khách hàng', visible: visibleColumns.customer },
    { id: 'phone', label: 'Điện thoại', visible: visibleColumns.phone },
    { id: 'company', label: 'Công ty', visible: visibleColumns.company },
    { id: 'tier', label: 'Hạng', visible: visibleColumns.tier },
    { id: 'behavior', label: 'Hành vi', visible: visibleColumns.behavior },
    { id: 'status', label: 'Trạng thái', visible: visibleColumns.status },
    { id: 'revenue', label: 'Doanh thu', visible: visibleColumns.revenue },
    { id: 'lastOrder', label: 'Đơn hàng cuối', visible: visibleColumns.lastOrder },
    { id: 'lifetime', label: 'Thời gian KH', visible: visibleColumns.lifetime },
  ], [visibleColumns]);

  // Column toggle handler
  const handleToggleColumn = useCallback((columnId: string, visible: boolean) => {
    setVisibleColumns(prev => ({
      ...prev,
      [columnId]: visible,
    }));
  }, []);

  // Modal state
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerDisplayData | undefined>();
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [customerToEdit, setCustomerToEdit] = useState<CustomerDisplayData | undefined>();

  // Delete functionality
  const { showConfirmModal } = useConfirmModal();
  const { deleteOneRecordMutation } = useDeleteOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Person,
  });
  // Load products for product filter
  const { data: productsData, loading: loadingProducts, refetch: refetchProducts } = useFindManyProductQuery({
    variables: { productFilterInput: {} },
  });

  const productOptions = useMemo(
    () => (productsData?._findManyProduct ?? []).map(p => ({ label: p.name, value: p.id })),
    [productsData],
  );

  const [mutateDeleteRecord] = useMutation(deleteOneRecordMutation);

  // Load tier configs and map to options (dynamic tier filter)
  const { data: tierData } = useQuery(GET_CUSTOMERS_TIER_CONFIG, {
    variables: { filter: {} },
  });

  const tierOptions: IOptionSelect[] = useMemo(() => {
    const items = (tierData?.getCustomerTierConfigs ?? []).map((t: any) => ({ label: t.name, value: t.displayName || t.name }));
    return [{ label: 'Tất cả hạng', value: '' }, ...items];
  }, [tierData]);

  // Fetch data when component mounts
  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  // Refresh when refreshTrigger changes (from parent component after creating customer)
  useEffect(() => {
    if (refreshTrigger && refreshTrigger > 0) {
      fetchCustomers();
    }
  }, [refreshTrigger, fetchCustomers]);

  // Debounced search to avoid multiple API calls
  const debouncedSearch = useMemo(
    () => debounce((value: string) => {
      // Update global filters and fetch, but keep input responsive via local state
      updateFilter('search', value);
      updateFilter('page', 1);
      fetchCustomers({ search: value, page: 1 });
    }, 400),
    [fetchCustomers, updateFilter],
  );

  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  // Action handlers
  const handleViewCustomer = useCallback((customer: CustomerDisplayData) => {
    setSelectedCustomer(customer);
    setIsDetailModalOpen(true);
  }, []);

  const handleEditCustomer = useCallback((customer: CustomerDisplayData) => {
    setCustomerToEdit(customer);
    setIsEditModalOpen(true);
  }, []);

  const handleDeleteCustomer = useCallback((customer: CustomerDisplayData) => {
    const customerName = `${customer.firstName || ''} ${customer.lastName || ''}`.trim() || 'khách hàng này';

    showConfirmModal({
      title: 'Xác nhận xóa khách hàng',
      body: `Bạn có chắc chắn muốn xóa ${customerName}? Hành động này không thể hoàn tác.`,
      onSubmit(stopFetching) {
        mutateDeleteRecord({
          variables: {
            idToDelete: customer.id,
          },
        }).then(() => {
          toast.success('Xóa khách hàng thành công');
          fetchCustomers(); // Refresh data
          stopFetching();
        }).catch((error) => {
          toast.error('Có lỗi xảy ra khi xóa khách hàng');
          console.error('Delete customer error:', error);
          stopFetching();
        });
      },
    });
  }, [showConfirmModal, mutateDeleteRecord, fetchCustomers]);

  const handleViewOrders = useCallback((customer: CustomerDisplayData) => {
    // TODO: Implement view orders functionality
    console.warn('customer', customer);
  }, []);

  // Handle callbacks for modal actions
  const handleEditSuccess = useCallback(() => {
    fetchCustomers(); // Refresh data after edit
    setIsEditModalOpen(false);
    setCustomerToEdit(undefined);
  }, [fetchCustomers]);

  const handleEditClose = useCallback(() => {
    setIsEditModalOpen(false);
    setCustomerToEdit(undefined);
  }, []);

  // Table actions
  const tableActions: CustomerTableActions = useMemo(() => ({
    onView: handleViewCustomer,
    onEdit: handleEditCustomer,
    onDelete: handleDeleteCustomer,
  }), [handleViewCustomer, handleEditCustomer, handleDeleteCustomer]);

  // Create columns with actions and filter by visibility
  const customerTableColumns = useMemo(() => {
    const allColumns = createCustomerTableColumns(tableActions);
    return allColumns.filter((column) => {
      // Always show actions column
      if (column.key === 'actions') {
        return true;
      }

      // Filter based on visibility state
      return visibleColumns[column.key as keyof typeof visibleColumns];
    });
  }, [tableActions, visibleColumns]);

  // Refetch when other filters change (except search handled by debounce)
  useEffect(() => {
    fetchCustomers({
      sortBy: filters.sortBy,
      status: filters.status,
      tier: filters.tier,
      product: filters.product,
      page: filters.page,
      limit: filters.limit,
    });
  }, [filters.sortBy, filters.status, filters.tier, filters.product, filters.page, filters.limit, fetchCustomers]);

  // Handle retry
  const handleRetry = useCallback(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const [showAdvanced, setShowAdvanced] = useState(false);

  // Local state for advanced filters (panel-controlled)
  const [localMinValue, setLocalMinValue] = useState(filters.minOrderValue);
  const [localMaxValue, setLocalMaxValue] = useState(filters.maxOrderValue);
  const [localLastAfter, setLocalLastAfter] = useState<Date | undefined>(() => (filters.lastOrderAfter ? new Date(filters.lastOrderAfter) : undefined));
  const [localLastBefore, setLocalLastBefore] = useState<Date | undefined>(() => (filters.lastOrderBefore ? new Date(filters.lastOrderBefore) : undefined));

  // UI-only fields (not wired to API yet)
  const [localNoInteractFrom, setLocalNoInteractFrom] = useState('');
  const [localNoInteractTo, setLocalNoInteractTo] = useState('');
  const [localEngagementFrom, setLocalEngagementFrom] = useState('');
  const [localEngagementTo, setLocalEngagementTo] = useState('');
  const [localChurnRiskFrom, setLocalChurnRiskFrom] = useState('');
  const [localChurnRiskTo, setLocalChurnRiskTo] = useState('');
  const [localUpsellFrom, setLocalUpsellFrom] = useState('');
  const [localUpsellTo, setLocalUpsellTo] = useState('');

  const [localAvgOrderFrom, setLocalAvgOrderFrom] = useState('');
  const [localAvgOrderTo, setLocalAvgOrderTo] = useState('');
  const [localDealsCountFrom, setLocalDealsCountFrom] = useState('');
  const [localDealsCountTo, setLocalDealsCountTo] = useState('');

  const [localJoinedAfter, setLocalJoinedAfter] = useState<Date | undefined>();
  const [localJoinedBefore, setLocalJoinedBefore] = useState<Date | undefined>();

  const [localVip, setLocalVip] = useState(false);
  const [localRisk, setLocalRisk] = useState(false);
  const [localRemarketing, setLocalRemarketing] = useState(false);
  const [localUpcoming, setLocalUpcoming] = useState(false);

  const applyAdvancedFilters = useCallback(() => {
    updateFilter('minOrderValue', localMinValue || '');
    updateFilter('maxOrderValue', localMaxValue || '');
    updateFilter('lastOrderAfter', localLastAfter ? localLastAfter.toISOString() : '');
    updateFilter('lastOrderBefore', localLastBefore ? localLastBefore.toISOString() : '');

    // Reset page and fetch
    updateFilter('page', 1);
    fetchCustomers({
      minOrderValue: localMinValue,
      maxOrderValue: localMaxValue,
      lastOrderAfter: localLastAfter ? localLastAfter.toISOString() : '',
      lastOrderBefore: localLastBefore ? localLastBefore.toISOString() : '',
      page: 1,
    });
  }, [localMinValue, localMaxValue, localLastAfter, localLastBefore, fetchCustomers, updateFilter]);

  // Derived chips for active advanced filters
  const advancedChips = useMemo(() => {
    const chips: string[] = [];
    if (filters.minOrderValue || filters.maxOrderValue) {
      const min = filters.minOrderValue ? Number(filters.minOrderValue).toLocaleString('vi-VN') : '';
      const max = filters.maxOrderValue ? Number(filters.maxOrderValue).toLocaleString('vi-VN') : '';
      if (min && max) {
        chips.push(`Tổng giá trị: ₫${min}–₫${max}`);
      } else if (min) {
        chips.push(`Tổng giá trị: từ ₫${min}`);
      } else if (max) {
        chips.push(`Tổng giá trị: đến ₫${max}`);
      }
    }
    if (filters.lastOrderAfter || filters.lastOrderBefore) {
      const fmt = (iso: string) => formatDate(new Date(iso), 'dd/MM/yyyy');
      const after = filters.lastOrderAfter ? fmt(filters.lastOrderAfter) : '';
      const before = filters.lastOrderBefore ? fmt(filters.lastOrderBefore) : '';
      if (after && before) {
        chips.push(`Đơn cuối: ${after} – ${before}`);
      } else if (after) {
        chips.push(`Đơn cuối: sau ${after}`);
      } else if (before) {
        chips.push(`Đơn cuối: trước ${before}`);
      }
    }
    return chips;
  }, [filters.minOrderValue, filters.maxOrderValue, filters.lastOrderAfter, filters.lastOrderBefore]);

  return (
    <div className="mt-5 space-y-5">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <Button variant="outline" onClick={() => setShowAdvanced(s => !s)} className="shrink-0">
          Bộ lọc nâng cao
        </Button>
        <div className="flex items-center gap-2 overflow-x-auto min-w-0 flex-1">
          {advancedChips.map(label => (
            <span key={label} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              {label}
            </span>
          ))}
        </div>
      </div>

      {showAdvanced && (
        <Card className="rounded-lg p-3 sm:p-4 lg:p-5 space-y-5 sm:space-y-6">
          {/* Hành vi khách hàng */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-gray-100 text-lg">⚡</span>
              Hành vi khách hàng
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Ngày không tương tác</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localNoInteractFrom} onChange={e => setLocalNoInteractFrom(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localNoInteractTo} onChange={e => setLocalNoInteractTo(e.target.value)} />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Điểm tương tác (0-100)</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localEngagementFrom} onChange={e => setLocalEngagementFrom(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localEngagementTo} onChange={e => setLocalEngagementTo(e.target.value)} />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Rủi ro rời bỏ (%)</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localChurnRiskFrom} onChange={e => setLocalChurnRiskFrom(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localChurnRiskTo} onChange={e => setLocalChurnRiskTo(e.target.value)} />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Điểm upsell (0-100)</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localUpsellFrom} onChange={e => setLocalUpsellFrom(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localUpsellTo} onChange={e => setLocalUpsellTo(e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          {/* Thông tin tài chính */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-gray-100 text-lg">$</span>
              Thông tin tài chính
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Tổng giá trị (VND)</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localMinValue} onChange={e => setLocalMinValue(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localMaxValue} onChange={e => setLocalMaxValue(e.target.value)} />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Giá trị đơn hàng TB</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localAvgOrderFrom} onChange={e => setLocalAvgOrderFrom(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localAvgOrderTo} onChange={e => setLocalAvgOrderTo(e.target.value)} />
                </div>
              </div>
              <div className="space-y-1">
                <span className="text-sm text-gray-700 font-medium">Số lượng deals</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Từ" value={localDealsCountFrom} onChange={e => setLocalDealsCountFrom(e.target.value)} />
                  <InputField className="h-10 text-[15px] md:text-base" placeholder="Đến" value={localDealsCountTo} onChange={e => setLocalDealsCountTo(e.target.value)} />
                </div>
              </div>
            </div>
          </div>

          {/* Bộ lọc thời gian */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-gray-100">🗓️</span>
              Bộ lọc thời gian
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 min-w-0">
              <DatePickerV2Field label="Ngày tham gia - Từ" labelProps={{ className: 'text-sm font-medium text-gray-700' }} selected={localJoinedAfter} onSelect={date => setLocalJoinedAfter(date || undefined)} hiddenTime buttonClassName="h-10 text-[15px] md:text-base" />
              <DatePickerV2Field label="Ngày tham gia - Đến" labelProps={{ className: 'text-sm font-medium text-gray-700' }} selected={localJoinedBefore} onSelect={date => setLocalJoinedBefore(date || undefined)} placeholder="Đến" hiddenTime buttonClassName="h-10 text-[15px] md:text-base" />
              <DatePickerV2Field label="Ngày mua hàng cuối - Từ" labelProps={{ className: 'text-sm font-medium text-gray-700' }} selected={localLastAfter} onSelect={date => setLocalLastAfter(date || undefined)} hiddenTime buttonClassName="h-10 text-[15px] md:text-base" />
              <DatePickerV2Field label="Ngày mua hàng cuối - Đến" labelProps={{ className: 'text-sm font-medium text-gray-700' }} selected={localLastBefore} onSelect={date => setLocalLastBefore(date || undefined)} hiddenTime buttonClassName="h-10 text-[15px] md:text-base" />
            </div>
          </div>

          {/* Phân khúc đặc biệt */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-lg font-semibold text-gray-800">
              <span className="inline-flex w-8 h-8 items-center justify-center rounded-full bg-gray-100 text-lg">🏷️</span>
              Phân khúc đặc biệt
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-800">
              <label className="flex items-center gap-2">
                <Checkbox checked={localVip} onClick={() => setLocalVip(v => !v)} className="h-5 w-5" />
                {' '}
                Khách VIP
              </label>
              <label className="flex items-center gap-2">
                <Checkbox checked={localRisk} onClick={() => setLocalRisk(v => !v)} className="h-5 w-5" />
                {' '}
                Có nguy cơ rời bỏ
              </label>
              <label className="flex items-center gap-2">
                <Checkbox checked={localRemarketing} onClick={() => setLocalRemarketing(v => !v)} className="h-5 w-5" />
                {' '}
                Cần remarketing
              </label>
              <label className="flex items-center gap-2">
                <Checkbox checked={localUpcoming} onClick={() => setLocalUpcoming(v => !v)} className="h-5 w-5" />
                {' '}
                Có sự kiện sắp tới
              </label>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
            <Button
              variant="outline"
              onClick={() => {
                // Reset local inputs (UI-only)
                setLocalNoInteractFrom('');
                setLocalNoInteractTo('');
                setLocalEngagementFrom('');
                setLocalEngagementTo('');
                setLocalChurnRiskFrom('');
                setLocalChurnRiskTo('');
                setLocalUpsellFrom('');
                setLocalUpsellTo('');
                setLocalAvgOrderFrom('');
                setLocalAvgOrderTo('');
                setLocalDealsCountFrom('');
                setLocalDealsCountTo('');
                setLocalJoinedAfter(undefined);
                setLocalJoinedBefore(undefined);
                setLocalVip(false);
                setLocalRisk(false);
                setLocalRemarketing(false);
                setLocalUpcoming(false);

                // Reset the original applied advanced filters
                setLocalMinValue('');
                setLocalMaxValue('');
                setLocalLastAfter(undefined);
                setLocalLastBefore(undefined);

                updateFilter('minOrderValue', '');
                updateFilter('maxOrderValue', '');
                updateFilter('lastOrderAfter', '');
                updateFilter('lastOrderBefore', '');
                updateFilter('page', 1);

                fetchCustomers({
                  minOrderValue: '',
                  maxOrderValue: '',
                  lastOrderAfter: '',
                  lastOrderBefore: '',
                  page: 1,
                });
              }}
            >
              Xóa
            </Button>
            <Button onClick={applyAdvancedFilters}>Áp dụng</Button>
          </div>
        </Card>
      )}

      <Card className="rounded-lg p-4 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <TitleWithDescription
            title={`Danh sách khách hàng (${totalCount || 0})`}
            headingLevel="h3"
            classNameHeader="[&>h3]:text-base [&>h3]:mb-0"
            className="mb-0"
          />
          <React.Suspense fallback={<div className="h-9 w-32 bg-gray-100 rounded animate-pulse" />}>
            <ColumnToggleDropdown
              columns={columnData}
              onToggleColumn={handleToggleColumn}
            />
          </React.Suspense>
        </div>

        <div className="space-y-4">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-3">
            <InputFilter
              classWapper="w-full col-span-1"
              placeholder="Tìm kiếm khách hàng"
              value={searchInput}
              onChange={(e) => {
                const value = e.target.value;
                setSearchInput(value);
                debouncedSearch(value);
              }}
            />
            <SelectField
              classWapper="w-full"
              options={sortOptions}
              placeholder="Sắp xếp theo tên"
              selected={filters.sortBy}
              onChangeSelected={value => updateFilter('sortBy', value as string)}
            />
            <SelectField
              classWapper="w-full"
              options={statusOptions}
              placeholder="Tất cả trạng thái"
              selected={filters.status}
              onChangeSelected={value => updateFilter('status', value as string)}
            />
            <SelectField
              classWapper="w-full"
              options={tierOptions}
              placeholder="Tất cả hạng"
              selected={filters.tier}
              onChangeSelected={value => updateFilter('tier', value as string)}
            />
            <SelectField
              classWapper="w-full"
              options={productOptions}
              placeholder="Tất cả sản phẩm"
              selected={filters.product}
              onChangeSelected={value => updateFilter('product', value as string)}
              buttonProps={{ disabled: loadingProducts }}
              handleFilter={(v) => {
                const term = (v || '').trim();
                // Refetch with name ilike when searching within the dropdown
                refetchProducts({ productFilterInput: term ? { name: { ilike: term } as any } : {} as any });
              }}
            />
            <SelectField
              classWapper="w-full"
              options={behaviorOptions}
              placeholder="Tất cả hành vi"
              selected={filters.behavior}
              onChangeSelected={value => updateFilter('behavior', value as string)}
            />
          </div>

          {/* Loading State */}
          {loading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin" />
              <span className="ml-2 text-gray-600">Đang tải dữ liệu...</span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 font-medium">Lỗi khi tải dữ liệu</p>
              <p className="text-red-600 text-sm mt-1">{error.message}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-3"
                onClick={handleRetry}
              >
                Thử lại
              </Button>
            </div>
          )}

          {/* Table */}
          {!loading && !error && (
            <ReactTableGridCustom
              columns={customerTableColumns}
              data={customers}
              total={totalCount}
              page={filters.page}
              limit={filters.limit}
              onChange={(page: number) => updateFilter('page', page)}
              rowKeyGetter="id"
            />
          )}
        </div>
      </Card>

      {/* Customer Detail Modal */}
      <CustomerDetailModal
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
        customer={selectedCustomer}
        onEdit={handleEditCustomer}
        onDelete={handleDeleteCustomer}
        onViewOrders={handleViewOrders}
      />

      {/* Customer Edit Modal */}
      <ModalCustomer
        open={isEditModalOpen}
        onClose={handleEditClose}
        onSuccess={handleEditSuccess}
        customer={customerToEdit}
        isEdit={true}
      />
    </div>
  );
};
