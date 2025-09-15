'use client';

import type { EmployeeListFilters } from '@/hooks/employees/use-employees-list';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { Label } from '@/components/shadcn-ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { EmployeeStatusEnum, EmploymentTypeEnum } from '@/generated/graphql';
import { useDepartmentsForEmployee } from '@/hooks/employees/use-departments-for-employee';
import { IconFilter, IconX } from '@tabler/icons-react';
import { useState } from 'react';

type EmployeeFiltersProps = {
  filters: EmployeeListFilters;
  searchText: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (key: keyof EmployeeListFilters, value: any) => void;
  onClearFilters: () => void;
  loading?: boolean;
};

const EmployeeFilters = ({
  filters,
  searchText,
  onSearchChange,
  onFilterChange,
  onClearFilters,
  loading = false,
}: EmployeeFiltersProps) => {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Get real department data from backend
  const {
    departmentOptions: realDepartmentOptions,
    loading: _departmentsLoading,
  } = useDepartmentsForEmployee();

  // Filter options using enums
  const statusOptions = [
    { value: '', label: 'Tất cả trạng thái' },
    { value: EmployeeStatusEnum.ACTIVE, label: 'Hoạt động' },
    { value: EmployeeStatusEnum.INACTIVE, label: 'Không hoạt động' },
    { value: EmployeeStatusEnum.ON_LEAVE, label: 'Nghỉ phép' },
    { value: EmployeeStatusEnum.TERMINATED, label: 'Đã nghỉ việc' },
  ];

  const employmentTypeOptions = [
    { value: '', label: 'Tất cả loại hợp đồng' },
    { value: EmploymentTypeEnum.FULL_TIME, label: 'Toàn thời gian' },
    { value: EmploymentTypeEnum.PART_TIME, label: 'Bán thời gian' },
    { value: EmploymentTypeEnum.CONTRACT, label: 'Hợp đồng' },
    { value: EmploymentTypeEnum.INTERN, label: 'Thực tập' },
    { value: EmploymentTypeEnum.FREELANCE, label: 'Freelance' },
    { value: EmploymentTypeEnum.CONSULTANT, label: 'Tư vấn' },
  ];

  // Transform real department options for filter dropdown
  const departmentOptions = [
    { value: '', label: 'Tất cả phòng ban' },
    ...realDepartmentOptions.slice(1).map((dept: any) => ({
      value: dept.value,
      label: dept.label,
    })),
  ];

  // Count active filters
  const activeFiltersCount = Object.values(filters).filter(
    value => value !== undefined && value !== null && value !== '',
  ).length;

  const hasActiveFilters = activeFiltersCount > 0 || searchText.trim() !== '';

  return (
    <div className="space-y-4">
      {/* Basic Search and Filter Toggle */}
      <div className="flex items-center gap-3">
        <InputFilter
          placeholder="Tìm kiếm nhân viên..."
          className="bg-white"
          classWapper="flex-1"
          value={searchText}
          onChangeValue={onSearchChange}
          disabled={loading}
        />

        <Popover
          open={showAdvancedFilters}
          onOpenChange={setShowAdvancedFilters}
        >
          <PopoverTrigger asChild>
            <Button variant="outline" className="relative">
              <IconFilter size={18} />
              Bộ lọc
              {activeFiltersCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-80 p-4" align="end">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Bộ lọc nâng cao</h4>
                {hasActiveFilters && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClearFilters}
                    className="text-xs"
                  >
                    <IconX size={14} />
                    Xóa tất cả
                  </Button>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">
                    Trạng thái
                  </Label>
                  <SelectField
                    options={statusOptions}
                    placeholder="Chọn trạng thái"
                    selected={filters.status || ''}
                    onChangeSelected={value =>
                      onFilterChange('status', value)}
                    disabled={loading}
                  />
                </div>

                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">
                    Phòng ban
                  </Label>
                  <SelectField
                    options={departmentOptions}
                    placeholder="Chọn phòng ban"
                    selected={filters.departmentId || ''}
                    onChangeSelected={value =>
                      onFilterChange('departmentId', value)}
                    disabled={loading}
                  />
                </div>

                <div>
                  <Label className="text-xs font-medium text-gray-700 mb-1 block">
                    Loại hợp đồng
                  </Label>
                  <SelectField
                    options={employmentTypeOptions}
                    placeholder="Chọn loại hợp đồng"
                    selected={filters.employmentType || ''}
                    onChangeSelected={value =>
                      onFilterChange('employmentType', value)}
                    disabled={loading}
                  />
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <Card className="p-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-medium text-gray-600">
              Bộ lọc đang áp dụng:
            </span>

            {searchText.trim() && (
              <div className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Tìm kiếm: "
                  {searchText}
                  "
                </span>
                <Button
                  onClick={() => onSearchChange('')}
                  className="hover:bg-blue-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {filters.status && (
              <div className="flex items-center gap-1 bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Trạng thái:
                  {
                    statusOptions.find(opt => opt.value === filters.status)
                      ?.label
                  }
                </span>
                <Button
                  onClick={() => onFilterChange('status', '')}
                  className="hover:bg-green-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {filters.departmentId && (
              <div className="flex items-center gap-1 bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Phòng ban:
                  {
                    departmentOptions.find(
                      opt => opt.value === filters.departmentId,
                    )?.label
                  }
                </span>
                <Button
                  onClick={() => onFilterChange('departmentId', '')}
                  className="hover:bg-purple-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {filters.employmentType && (
              <div className="flex items-center gap-1 bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Hợp đồng:
                  {
                    employmentTypeOptions.find(
                      opt => opt.value === filters.employmentType,
                    )?.label
                  }
                </span>
                <Button
                  onClick={() => onFilterChange('employmentType', '')}
                  className="hover:bg-orange-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {filters.phone && (
              <div className="flex items-center gap-1 bg-teal-100 text-teal-800 px-2 py-1 rounded-full text-xs">
                <span>
                  SĐT:
                  {filters.phone}
                </span>
                <Button
                  onClick={() => onFilterChange('phone', '')}
                  className="hover:bg-teal-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {filters.jobTitle && (
              <div className="flex items-center gap-1 bg-cyan-100 text-cyan-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Chức danh:
                  {filters.jobTitle}
                </span>
                <Button
                  onClick={() => onFilterChange('jobTitle', '')}
                  className="hover:bg-cyan-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {(filters.salaryMin || filters.salaryMax) && (
              <div className="flex items-center gap-1 bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Lương:
                  {' '}
                  {filters.salaryMin
                    ? `${filters.salaryMin.toLocaleString()}`
                    : '0'}
                  {' '}
                  -
                  {' '}
                  {filters.salaryMax
                    ? `${filters.salaryMax.toLocaleString()}`
                    : '∞'}
                  {' '}
                  VND
                </span>
                <Button
                  onClick={() => {
                    onFilterChange('salaryMin', undefined);
                    onFilterChange('salaryMax', undefined);
                  }}
                  className="hover:bg-emerald-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            {(filters.performanceMin || filters.performanceMax) && (
              <div className="flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">
                <span>
                  Hiệu suất:
                  {' '}
                  {filters.performanceMin || 0}
                  % -
                  {' '}
                  {filters.performanceMax || 100}
                  %
                </span>
                <Button
                  onClick={() => {
                    onFilterChange('performanceMin', undefined);
                    onFilterChange('performanceMax', undefined);
                  }}
                  className="hover:bg-yellow-200 rounded-full p-0.5"
                >
                  <IconX size={12} />
                </Button>
              </div>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              Xóa tất cả
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};

export default EmployeeFilters;
