'use client';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import ButtonCustom from '@/components/core-ui/button-custom';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalTaskDetail from '@/components/modal/task/modal-task-detail';
import ModalWorkManagement from '@/components/modal/work-management/modal-work-management';
import { Button } from '@/components/shadcn-ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import apolloClient from '@/configs/apollo-client';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { useRecordIndexTableQuery } from '@/hooks/object/use-record-index-table-query';
import { useViewFieldMetadata } from '@/hooks/views/use-view-field-metadata';
import { IconGrid3x3, IconPlus, IconTable } from '@tabler/icons-react';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import WorkListKanban from './list/work-list-kanban';
import WorkListTable from './list/work-list-table';

const WorkList = () => {
  const [applyRecordFilter] = useState<IApplyOneRecordFilter[]>([]);
  const { objectMetadataItem, records, loading, refetch } = useRecordIndexTableQuery('tasks', applyRecordFilter);
  const { showConfirmModal } = useConfirmModal();
  // const { data, loading, refetch } = useFindManyTaskQuery({ variables: { limit: 10000, orderBy } as any });

  const { visibleFields } = useViewFieldMetadata(objectMetadataItem);
  const { deleteOneRecordMutation } = useDeleteOneRecordMutation({
    objectNameSingular: objectMetadataItem?.nameSingular || '',
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isOpenView, handleForm: handleFormView, onClose: onCloseView } = useInitModal('');

  const handleDelete = useCallback((id: string) => {
    showConfirmModal({
      onSubmit(stopFetching) {
        apolloClient
          .mutate({
            mutation: deleteOneRecordMutation,
            variables: {
              idToDelete: id,
            },
            onQueryUpdated: () => {
              toast.success('Xóa công việc thành công');
              refetch();
              stopFetching();
            },
          });
      },
    });
  }, [showConfirmModal, deleteOneRecordMutation, refetch]);

  return (
    <Tabs defaultValue="table" className="space-y-5">
      <TitleWithDescription
        title="Danh sách Công việc"
        headingLevel="h3"
        className="flex items-center gap-5"
        classNameTitle="text-base"
      >
        <TabsList>
          <TabsTrigger value="table" className="gap-1 items-center">
            <IconTable size={18} />
            Bảng
          </TabsTrigger>
          <TabsTrigger value="Kanban" className="gap-1 items-center">
            <IconGrid3x3 size={18} />
            Kanban
          </TabsTrigger>
        </TabsList>

        <div className="ml-auto flex items-center gap-3 [&>*]:w-52">
          <InputFilter className="bg-white" />
          <SelectField options={[]} placeholder="Tất cả trạng thái" />
          <SelectField options={[]} placeholder="Trung bình" />
          <SelectField options={[]} placeholder="Tất cả nhân viên" />
          <Button className="!w-fit" onClick={onOpen}>
            <IconPlus />
            Thêm mới
          </Button>
        </div>
      </TitleWithDescription>

      <div className="bg-white p-4 rounded-lg space-y-2 border">
        <TitleWithDescription
          title="Chọn chế độ xem"
          classNameTitle="text-base"
          className="space-y-3"
        >
          <ButtonCustom
            variant="outlineOpacity"
            color="gray"
            className="border-l-4"
            opacity={10}
          >
            <IconTable size={20} />
            <span>Tất cả</span>
          </ButtonCustom>
        </TitleWithDescription>
      </div>

      <TabsContent value="table">
        <WorkListTable
          data={records ?? []}
          loading={loading}
          fields={visibleFields}
          objectMetadataItem={objectMetadataItem}
          handleDelete={handleDelete}
          handleFormView={handleFormView}
        />
      </TabsContent>

      <TabsContent value="Kanban">
        <WorkListKanban />
      </TabsContent>

      <ModalWorkManagement
        open={isOpen}
        onClose={onClose}
        reset={refetch}
      />

      <ModalTaskDetail
        open={isOpenView}
        onClose={onCloseView}
      />
    </Tabs>
  );
};

export default WorkList;
