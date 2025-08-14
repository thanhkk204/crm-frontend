/* eslint-disable style/indent */
'use client';
import type { Lead } from '@/generated/graphql';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalProvinceManagement from '@/components/modal/province/modal-province-management';
import ModalLead from '@/components/modal/sales-activities/modal-lead';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { columnTableLeads } from '@/configs/columns/leads';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useDeleteLeadMutation, useFindManyLeadQuery } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconPlus } from '@tabler/icons-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';

const PageLeads = () => {
  const [isProvinceModalOpen, setIsProvinceModalOpen] = useState(false);
  const [nameFilter, setNameFilter] = useState('');
  const [debouncedNameFilter, setDebouncedNameFilter] = useState('');

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedNameFilter(nameFilter);
    }, 500);

    return () => clearTimeout(timer);
  }, [nameFilter]);

  const { data: dataLead, loading, refetch } = useFindManyLeadQuery({
    variables: {
      filter: debouncedNameFilter
        ? {
          or: [
            { firstName: { ilike: debouncedNameFilter } },
            { lastName: { ilike: debouncedNameFilter } },
          ],
        }
        : {},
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
          onError: (error) => {
            toast.error(`Lỗi khi xóa lead: ${error.message}`);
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
      title="Danh sách Lead"
      className="w-full space-y-6"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="Tìm kiếm theo tên..."
            value={nameFilter}
            onChange={e => setNameFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-80"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={() => setIsProvinceModalOpen(true)} className="button-blue">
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

      <ModalProvinceManagement
        open={isProvinceModalOpen}
        onClose={() => setIsProvinceModalOpen(false)}
      />
    </TitleWithDescription>
  );
};

export default PageLeads;
