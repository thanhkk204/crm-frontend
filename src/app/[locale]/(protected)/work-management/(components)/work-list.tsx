'use client';
import ButtonCustom from '@/components/core-ui/button-custom';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalTaskDEFTechnology from '@/components/modal/task/modal-task-def-technology';
import ModalWorkManagement from '@/components/modal/work-management/modal-work-management';
import SelectScrollMembers from '@/components/selects-scroll/select-scroll-members';
import { Button } from '@/components/shadcn-ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import { optionsTaskPriority, optionsTaskStatus } from '@/configs/options/task';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  OrderByDirection,
  useDeleteTaskMutation,
  useFindManyTasksQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useUpdateOneTask } from '@/services/client/object/use-update-one-task';
import { IconGrid3x3, IconPlus, IconTable } from '@tabler/icons-react';
import { useCallback, useState } from 'react';
import { toast } from 'sonner';
import KanbanSales from './kanban/kanban-sales';
import WorkListTable from './list/work-list-table';

const WorkList = () => {
  const [configSearch, setConfigSearch] = useState<Record<string, string>>({});
  const { showConfirmModal } = useConfirmModal();
  const {
    data: records,
    loading,
    refetch,
  } = useFindManyTasksQuery({
    variables: {
      filter: {
        ...(configSearch?.status && {
          status: {
            in: [configSearch?.status as any],
          },
        }),
        ...(configSearch?.priority && {
          priority: {
            in: [configSearch?.priority as any],
          },
        }),

        ...(configSearch?.assigneeId && {
          assigneeId: {
            in: [configSearch?.assigneeId as any],
          },
        }),

        ...(configSearch?.title && {
          title: {
            ilike: `%${configSearch?.title}%`,
          },
        }),
      },
      limit: 20,
      orderBy: {
        createdAt: OrderByDirection.DescNullsFirst,
      },
    },
  });
  const { isOpen, handleForm, onClose, values } = useInitModal<any>(undefined);
  const {
    isOpen: isOpenView,
    handleForm: handleFormView,
    onClose: onCloseView,
    values: workData,
  } = useInitModal<any>('');
  const { handleUpdateRecord } = useUpdateOneTask();
  const [deleteTask] = useDeleteTaskMutation();

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit(stopFetching) {
          deleteTask({
            variables: {
              deleteTaskId: id,
            },
            onCompleted: () => {
              toast.success('Xóa công việc thành công');
              refetch();
              stopFetching();
            },
          });
        },
      });
    },
    [showConfirmModal, refetch, deleteTask],
  );

  return (
    <Tabs defaultValue="table" className="space-y-5">
      <TitleWithDescription
        title="Danh sách Công việc"
        headingLevel="h3"
        className="flex items-center flex-wrap gap-5"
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

        <div className="ml-auto flex flex-wrap items-center gap-3 [&>*]:w-52">
          <InputFilter
            className="bg-white"
            placeholder="Tìm kiếm theo tên công việc"
            onChangeValue={(value) => {
              setConfigSearch(prev => ({ ...prev, title: value as string }));
            }}
          />
          <SelectField
            options={optionsTaskStatus}
            selected={configSearch?.status}
            onChangeSelected={(seleted) => {
              setConfigSearch(prev => ({
                ...prev,
                status: seleted as string,
              }));
            }}
            placeholder="Tất cả trạng thái"
          />
          <SelectField
            options={optionsTaskPriority}
            selected={configSearch?.priority}
            onChangeSelected={(seleted) => {
              setConfigSearch(prev => ({
                ...prev,
                priority: seleted as string,
              }));
            }}
            placeholder="Tất cả ưu tiên"
          />
          <SelectScrollMembers
            selected={configSearch?.assigneeId}
            onChangeSelected={(seleted) => {
              setConfigSearch(prev => ({
                ...prev,
                assigneeId: seleted as string,
              }));
            }}
            label=""
            placeholder="Tất cả nhân viên"
          />
          <Button className="!w-fit" onClick={() => handleForm(undefined)}>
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
          data={records?.tasks?.edges ?? []}
          loading={loading}
          handleDelete={handleDelete}
          handleFormView={handleFormView}
          handleForm={handleForm}
        />
      </TabsContent>

      <TabsContent value="Kanban">
        <KanbanSales
          data={records?.tasks?.edges ?? []}
          handleDelete={handleDelete}
          handleForm={handleForm}
          handleFormDetail={handleFormView as any}
          loading={loading}
          uploadPosition={(saleId, newValue) => {
            handleUpdateRecord(
              saleId,
              {
                status: newValue as any,
              },
              () => {
                refetch();
              },
            );
          }}
        />
      </TabsContent>

      <ModalWorkManagement
        open={isOpen}
        onClose={onClose}
        reset={refetch}
        data={values}
      />

      <ModalTaskDEFTechnology
        open={isOpenView}
        onClose={onCloseView}
        workData={workData}
      />
    </Tabs>
  );
};

export default WorkList;
