'use client';

import type { LeadAssignmentRuleDto } from '@/generated/graphql';
import { useCallback, useMemo } from 'react';
import { toast } from 'sonner';
import ButtonCustom from '@/components/core-ui/button-custom';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalAssignmentRule from '@/components/modal/assignment-rule/modal-assignment-rule';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { columnTableAssignmentRule } from '@/configs/columns/assignment-rule';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useDeleteAssignmentRuleMutation, useGetAllAssignmentRulesQuery } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';

const AssignmentRulePage = () => {
  const { isOpen, onClose, handleForm, values } = useInitModal<LeadAssignmentRuleDto | undefined>(undefined);
  const { data: dataAssignmentRules, loading } = useGetAllAssignmentRulesQuery();
  const [deleteAssignmentRule] = useDeleteAssignmentRuleMutation();
  const { showConfirmModal } = useConfirmModal();

  const handleDelete = useCallback((ruleId: string) => {
    showConfirmModal({
      onSubmit(stop) {
        deleteAssignmentRule({
          refetchQueries: ['getAllAssignmentRules'],
          variables: {
            ruleId,
          },
          onCompleted: () => {
            stop();
            toast.success('Xoá quy tắc gán thành công');
          },
        });
      },
    });
  }, [showConfirmModal, deleteAssignmentRule]);

  const columns = useMemo(() => {
    return columnTableAssignmentRule({ handleForm, handleDelete });
  }, [handleForm, handleDelete]);

  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quy tắc gán"
        description="Quản lý các phòng ban trong công ty"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <ButtonCustom
          color="blue"
          onClick={() => handleForm(undefined)}
        >
          Thêm mới quy tắc
        </ButtonCustom>
      </TitleWithDescription>

      <ReactTableGridCustom
        data={dataAssignmentRules?.getAssignmentRules ?? []}
        columns={columns}
        fetching={loading}
      />

      <ModalAssignmentRule
        open={isOpen}
        onClose={onClose}
        rule={values}
      />
    </div>
  );
};

export default AssignmentRulePage;
