'use client';

import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import { CustomersIcon, HelphoneIcon, IconIllustrationCalendarEvent, IconIllustrationStar, ReportIcon } from '@/components/icons';
import { TabItem, Tabs } from '@/components/ui/tabs';
import apolloClient from '@/configs/apollo-client';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { sanitizeRecordInput } from '@/hooks/object-record/sanitize-record-input';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { createRecordFactory } from '@/hooks/object-record/use-record-creation';
import { useRecordDrawer } from '@/hooks/object-record/use-record-drawer';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { useRecordIndexTableQuery } from '@/hooks/object/use-record-index-table-query';
import { useViewFieldMetadata } from '@/hooks/views/use-view-field-metadata';
import { useMutation } from '@apollo/client';
import { IconX } from '@tabler/icons-react';
import React, { useCallback, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import FilterObject from '../filter/object/filter-object';
import ModalConfirm from '../modal/confirm/modal-confirm';
import { CustomDrawer, DrawerBody, DrawerClose, DrawerContent, DrawerDescription, DrawerHeader, DrawerOverlay, DrawerTitle } from '../ui/custom-drawer';
import FieldsCard from '../ui/record-display/FieldsCard';
import AISuggestionsDashboard from './ai-suggestions-dashboard';
import LeadsActionBar from './leads-action-bar';
import LeadsTable from './leads-table';
import PipelineStageCard from './pipeline-stage-card';
import SalesActivitiesKanban from './sales-activities-kanban';
import SalesPipeline from './sales-pipeline';

const MainTabs = () => {
  const [applyRecordFilter, setApplyRecordFilter] = useState<IApplyOneRecordFilter[]>([]);
  const { records, loading, objectMetadataItem, refetch, totalCount, hasNextPage, lastCursor, fetchMore } = useRecordIndexTableQuery('opportunities', applyRecordFilter);
  const { visibleFields, view } = useViewFieldMetadata(objectMetadataItem);
  const { handleForm: handleDelete, isOpen: isOpenDelete, onClose: onCloseDelete, values: idToDelete } = useInitModal('');

  const [activeTab, setActiveTab] = useState('leads');
  const [activeView, setActiveView] = useState<'table' | 'kanban'>('table');

  const pipelineStages = [
    { title: 'Mới', count: 3, previousCount: 1, percentage: 200, icon: <CustomersIcon size={16} />, color: 'bg-gray-100' },
    { title: 'Đã liên hệ', count: 3, previousCount: 2, percentage: 50, icon: <HelphoneIcon size={16} />, color: 'bg-blue-100' },
    { title: 'Đã xác định', count: 4, previousCount: 2, percentage: 100, icon: <IconIllustrationStar size={16} />, color: 'bg-green-100' },
    { title: 'Báo giá', count: 3, previousCount: 2, percentage: 50, icon: <IconIllustrationCalendarEvent size={16} />, color: 'bg-yellow-100' },
    { title: 'Đàm phán', count: 3, previousCount: 4, percentage: -25, icon: <ReportIcon size={16} />, color: 'bg-orange-100' },
    { title: 'Đã chuyển đổi', count: 2, previousCount: 1, percentage: 100, icon: <IconIllustrationStar size={16} />, color: 'bg-purple-100' },
  ];

  const { deleteOneRecordMutation } = useDeleteOneRecordMutation({
    objectNameSingular: objectMetadataItem?.nameSingular || '',
  });

  // Hook for updating records
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: objectMetadataItem?.nameSingular || '',
  });

  const [mutateUpdateRecord] = useMutation(updateOneRecordMutation);

  // Hook for creating new records
  const { createOneRecordMutation } = useCreateOneRecordMutation({
    objectNameSingular: objectMetadataItem?.nameSingular || '',
  });

  const [mutateCreateRecord] = useMutation(createOneRecordMutation);

  const { createEmptyRecord } = createRecordFactory({
    objectMetadataItem: objectMetadataItem!,
  });

  // Loading states
  const [isCreating, setIsCreating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const {
    isDrawerOpen,
    selectedRecordData,
    isAddingNew,
    drawerContentRef,
    openDrawerForEdit,
    openDrawerForCreate,
    closeDrawer,
    handleSave,
  } = useRecordDrawer({
    onSave: async (updatedData, _isAddingNew) => {
      if (!objectMetadataItem) {
        console.error('Object metadata item is not available');
        return;
      }

      // Set saving state to true
      setIsSaving(true);

      // Filter out null and undefined values before updating
      const filteredData = sanitizeRecordInput({ objectMetadataItem, recordInput: updatedData });

      try {
        // Luôn xử lý như update, không phụ thuộc vào isAddingNew
        if (selectedRecordData?.id) {
          await mutateUpdateRecord({
            variables: {
              idToUpdate: selectedRecordData.id,
              input: filteredData,
            },
          });

          // Refetch data after successful update
          await refetch();
        }
      } catch (error) {
        console.error('Error updating record:', error);
      } finally {
        // Reset saving state
        setIsSaving(false);
      }
    },
  });

  // Handle adding new record
  const handleAddNew = async () => {
    if (!objectMetadataItem) {
      return;
    }

    // Set creating state to true
    setIsCreating(true);

    // Tạo empty record với ID
    const emptyRecord = createEmptyRecord();

    try {
      // Gọi mutation create với chỉ ID
      mutateCreateRecord({
        variables: {
          input: {
            id: emptyRecord.id,
          },
        },
      });

      // Refetch data to update the list with the new empty record
      await refetch();

      // Sau khi tạo thành công, mở drawer để người dùng điền thông tin
      openDrawerForCreate(emptyRecord);
    } catch (error) {
      console.error('Error creating empty record:', error);
      // Có thể thêm xử lý thông báo lỗi ở đây
    } finally {
      // Reset creating state
      setIsCreating(false);
    }
  };

  const handleScrollBottom = useCallback(() => {
    if (!lastCursor) {
      return;
    }
    fetchMore({
      variables: {
        lastCursor,
      },
    });
  }, [fetchMore, lastCursor]);

  return (
    <div className="mt-6">
      <Tabs>
        <TabItem active={activeTab === 'leads'} onClick={() => setActiveTab('leads')}>
          <div className="flex items-center gap-2">
            <ReportIcon size={18} />
            <span>Leads & Pipeline</span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded-full">18</span>
          </div>
        </TabItem>
        <TabItem active={activeTab === 'ai'} onClick={() => setActiveTab('ai')}>
          <div className="flex items-center gap-2">
            <IconIllustrationStar size={18} />
            <span>Gợi ý AI</span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded-full">12</span>
          </div>
        </TabItem>
      </Tabs>
      <div className="py-6">
        {activeTab === 'leads' && (
          <div>
            <SalesPipeline>
              {pipelineStages.map((stage, index) => {
                const indexPipeline = pipelineStages.length - 1;
                return (
                  <React.Fragment key={stage.title}>
                    <PipelineStageCard {...stage} />
                    {index < indexPipeline && (
                      <div className="text-gray-400">
                        <FaArrowRight />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </SalesPipeline>
            <LeadsActionBar
              handleAddLead={() => handleAddNew()}
              activeView={activeView}
              setActiveView={setActiveView}
              isLoadingCreate={isCreating}
            />
            <div className="mt-6">
              {objectMetadataItem && (
                <FilterObject
                  objectMetadataItem={objectMetadataItem}
                  totalCount={totalCount}
                  applyRecordFilter={applyRecordFilter}
                  setApplyRecordFilter={setApplyRecordFilter}
                />
              )}

              <div className="bg-white p-2 border">
                {activeView === 'table'
                  ? (
                      <LeadsTable
                        data={records}
                        handleForm={openDrawerForEdit as any}
                        handleDelete={handleDelete}
                        fields={visibleFields}
                        loading={loading}
                        objectMetadataItem={objectMetadataItem}
                        hasNextPage={hasNextPage}
                        handleScrollBottom={handleScrollBottom}
                      />
                    )
                  : (
                      <SalesActivitiesKanban
                        leads={records}
                        handleForm={openDrawerForEdit as any}
                        objectMetadataItem={objectMetadataItem}
                        view={view}
                        visibleFields={visibleFields}
                        reload={refetch}
                      />
                    )}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'ai' && (
          <AISuggestionsDashboard />
        )}
      </div>

      {/* Drawer for record editing/creation */}
      <CustomDrawer open={isDrawerOpen} onOpenChange={closeDrawer} position="right">
        <DrawerOverlay />
        <DrawerContent className="flex flex-col" width="400px">
          <DrawerHeader>
            <DrawerTitle>
              {isAddingNew ? 'Thêm bản ghi mới' : 'Chỉnh sửa bản ghi'}
            </DrawerTitle>
            <DrawerDescription>
              {selectedRecordData && (
                <>
                  {isAddingNew
                    ? 'Điền thông tin để tạo bản ghi mới'
                    : 'Chỉnh sửa tất cả thông tin của bản ghi này'}
                </>
              )}
            </DrawerDescription>
            <DrawerClose asChild>
              <button
                type="button"
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-md transition-colors"
                aria-label="Close drawer"
              >
                <IconX className="h-4 w-4" />
              </button>
            </DrawerClose>
          </DrawerHeader>

          <DrawerBody>
            <div ref={drawerContentRef} className="h-full overflow-y-auto">
              {selectedRecordData && objectMetadataItem
                ? (
                    <FieldsCard
                      objectMetadataItem={objectMetadataItem}
                      recordData={selectedRecordData}
                      onSave={handleSave}
                      loading={isSaving}
                    />
                  )
                : (
                    <div className="text-center text-gray-500">
                      Click vào một ô để chỉnh sửa toàn bộ bản ghi
                    </div>
                  )}
            </div>
          </DrawerBody>
        </DrawerContent>
      </CustomDrawer>

      <ModalConfirm
        open={isOpenDelete}
        onClose={onCloseDelete}
        onSubmit={(stop) => {
          apolloClient
            .mutate({
              mutation: deleteOneRecordMutation,
              variables: {
                idToDelete,
              },
              onQueryUpdated: () => {
                refetch();
                stop();
              },
            });
        }}
      />
    </div>
  );
};

export default MainTabs;
