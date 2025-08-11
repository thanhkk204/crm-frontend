'use client';
import type { Lead } from '@/generated/graphql';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalLead from '@/components/modal/sales-activities/modal-lead';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { columnTableLeads } from '@/configs/columns/leads';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useDeleteLeadMutation, useFindManyLeadQuery } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconPlus } from '@tabler/icons-react';
import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';

const PageLeads = () => {
  const { data: dataLead, loading, refetch } = useFindManyLeadQuery({
    variables: {
      leadFilterInput: {},
    },
  });
  const { handleForm, isOpen, onClose, values } = useInitModal<Lead | undefined>(undefined);
  const [deleteLead] = useDeleteLeadMutation();
  const { showConfirmModal } = useConfirmModal();

  const handleDelete = useCallback((id: string) => {
    showConfirmModal({
      onSubmit(stopFetching) {
        deleteLead({
          variables: {
            deleteLeadId: id,
          },
          onCompleted: () => {
            toast.success('Xoá lead thành công');
            refetch();
            stopFetching();
          },
        });
      },
    });
  }, [showConfirmModal, refetch, deleteLead]);

  const newColumnTableLeads
    = useMemo(() => columnTableLeads({ handleDelete, handleForm }), [handleDelete, handleForm]);

  return (
    <TitleWithDescription
      title="Danh sách leads"
      className="w-full space-y-6"
    >
      <div className="flex items-center justify-end gap-2">
        <Button onClick={() => handleForm(undefined)}>
          Hiện thị khu vực
        </Button>

        <Button onClick={() => handleForm(undefined)}>
          <IconPlus />
          {' '}
          Thêm mới lead
        </Button>
      </div>

      <ReactTableGridCustom
        data={dataLead?._findManyLead ?? []}
        columns={newColumnTableLeads}
        hiddenPagination
        fetching={loading}
        rowKeyGetter={(row: any) => {
          return row?.node?.id;
        }}
      />

      <ModalLead
        onClose={onClose}
        open={isOpen}
        lead={values}
        reload={refetch}
      />
    </TitleWithDescription>
  );
};

export default PageLeads;
