'use client';
import type { Team } from '@/generated/graphql';
import { CardTeam } from '@/components/core-ui/card-team';
import EmtyCard from '@/components/core-ui/emty-card';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalTeam from '@/components/modal/teams/modal-team';
import { Button } from '@/components/shadcn-ui/button';
import RenderLoopChildren from '@/components/ui/render-loop-chilren';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useDeleteTeamMutation,
  useFindManyTeamQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { IconPlus } from '@tabler/icons-react';
import { useCallback } from 'react';
import { toast } from 'sonner';

const CompanyTeam = () => {
  const { handleForm, isOpen, onClose, values } = useInitModal<
    Team | undefined
  >(undefined);
  const { data, refetch, loading } = useFindManyTeamQuery();
  const { showConfirmModal } = useConfirmModal();
  const [deleteOneTeam] = useDeleteTeamMutation();

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit: (stop) => {
          deleteOneTeam({
            variables: {
              deleteTeamId: id,
            },
            onCompleted: () => {
              refetch();
              stop();
              toast.success('Xóa team thành công');
            },
          });
        },
      });
    },
    [showConfirmModal, deleteOneTeam, refetch],
  );

  return (
    <>
      <TitleWithDescription
        title="Quản lý team"
        description="Quản lý các team và nhóm làm việc"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <div className="flex items-center gap-5">
          <Button onClick={() => handleForm(undefined)} className="button-blue">
            <IconPlus size={16} />
            Tạo team mới
          </Button>
        </div>
      </TitleWithDescription>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <RenderLoopChildren
          loading={loading}
          renderLoading={<CardTeam isSkeleton />}
        >
          {data?.teams?.edges?.map((item) => {
            const team = item?.node;
            return (
              <CardTeam
                key={team?.id}
                name={team?.name ?? ''}
                description={team?.description ?? ''}
                department={team?.department}
                memberCount={team?.memberCount}
                status={team?.status ?? ''}
                onDeleteAction={() => handleDelete(team?.id)}
                onEditAction={() => handleForm(team as Team)}
              />
            );
          })}
        </RenderLoopChildren>
      </div>

      {(data?.teams?.edges ?? [])?.length <= 0 && !loading && (
        <EmtyCard className="bg-white border shadow-sm" />
      )}

      <ModalTeam
        open={isOpen}
        onClose={onClose}
        onReload={refetch}
        team={values}
      />
    </>
  );
};

export default CompanyTeam;
