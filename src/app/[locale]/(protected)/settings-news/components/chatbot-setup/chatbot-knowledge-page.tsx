'use client';
import ButtonCustom from '@/components/core-ui/button-custom';
import CardUI from '@/components/core-ui/card-ui';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalConfigKnowledge from '@/components/modal/chatbot/modal-config-knowled';
import ModalUploadDataKnowledge from '@/components/modal/chatbot/modal-upload-data-knowled';
import { Card } from '@/components/shadcn-ui/card';
import { useGetKnowledgeBasesQuery } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useInitModal } from '@/hooks/client/use-init-modal';

const ChatbotKnowledgePage = () => {
  const { data, refetch } = useGetKnowledgeBasesQuery();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { isOpen: isOpenUpload, onClose: onCloseUpload, handleForm: onOpenUpload, values } = useInitModal('');

  return (
    <Card className="p-4 flex flex-col gap-4">
      <TitleWithDescription
        classNameTitle="text-base"
        title="Kho kiến thức"
        className="flex items-center justify-between gap-3"
      >
        <ButtonCustom color="blue" className="h-8" onClick={onOpen}>Thêm mới</ButtonCustom>
      </TitleWithDescription>

      <div className="space-y-3">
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
                <div>
                  <ButtonCustom
                    className="h-6"
                    color="blue"
                    onClick={() => onOpenUpload(currentItem?.id)}
                  >
                    Tải dữ liệu
                  </ButtonCustom>
                </div>
              </div>
            </CardUI>
          );
        })}
      </div>

      <ModalConfigKnowledge open={isOpen} onClose={onClose} onReload={refetch} />
      <ModalUploadDataKnowledge
        open={isOpenUpload}
        onClose={onCloseUpload}
        knowledId={values}
      />
    </Card>
  );
};

export default ChatbotKnowledgePage;
