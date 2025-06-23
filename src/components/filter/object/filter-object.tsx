'use client';

import type { ApplyFilterPayload } from '@/contexts/apply-record-filter-provider';
import type { ObjectMetadataItem } from '@/types/graphql';
import { Button } from '@/components/shadcn-ui/button'; // Import Button
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import ApplyOneRecordFilterProvider from '@/contexts/apply-one-record-filter-provider';
import ApplyRecordFilterProvider from '@/contexts/apply-record-filter-provider';
import { useViews } from '@/contexts/views-provider';
import { IconArrowLeft, IconChevronDown, IconList, IconLock, IconPlus } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import MultipleFiltersDropdownContent from '../multiple-filters-dropdown-content';
import CreateViewForm from './create-view-form'; // Đổi tên từ CreateViewDialog
import ObjectFilterViews from './object-filter-views';
import ViewOptions from './view-options';

const FilterObject = ({ objectMetadataItem, totalCount }: { objectMetadataItem: ObjectMetadataItem; totalCount?: number }) => {
  const [applyRecordFilter, setApplyRecordFilter] = useState<ApplyFilterPayload>();
  const [showCreateView, setShowCreateView] = useState(false); // State để quản lý hiển thị form tạo view
  const newFields = useMemo(() => objectMetadataItem?.fields?.filter(field => !field?.isSystem && !field?.relationDefinition), [objectMetadataItem]);
  const { views } = useViews();

  // Lọc views dựa trên objectMetadataId của đối tượng hiện tại
  const filteredViews = useMemo(() => {
    if (!objectMetadataItem?.id) {
      return [];
    }
    return views.filter(view => view.objectMetadataId === objectMetadataItem.id);
  }, [views, objectMetadataItem]);

  return (
    <ApplyRecordFilterProvider
      applyRecordFilter={applyRecordFilter}
      setApplyRecordFilter={setApplyRecordFilter}
    >
      <div className="bg-white rounded-tl-xl rounded-tr-xl border border-b-0">
        <div className="flex items-center justify-between gap-5 h-10 px-1">
          <DropdownMenu onOpenChange={(open) => {
            if (!open) {
              setShowCreateView(false); // Reset trạng thái khi dropdown đóng
            }
          }}
          >
            <DropdownMenuTrigger asChild>
              <FilterDropdownButton>
                <IconList size={16} />
                All
                <div className="flex items-center gap-1 text-b3b3b3">
                  ·
                  {' '}
                  {totalCount ?? 0}
                  <IconChevronDown size={16} />
                </div>
              </FilterDropdownButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-52 p-0">
              {!showCreateView
                ? (
                    <>
                      {/* Mục "All" tĩnh */}
                      <DropdownMenuItem className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <IconList size={16} />
                          All
                        </div>
                        <IconLock size={16} className="text-gray-400" />
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {/* Danh sách views đã lọc */}
                      {filteredViews.map(view => (
                        <DropdownMenuItem key={view.id} className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            {/* Hiển thị icon và tên view */}
                            {/* Cần ánh xạ view.icon sang component Icon tương ứng */}
                            {/* Tạm thời dùng IconList */}
                            <IconList size={16} />
                            {view.name}
                          </div>
                          <ViewOptions />
                          {/* Có thể thêm icon khóa nếu view bị khóa */}
                          {/* {view.isLocked && <IconLock size={16} className="text-gray-400" />} */}
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuSeparator />
                      {/* Mục "Add view" */}
                      <DropdownMenuItem className="flex items-center gap-2" onSelect={e => e.preventDefault()} onClick={() => setShowCreateView(true)}>
                        <IconPlus size={16} />
                        Add view
                      </DropdownMenuItem>
                    </>
                  )
                : (
                    <div className="p-2">
                      <div className="flex items-center gap-2 mb-4">
                        <Button variant="ghost" size="icon" onClick={() => setShowCreateView(false)}>
                          <IconArrowLeft size={16} />
                        </Button>
                        <h3 className="font-semibold">Create view</h3>
                      </div>
                      <CreateViewForm onBack={() => setShowCreateView(false)} />
                    </div>
                  )}
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex items-center gap-1">
            <ApplyOneRecordFilterProvider>
              <MultipleFiltersDropdownContent fields={newFields}>Filter</MultipleFiltersDropdownContent>
            </ApplyOneRecordFilterProvider>
            <MultipleFiltersDropdownContent fields={newFields}>Sort</MultipleFiltersDropdownContent>
            <FilterDropdownButton>Options</FilterDropdownButton>
          </div>
        </div>

        <ObjectFilterViews />
      </div>
    </ApplyRecordFilterProvider>

  );
};

export default FilterObject;
