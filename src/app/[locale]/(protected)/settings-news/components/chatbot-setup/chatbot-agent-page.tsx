import ButtonCustom from '@/components/core-ui/button-custom';
import CardPlaceholderEmpty from '@/components/core-ui/card-placeholder-empty';
import CardUI from '@/components/core-ui/card-ui';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalChatbotAgent from '@/components/modal/chatbot/modal-chatbot-agent';
import { Card } from '@/components/shadcn-ui/card';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionWapper from '@/components/table-actions/action-wapper';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  useDeleteAiAgentMutation,
  useListAllAiAgentsQuery,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useCallback } from 'react';
import { toast } from 'sonner';

const ChatbotAgentPage = () => {
  const { handleForm, isOpen, onClose, values } = useInitModal('');
  const { data, loading, refetch } = useListAllAiAgentsQuery();

  const { showConfirmModal } = useConfirmModal();
  const [delteKnowledgeBase] = useDeleteAiAgentMutation();

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit(stop) {
          delteKnowledgeBase({
            variables: {
              deleteAiAgentId: id,
            },
            onCompleted: () => {
              refetch();
              stop();
              toast.success('Xóa agent thành công');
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
        title="Danh sách Agent"
        className="flex items-center justify-between gap-3"
      >
        <ButtonCustom
          color="blue"
          className="h-8"
          onClick={() => handleForm('')}
        >
          Thêm mới
        </ButtonCustom>
      </TitleWithDescription>

      <CardPlaceholderEmpty
        loading={loading}
        total={data?.aiAgents?.edges?.length ?? 0}
        renderLoading={(
          <CardUI
            gradientForm="gray"
            className="flex items-center justify-between gap-5"
          >
            <Skeleton className="h-5 w-2/3 rounded-full" />
          </CardUI>
        )}
      >
        {data?.aiAgents?.edges?.map(({ node: item }) => {
          return (
            <CardUI
              gradientForm="gray"
              key={item?.id}
              className="text-sm font-medium cursor-pointer select-none space-y-1"
            >
              <TitleWithDescription
                classNameTitle="text-sm"
                title={item?.name ?? ''}
                classNameHeader="[&>p]:text-sm space-y-2"
                description={item?.description ?? ''}
              />
              <div className="flex justify-end">
                <ActionWapper>
                  <ActionEdit values={item?.id} onClick={handleForm} />
                  <ActionDelete values={item?.id} onClick={handleDelete} />
                </ActionWapper>
              </div>
            </CardUI>
          );
        })}
      </CardPlaceholderEmpty>

      <ModalChatbotAgent
        open={isOpen}
        onClose={onClose}
        agentId={values}
        reload={refetch}
      />
    </Card>
  );
};

export default ChatbotAgentPage;
