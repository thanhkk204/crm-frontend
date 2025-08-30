'use client';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { RecordGqlEdge } from '@/types/graphql/record/RecordGqlEdge';
import FilterObject from '@/components/filter/object/filter-object';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { LoadingIcon } from '@/components/react-table-grid-custom/components/icons';
import { Button } from '@/components/shadcn-ui/button';
import {
  CustomDrawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerOverlay,
  DrawerTitle,
} from '@/components/ui/custom-drawer';
import IconMapping from '@/components/ui/icon-mapping';
import FieldsCard from '@/components/ui/record-display/FieldsCard';
import { RecordDataProvider } from '@/contexts/RecordDataContext';
import { useObjectMetadataComponent } from '@/hooks/object-metadata/use-object-metadata-component';
import { sanitizeRecordInput } from '@/hooks/object-record/sanitize-record-input';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { createRecordFactory } from '@/hooks/object-record/use-record-creation';
import { useRecordDrawer } from '@/hooks/object-record/use-record-drawer';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { useMutation } from '@apollo/client';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

type ObjectMetadataComponentProps = {
  namePlural: string;
};

export default function ObjectMetadataComponent({
  namePlural,
}: ObjectMetadataComponentProps) {
  const [applyRecordFilter, setApplyRecordFilter] = useState<
    IApplyOneRecordFilter[]
  >([]);
  // Use custom hooks for logic separation
  const { objectMetadataItem, records, columns, refetch, totalCount, loading }
    = useObjectMetadataComponent({ namePlural, applyRecordFilter });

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
      const filteredData = sanitizeRecordInput({
        objectMetadataItem,
        recordInput: updatedData,
      });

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

  // Handle cell click for editing
  const handleCellClick = (cell: any) => {
    console.warn('cell', cell);

    // Extract the record data from the cell.row
    const recordData = (cell.row as RecordGqlEdge).node;
    openDrawerForEdit(recordData);
  };

  // // Loading state
  // if (loading) {
  //   return <div>Loading...</div>;
  // }

  // // Error state
  // if (error) {
  //   return (
  //     <div>
  //       Error:
  //       {' '}
  //       {error.message}
  //     </div>
  //   );
  // }

  // // No object metadata found
  // if (!objectMetadataItem) {
  //   return (
  //     <div>
  //       No object metadata found for
  //       {' '}
  //       {namePlural}
  //     </div>
  //   );
  // }

  return (
    <div className="p-4">
      {/* Header with Add button */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <IconMapping icon={objectMetadataItem?.icon as any} />
          {objectMetadataItem?.labelPlural || 'Records'}
        </h2>
        <Button
          type="button"
          onClick={handleAddNew}
          disabled={isCreating}
          size="sm"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isCreating && <LoadingIcon className="animate-spin h-4 w-4" />}
          {!isCreating && <Plus className="h-4 w-4" />}
          {isCreating ? 'Đang tạo...' : 'Thêm record'}
        </Button>
      </div>

      {objectMetadataItem && (
        <FilterObject
          objectMetadataItem={objectMetadataItem}
          totalCount={totalCount}
          applyRecordFilter={applyRecordFilter}
          setApplyRecordFilter={setApplyRecordFilter}
        />
      )}

      {/* Drawer for record editing/creation */}
      <CustomDrawer
        open={isDrawerOpen}
        onOpenChange={closeDrawer}
        position="right"
      >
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
                <X className="h-4 w-4" />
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

      {/* Data Table */}
      <RecordDataProvider data={records}>
        <ReactTableGridCustom
          classNameWapperTable="bg-white rounded-none py-1"
          columns={columns}
          data={records}
          onCellClick={handleCellClick}
          total={records.length}
          page={1}
          limit={records.length}
          fetching={loading}
        />
      </RecordDataProvider>
    </div>
  );
}
