'use client';
import type { Lead } from '@/generated/graphql';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalConfirm from '@/components/modal/confirm/modal-confirm';
import ModalLead from '@/components/modal/sales-activities/modal-lead';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { columnTableLeads } from '@/configs/columns/leads';
import { useDeleteLeadMutation, useFindManyLeadQuery } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconPlus } from '@tabler/icons-react';
import { useMemo } from 'react';
import { toast } from 'sonner';

const PageLeads = () => {
  const { data: dataLead, loading, refetch } = useFindManyLeadQuery();
  const { handleForm, isOpen, onClose, values } = useInitModal<Lead | undefined>(undefined);
  const { handleForm: handleDelete, isOpen: isOpenDelete, onClose: onCloseDelete, values: leadId } = useInitModal<string>('');
  const [deleteLead] = useDeleteLeadMutation();

  const newColumnTableLeads
    = useMemo(() => columnTableLeads({ handleDelete, handleForm }), [handleDelete, handleForm]);

  return (
    <TitleWithDescription
      title="Danh sách leads"
      className="w-full space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>

        </div>

        <Button onClick={() => handleForm(undefined)}>
          <IconPlus />
          {' '}
          Thêm mới lead
        </Button>
      </div>

      <ReactTableGridCustom
        data={dataLead?.leads?.edges ?? []}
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

      <ModalConfirm
        open={isOpenDelete}
        onClose={onCloseDelete}
        onSubmit={(stop) => {
          deleteLead({
            variables: {
              deleteLeadId: leadId,
            },
            onCompleted: () => {
              toast.success('Xoá lead thành công');
              refetch();
              stop();
            },
          });
        }}
      />
    </TitleWithDescription>
  );
};

export default PageLeads;
