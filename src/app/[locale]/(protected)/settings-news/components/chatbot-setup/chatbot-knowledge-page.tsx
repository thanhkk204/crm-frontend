'use client';
import { useCallback } from 'react';
import { toast } from 'sonner';
import ButtonCustom from '@/components/core-ui/button-custom';
import CardPlaceholderEmpty from '@/components/core-ui/card-placeholder-empty';
import CardUI from '@/components/core-ui/card-ui';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalConfigKnowledge from '@/components/modal/chatbot/modal-config-knowled';
import ModalUploadDataKnowledge from '@/components/modal/chatbot/modal-upload-data-knowled';
import { Card } from '@/components/shadcn-ui/card';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionUpload from '@/components/table-actions/action-upload';
import ActionWapper from '@/components/table-actions/action-wapper';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useDeleteKnowledgeBaseMutation,
  useGetKnowledgeBasesQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';

const ChatbotKnowledgePage = () => {
  const { data, refetch, loading } = useGetKnowledgeBasesQuery();
  const {
    isOpen: isOpenConfig,
    onClose: onCloseConfig,
    handleForm: handleFormConfig,
    values: knowledId,
  } = useInitModal('');
  const {
    isOpen: isOpenUpload,
    onClose: onCloseUpload,
    handleForm: onOpenUpload,
    values,
  } = useInitModal('');
  const { showConfirmModal } = useConfirmModal();
  const [delteKnowledgeBase] = useDeleteKnowledgeBaseMutation();

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit(stop) {
          delteKnowledgeBase({
            variables: {
              deleteKnowledgeBaseId: id,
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

  return (
    <Card className="p-4 flex flex-col gap-4">
      <TitleWithDescription
        classNameTitle="text-base"
        title="Kho kiến thức"
        className="flex items-center justify-between gap-3"
      >
        <ButtonCustom
          color="blue"
          className="h-8"
          onClick={() => handleFormConfig('')}
        >
          Thêm mới
        </ButtonCustom>
      </TitleWithDescription>

      <CardPlaceholderEmpty
        loading={loading}
        total={data?.knowledgeBases?.edges?.length ?? 0}
        renderLoading={(
          <CardUI
            gradientForm="gray"
            className="flex items-center justify-between gap-5"
          >
            <Skeleton className="h-5 w-2/3 rounded-full" />
          </CardUI>
        )}
      >
        {data?.knowledgeBases?.edges?.map((item) => {
          const currentItem = item?.node;
          return (
            <CardUI
              gradientForm="gray"
              key={currentItem?.id}
              className="text-sm font-medium cursor-pointer select-none space-y-1"
            >
              <TitleWithDescription
                classNameTitle="text-sm"
                title={currentItem?.name ?? ''}
                classNameHeader="[&>p]:text-sm space-y-2"
                description={currentItem?.description ?? ''}
              />

              <div className="flex justify-end">
                <ActionWapper>
                  <ActionUpload
                    values={currentItem?.id}
                    onClick={onOpenUpload}
                  />
                  <ActionEdit
                    values={currentItem?.id}
                    onClick={handleFormConfig}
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

      <ModalConfigKnowledge
        open={isOpenConfig}
        onClose={onCloseConfig}
        onReload={refetch}
        knowledId={knowledId}
      />

      <ModalUploadDataKnowledge
        open={isOpenUpload}
        onClose={onCloseUpload}
        knowledId={values}
      />
    </Card>
  );
};

export default ChatbotKnowledgePage;
