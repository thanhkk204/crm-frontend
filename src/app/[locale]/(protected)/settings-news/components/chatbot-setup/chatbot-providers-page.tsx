'use client';
import type { AiProvider } from '@/generated/graphql';
import { useCallback } from 'react';
import { toast } from 'sonner';
import ButtonCustom from '@/components/core-ui/button-custom';
import CardPlaceholderEmpty from '@/components/core-ui/card-placeholder-empty';
import CardUI from '@/components/core-ui/card-ui';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalConfigProvider from '@/components/modal/chatbot/modal-config-provider';
import { Card } from '@/components/shadcn-ui/card';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionWapper from '@/components/table-actions/action-wapper';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useAutoFetchAndSaveModelsMutation,
  useDeleteAiProviderMutation,
  useGetAiProvidersQuery,
  useUpdateAiProviderMutation,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';

const ChatbotProvidersPage = () => {
  const { data, loading, refetch } = useGetAiProvidersQuery();
  const { isOpen, onClose, handleForm, values } = useInitModal<
    AiProvider | undefined
  >(undefined);
  const [autoFetchAndSaveModels] = useAutoFetchAndSaveModelsMutation();
  const [updateAiProvider, { loading: loadingUpdate }]
    = useUpdateAiProviderMutation();
  const { showConfirmModal } = useConfirmModal();
  const [delteKnowledgeBase] = useDeleteAiProviderMutation();

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit(stop) {
          delteKnowledgeBase({
            variables: {
              deleteAiProviderId: id,
            },
            onCompleted: () => {
              refetch();
              stop();
              toast.success('Xóa kho kiến thức thành công');
            },
          });
        },
      });
    },
    [showConfirmModal, delteKnowledgeBase, refetch],
  );

  const handleUpdateStatus = useCallback(
    (id: string, isEnabled: boolean) => {
      if (loadingUpdate) {
        return;
      }
      updateAiProvider({
        variables: {
          data: {
            isEnabled: !isEnabled,
          },
          updateAiProviderId: id,
        },
        onCompleted: () => {
          autoFetchAndSaveModels({
            variables: {
              providerId: id,
            },
          });
        },
      });
    },
    [loadingUpdate, updateAiProvider, autoFetchAndSaveModels],
  );

  return (
    <Card className="p-4 flex flex-col gap-4">
      <TitleWithDescription
        classNameTitle="text-base"
        title="Cấu hình nhà cung cấp"
        className="flex items-center justify-between gap-3"
      >
        <ButtonCustom
          color="blue"
          className="h-8"
          onClick={() => handleForm(undefined)}
        >
          Thêm mới
        </ButtonCustom>
      </TitleWithDescription>

      <CardPlaceholderEmpty
        loading={loading}
        total={data?.aiProviders?.edges?.length ?? 0}
        renderLoading={(
          <CardUI
            gradientForm="gray"
            className="flex items-center justify-between gap-5"
          >
            <Skeleton className="h-5 flex-1 rounded-full" />
            <Skeleton className="h-5 w-10 rounded-full" />
          </CardUI>
        )}
      >
        {data?.aiProviders?.edges?.map(({ node: currentItem }) => {
          const isEnabled = !!currentItem?.isEnabled;
          return (
            <CardUI
              gradientForm="gray"
              key={currentItem?.id}
              className="text-sm font-medium cursor-pointer select-none"
            >
              <div className="flex items-center justify-between gap-5">
                <span>{currentItem?.name}</span>
                <SwitchField
                  checked={isEnabled}
                  onClick={() => handleUpdateStatus(currentItem?.id, isEnabled)}
                  disabled={loadingUpdate}
                />
              </div>

              <div className="flex justify-end mt-5">
                <ActionWapper>
                  <ActionEdit
                    values={currentItem as AiProvider}
                    onClick={handleForm}
                  />
                  <ActionDelete
                    values={currentItem?.id}
                    onClick={handleDelete}
                  />
                </ActionWapper>
              </div>
            </CardUI>
          );
        })}
      </CardPlaceholderEmpty>

      <ModalConfigProvider
        open={isOpen}
        onClose={onClose}
        onReload={refetch}
        provider={values}
      />
    </Card>
  );
};

export default ChatbotProvidersPage;
