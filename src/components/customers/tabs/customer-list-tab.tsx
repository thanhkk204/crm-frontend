'use client';
import type { CustomerTableActions } from '@/configs/columns/customer-table-columns';
import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import type { IOptionSelect } from '@/types/fields';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import CustomerDetailModal from '@/components/customers/customer-detail-modal';
import TitleWithDescription from '@/components/design/title-with-description';
import { ModalCustomer } from '@/components/modal/customers/modal-customer';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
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

  // Create columns with actions
  const customerTableColumns = useMemo(() =>
    createCustomerTableColumns(tableActions), [tableActions]);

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
  const [localLastAfter, setLocalLastAfter] = useState<Date | undefined>(filters.lastOrderAfter ? new Date(filters.lastOrderAfter) : undefined);
  const [localLastBefore, setLocalLastBefore] = useState<Date | undefined>(filters.lastOrderBefore ? new Date(filters.lastOrderBefore) : undefined);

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
      <div className="flex items-center gap-3">
        <Button variant="outline" onClick={() => setShowAdvanced(s => !s)}>
          Bộ lọc nâng cao
        </Button>
        <div className="flex items-center gap-2 overflow-x-auto">
          {advancedChips.map((label, idx) => (
            <span key={`${label}-${idx}`} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
              {label}
            </span>
          ))}
        </div>
      </div>

      {showAdvanced && (
        <Card className="rounded-lg p-4 space-y-5">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <InputField
                label="Tổng giá trị (VND) từ"
                type="text"
                value={localMinValue}
                onChange={e => setLocalMinValue(e.target.value)}
                placeholder="Ví dụ: 100000"
              />
              <InputField
                label="Tổng giá trị (VND) đến"
                type="text"
                value={localMaxValue}
                onChange={e => setLocalMaxValue(e.target.value)}
                placeholder="Ví dụ: 500000"
              />
              <DatePickerV2Field
                label="Ngày mua hàng cuối - Từ"
                selected={localLastAfter}
                onSelect={date => setLocalLastAfter(date || undefined)}
                hiddenTime
              />
              <DatePickerV2Field
                label="Ngày mua hàng cuối - Đến"
                selected={localLastBefore}
                onSelect={date => setLocalLastBefore(date || undefined)}
                hiddenTime
              />
            </div>

            <div className="flex items-center justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  // Reset local inputs
                  setLocalMinValue('');
                  setLocalMaxValue('');
                  setLocalLastAfter(undefined);
                  setLocalLastBefore(undefined);

                  // Also clear applied advanced filters so chips disappear
                  updateFilter('minOrderValue', '');
                  updateFilter('maxOrderValue', '');
                  updateFilter('lastOrderAfter', '');
                  updateFilter('lastOrderBefore', '');
                  updateFilter('page', 1);

                  // Refresh list without advanced filters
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
          </div>
        </Card>
      )}

      <Card className="rounded-lg p-4 space-y-5">
        <TitleWithDescription
          title={`Danh sách khách hàng (${totalCount || 0})`}
          className="w-full flex items-center justify-between"
          headingLevel="h3"
          classNameHeader="[&>h3]:text-base"
        >
          <div className="flex items-center gap-5 [&>*]:w-44">
            <InputFilter
              placeholder="Tìm kiếm khách hàng"
              value={searchInput}
              onChange={(e) => {
                const value = e.target.value;
                setSearchInput(value);
                debouncedSearch(value);
              }}
            />
            <SelectField
              options={sortOptions}
              placeholder="Sắp xếp theo tên"
              selected={filters.sortBy}
              onChangeSelected={value => updateFilter('sortBy', value as string)}
            />
            <SelectField
              options={statusOptions}
              placeholder="Tất cả trạng thái"
              selected={filters.status}
              onChangeSelected={value => updateFilter('status', value as string)}
            />
            <SelectField
              options={tierOptions}
              placeholder="Tất cả hạng"
              selected={filters.tier}
              onChangeSelected={value => updateFilter('tier', value as string)}
            />
            <SelectField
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
              options={behaviorOptions}
              placeholder="Tất cả hành vi"
              selected={filters.behavior}
              onChangeSelected={value => updateFilter('behavior', value as string)}
            />
          </div>
        </TitleWithDescription>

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
