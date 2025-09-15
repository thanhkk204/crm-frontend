'use client';
import type { Lead } from '@/generated/graphql';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalProvinceManagement from '@/components/modal/province/modal-province-management';
import ModalLead from '@/components/modal/sales-activities/modal-lead';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { columnTableLeads } from '@/configs/columns/leads';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useDeleteLeadMutation,
  useFindManyLeadQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconPlus } from '@tabler/icons-react';
import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';

const LeadPage = () => {
  const [isProvinceModalOpen, setIsProvinceModalOpen] = useState(false);
  const [nameFilter, setNameFilter] = useState('');

  const {
    data: dataLead,
    loading,
    refetch,
  } = useFindManyLeadQuery({
    variables: {
      filter: nameFilter
        ? {
            or: [{ name: { ilike: nameFilter } }],
          }
        : {},
    },
  });
  const { handleForm, isOpen, onClose, values } = useInitModal<
    Lead | undefined
  >(undefined);
  const [deleteLead] = useDeleteLeadMutation();
  const { showConfirmModal } = useConfirmModal();

  const handleDelete = useCallback(
    (id: string) => {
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
            onError: (error) => {
              toast.error(`Lỗi khi xóa lead: ${error.message}`);
              stopFetching();
            },
          });
        },
      });
    },
    [showConfirmModal, refetch, deleteLead],
  );

  const newColumnTableLeads = useMemo(
    () => columnTableLeads({ handleDelete, handleForm }),
    [handleDelete, handleForm],
  );

  return (
    <TitleWithDescription
      title="Danh sách Lead"
      className="w-full space-y-6"
      classNameTitle="text-xl"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <InputFilter
            className="bg-white w-80"
            onChangeValue={(value) => {
              setNameFilter(value);
            }}
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={() => setIsProvinceModalOpen(true)}
            className="button-blue"
          >
            Hiển thị khu vực
          </Button>

          <Button onClick={() => handleForm(undefined)} className="button-blue">
            <IconPlus />
            {' '}
            Thêm mới lead
          </Button>
        </div>
      </div>

      <ReactTableGridCustom
        data={dataLead?.leads?.edges ?? []}
        columns={newColumnTableLeads as any}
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

      <ModalProvinceManagement
        open={isProvinceModalOpen}
        onClose={() => setIsProvinceModalOpen(false)}
      />
    </TitleWithDescription>
  );
};

export default LeadPage;
