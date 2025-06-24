'use client';

import type { ApplyFilterPayload } from '@/contexts/apply-record-filter-provider';
import type { View } from '@/generated/graphql';
import type { ObjectMetadataItem } from '@/types/graphql';
import { Button } from '@/components/shadcn-ui/button'; // Import Button
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { FilterDropdownButton } from '@/components/ui/filter-dropdown';
import ApplyOneRecordFilterProvider from '@/contexts/apply-one-record-filter-provider';
import ApplyRecordFilterProvider from '@/contexts/apply-record-filter-provider';
import { useViews } from '@/contexts/views-provider';
import { IconArrowLeft, IconChevronDown, IconLayoutKanban, IconList, IconLock, IconPlus, IconTable } from '@tabler/icons-react';
import { useMemo, useState } from 'react';
import MultipleFiltersDropdownContent from '../multiple-filters-dropdown-content';
import CreateViewForm from './create-view-form'; // Đổi tên từ CreateViewDialog
import EditViewForm from './edit-view-form';
import ObjectFilterViews from './object-filter-views';
import ViewOptions from './view-options';

const FilterObject = ({ objectMetadataItem, totalCount }: { objectMetadataItem: ObjectMetadataItem; totalCount?: number }) => {
  const [applyRecordFilter, setApplyRecordFilter] = useState<ApplyFilterPayload>();
  const [showCreateView, setShowCreateView] = useState(false);
  const [editingView, setEditingView] = useState<View | null>(null);
  const [selectedView, setSelectedView] = useState<View | null>(null);
  const newFields = useMemo(() => objectMetadataItem?.fields?.filter(field => !field?.isSystem && !field?.relationDefinition), [objectMetadataItem]);
  const { refetch, views } = useViews();

  const filteredViews = useMemo(() => {
    if (!objectMetadataItem?.id) {
      return [];
    }
    return views.filter(view => view.objectMetadataId === objectMetadataItem.id);
  }, [views, objectMetadataItem]);

  const handleSelectView = (view: View | null) => {
    setSelectedView(view);
  };

  const renderIcon = (iconName: string | null | undefined, props: { size: number }) => {
    if (iconName === 'IconTable') {
      return <IconTable {...props} />;
    }
    if (iconName === 'IconLayoutKanban') {
      return <IconLayoutKanban {...props} />;
    }
    return <IconList {...props} />;
  };

  const handleEdit = (view: View) => {
    setEditingView(view);
    setShowCreateView(false);
  };

  const handleCreate = () => {
    setShowCreateView(true);
    setEditingView(null);
  };

  const handleBack = () => {
    setShowCreateView(false);
    setEditingView(null);
  };

  return (
    <ApplyRecordFilterProvider
      applyRecordFilter={applyRecordFilter}
      setApplyRecordFilter={setApplyRecordFilter}
    >
      <div className="bg-white rounded-tl-xl rounded-tr-xl border border-b-0">
        <div className="flex items-center justify-between gap-5 h-10 px-1">
          <DropdownMenu onOpenChange={(open) => {
            if (!open) {
              handleBack();
            }
          }}
          >
            <DropdownMenuTrigger asChild>
              <FilterDropdownButton>
                {renderIcon(selectedView?.icon, { size: 16 })}
                <span className="ml-2">{selectedView?.name ?? 'All'}</span>
                <div className="flex items-center gap-1 text-b3b3b3">
                  ·
                  {' '}
                  {totalCount ?? 0}
                  <IconChevronDown size={16} />
                </div>
              </FilterDropdownButton>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="min-w-52 p-0">
              {editingView
                ? (
                    <EditViewForm view={editingView} refetch={refetch} onCancel={handleBack} />
                  )
                : showCreateView
                  ? (
                      <div className="p-2">
                        <div className="flex items-center gap-2 mb-4">
                          <Button variant="ghost" size="icon" onClick={handleBack}>
                            <IconArrowLeft size={16} />
                          </Button>
                          <h3 className="font-semibold">Create view</h3>
                        </div>
                        <CreateViewForm
                          objectMetadataItem={objectMetadataItem}
                          refetch={refetch}
                          onBack={handleBack}
                        />
                      </div>
                    )
                  : (
                      <>
                        <DropdownMenuItem
                          className="flex items-center justify-between gap-2"
                          onClick={() => handleSelectView(null)}
                        >
                          <div className="flex items-center gap-2">
                            <IconList size={16} />
                            All
                          </div>
                          <IconLock size={16} className="text-gray-400" />
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {filteredViews.map(view => (
                          <DropdownMenuItem
                            key={view.id}
                            className="flex items-center justify-between gap-2"
                            onClick={() => handleSelectView(view)}
                          >
                            <div className="flex items-center gap-2">
                              {renderIcon(view.icon, { size: 16 })}
                              <span className="ml-2">{view.name}</span>
                            </div>
                            <ViewOptions refetch={refetch} view={view} onEdit={() => handleEdit(view)} />
                          </DropdownMenuItem>
                        ))}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex items-center gap-2" onSelect={e => e.preventDefault()} onClick={handleCreate}>
                          <IconPlus size={16} />
                          Add view
                        </DropdownMenuItem>
                      </>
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
